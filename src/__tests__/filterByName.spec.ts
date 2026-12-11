import { expect, test } from 'vitest';
import { filterByName } from '../lib/filterByName';

const servers = [{ name: 'Atyro Survival' }, { name: 'Lobby' }, { name: 'atyro bot' }];

test('filters case-insensitively and trims', () => {
    expect(filterByName(servers, '  ATYRO ').map((s) => s.name)).toEqual(['Atyro Survival', 'atyro bot']);
    expect(filterByName(servers, 'zzz')).toEqual([]);
});
test('empty query returns a copy of everything', () => {
    const out = filterByName(servers, '');
    expect(out).toEqual(servers);
    expect(out).not.toBe(servers);
});
