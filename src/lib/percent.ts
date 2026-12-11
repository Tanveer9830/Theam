export interface Metric {
    readonly value: number;
    readonly limit: number;
}

/** A limit of 0 is unlimited, which has no percentage to show. Result is clamped to 0-100. */
export function percent({ value, limit }: Metric): number | null {
    if (!(limit > 0) || !Number.isFinite(value)) return null;
    return Math.max(0, Math.min((value / limit) * 100, 100));
}
