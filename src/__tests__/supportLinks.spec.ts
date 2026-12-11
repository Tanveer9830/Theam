import { expect, test } from 'vitest';
import { buildSupportLinks } from '../lib/supportLinks';

test('hides cards with missing or unsafe links', () => {
    const links = buildSupportLinks({ supportUrl: 'javascript:alert(1)', discordUrl: 'https://discord.gg/x', supportEmail: 'a@b.co', orderUrl: null });
    expect(links.map((l) => l.icon)).toEqual(['discord', 'email']);
});
test('no settings, no cards', () => {
    expect(buildSupportLinks({ supportUrl: null, discordUrl: null, supportEmail: null, orderUrl: '' })).toEqual([]);
});
