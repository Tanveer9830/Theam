const UNITS = ['B', 'KB', 'MB', 'GB', 'TB'] as const;

export function formatBytes(bytes: number): string {
    if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
    const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), UNITS.length - 1);
    const n = bytes / Math.pow(1024, i);
    return `${i === 0 ? n.toFixed(0) : n.toFixed(1)} ${UNITS[i]}`;
}
