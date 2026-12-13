import { http } from '@pterodactyl/sdk';

type FileEntry = { attributes?: { name?: string; is_file?: boolean; is_symlink?: boolean; mode?: string; mimetype?: string } };

const apiPath = (uuid: string, endpoint: string) =>
    `/api/client/servers/${encodeURIComponent(uuid)}/files/${endpoint}`;

export async function listDirectory(uuid: string, directory: string): Promise<FileEntry[]> {
    const response = await http.get(apiPath(uuid, 'list'), { params: { directory } });
    return Array.isArray(response.data?.data) ? response.data.data : [];
}

export async function ensureDirectory(uuid: string, parent: string, name: string): Promise<void> {
    const entries = await listDirectory(uuid, parent);
    const current = hasDirectory(entries, name);
    if (current) return;

    await http.post(apiPath(uuid, 'create-folder'), { root: parent, name });
}

export async function uploadToPanel(uuid: string, directory: string, file: File): Promise<void> {
    const signed = await http.get(apiPath(uuid, 'upload'), { params: { directory } });
    const url = signed.data?.attributes?.url;
    if (typeof url !== 'string') throw new Error('The Panel did not return a file upload link.');

    const body = new FormData();
    body.append('files', file, file.name);
    const response = await fetch(url, { method: 'POST', body });
    if (!response.ok) throw new Error(`The server file upload failed (${response.status}).`);
}

export function hasFile(entries: FileEntry[], name: string): boolean {
    return entries.some((entry) => entry.attributes?.name === name && entry.attributes?.is_file);
}

export function hasDirectory(entries: FileEntry[], name: string): boolean {
    return entries.some((entry) => {
        const attributes = entry.attributes;
        return attributes?.name === name
            && attributes.is_file === false
            && attributes.is_symlink !== true
            && (attributes.mimetype === 'inode/directory' || attributes.mode?.startsWith('d') === true);
    });
}
