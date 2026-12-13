export type ZipInspection = {
    resourceName: string;
    manifest: 'fxmanifest.lua' | '__resource.lua';
    files: number;
    expandedBytes: number;
};

const MAX_ARCHIVE_BYTES = 50 * 1024 * 1024;
const MAX_EXPANDED_BYTES = 250 * 1024 * 1024;
const MAX_ENTRIES = 1000;
const EOCD_SIGNATURE = 0x06054b50;
const CENTRAL_SIGNATURE = 0x02014b50;

export async function inspectFiveMZip(file: File): Promise<ZipInspection> {
    if (!file.name.toLowerCase().endsWith('.zip')) throw new Error('Choose a .zip archive.');
    if (file.size < 22 || file.size > MAX_ARCHIVE_BYTES) throw new Error('The ZIP must be between 22 bytes and 50 MB.');

    const buffer = await file.arrayBuffer();
    const view = new DataView(buffer);
    const minEocd = Math.max(0, view.byteLength - 22 - 65_535);
    let eocd = -1;
    for (let offset = view.byteLength - 22; offset >= minEocd; offset -= 1) {
        if (view.getUint32(offset, true) === EOCD_SIGNATURE) {
            const commentLength = view.getUint16(offset + 20, true);
            if (offset + 22 + commentLength === view.byteLength) {
                eocd = offset;
                break;
            }
        }
    }
    if (eocd < 0) throw new Error('The ZIP directory is missing or invalid.');

    const disk = view.getUint16(eocd + 4, true);
    const directoryDisk = view.getUint16(eocd + 6, true);
    const diskEntries = view.getUint16(eocd + 8, true);
    const entryCount = view.getUint16(eocd + 10, true);
    const directorySize = view.getUint32(eocd + 12, true);
    const directoryOffset = view.getUint32(eocd + 16, true);
    if (disk !== 0 || directoryDisk !== 0 || diskEntries !== entryCount || entryCount === 0xffff || directoryOffset === 0xffffffff || entryCount > MAX_ENTRIES) {
        throw new Error('Multi-disk, ZIP64, empty, or oversized archives are not supported.');
    }
    if (directoryOffset + directorySize > eocd) throw new Error('The ZIP directory is malformed.');

    const decoder = new TextDecoder('utf-8', { fatal: true });
    const roots = new Set<string>();
    let manifest: ZipInspection['manifest'] | null = null;
    let expandedBytes = 0;
    let offset = directoryOffset;

    for (let index = 0; index < entryCount; index += 1) {
        if (offset + 46 > directoryOffset + directorySize || view.getUint32(offset, true) !== CENTRAL_SIGNATURE) {
            throw new Error('The ZIP contains a malformed directory entry.');
        }
        const flags = view.getUint16(offset + 8, true);
        const compressedBytes = view.getUint32(offset + 20, true);
        const expanded = view.getUint32(offset + 24, true);
        const nameLength = view.getUint16(offset + 28, true);
        const extraLength = view.getUint16(offset + 30, true);
        const commentLength = view.getUint16(offset + 32, true);
        const externalAttributes = view.getUint32(offset + 38, true);
        const entryEnd = offset + 46 + nameLength + extraLength + commentLength;
        if (entryEnd > directoryOffset + directorySize || nameLength === 0) throw new Error('The ZIP contains a malformed path.');
        if ((flags & 0x1) !== 0) throw new Error('Encrypted ZIP entries cannot be inspected safely.');

        const path = decoder.decode(new Uint8Array(buffer, offset + 46, nameLength));
        if (path.includes('\\') || path.startsWith('/') || /^[A-Za-z]:/.test(path) || path.includes('\0')) {
            throw new Error('The ZIP contains an absolute or unsafe path.');
        }
        const isDirectory = path.endsWith('/');
        const parts = path.split('/').filter((part, partIndex, all) => !(part === '' && partIndex === all.length - 1));
        if (parts.length < (isDirectory ? 1 : 2) || parts.some((part) => part === '' || part === '.' || part === '..')) {
            throw new Error('Each archive entry must sit inside one named resource folder.');
        }
        const root = parts[0];
        if (!/^[A-Za-z0-9_-]{1,64}$/.test(root)) throw new Error('The resource folder name must use letters, numbers, underscores, or hyphens.');
        roots.add(root);
        if (roots.size > 1) throw new Error('Import one FiveM resource folder at a time.');

        const unixMode = externalAttributes >>> 16;
        if ((unixMode & 0xf000) === 0xa000) throw new Error('Symbolic links are not accepted in resource archives.');
        if (expanded === 0xffffffff || compressedBytes === 0xffffffff) throw new Error('ZIP64 entries are not supported.');
        expandedBytes += expanded;
        if (expandedBytes > MAX_EXPANDED_BYTES) throw new Error('The expanded archive would exceed 250 MB.');
        if (expanded > Math.max(8 * 1024 * 1024, compressedBytes * 200)) throw new Error('The ZIP contains an unusually compressed entry.');

        if (!isDirectory && parts.length === 2 && parts[1].toLowerCase() === 'fxmanifest.lua') manifest = 'fxmanifest.lua';
        if (!isDirectory && parts.length === 2 && parts[1].toLowerCase() === '__resource.lua') manifest ??= '__resource.lua';
        offset = entryEnd;
    }

    if (offset !== directoryOffset + directorySize) throw new Error('The ZIP directory has inconsistent size data.');
    if (!manifest || roots.size !== 1) throw new Error('The archive needs one top-level resource folder with fxmanifest.lua or __resource.lua.');
    return { resourceName: [...roots][0], manifest, files: entryCount, expandedBytes };
}
