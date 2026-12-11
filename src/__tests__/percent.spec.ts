import { expect, test } from 'vitest';
import { percent } from '../lib/percent';

test('percent', () => {
    expect(percent({ value: 50, limit: 200 })).toBe(25);
    expect(percent({ value: 500, limit: 200 })).toBe(100);
    expect(percent({ value: -5, limit: 200 })).toBe(0);
    expect(percent({ value: 10, limit: 0 })).toBeNull();
    expect(percent({ value: Number.NaN, limit: 10 })).toBeNull();
});
