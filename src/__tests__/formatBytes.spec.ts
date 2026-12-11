import { expect, test } from 'vitest';
import { formatBytes } from '../lib/formatBytes';

test('formatBytes', () => {
    expect(formatBytes(0)).toBe('0 B');
    expect(formatBytes(-4)).toBe('0 B');
    expect(formatBytes(1536)).toBe('1.5 KB');
    expect(formatBytes(5 * 1024 ** 3)).toBe('5.0 GB');
    expect(formatBytes(Number.NaN)).toBe('0 B');
});
