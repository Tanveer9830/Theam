/**
 * Admin-typed links are text settings, so only http(s) and mailto links are ever rendered:
 * a `javascript:` or `data:` value from a setting is dropped.
 */
export function safeUrl(value: string | null | undefined): string | null {
    if (typeof value !== 'string') return null;
    const v = value.trim();
    if (v === '') return null;
    try {
        const u = new URL(v);
        return u.protocol === 'https:' || u.protocol === 'http:' ? u.toString() : null;
    } catch {
        return null;
    }
}

export function safeEmail(value: string | null | undefined): string | null {
    if (typeof value !== 'string') return null;
    const v = value.trim();
    return /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(v) ? `mailto:${v}` : null;
}
