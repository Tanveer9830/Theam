import { expect, test } from 'vitest';
import { safeEmail, safeUrl } from '../safeUrl';

test('safeUrl allows only http(s)', () => {
    expect(safeUrl('https://discord.gg/atyro')).toBe('https://discord.gg/atyro');
    expect(safeUrl('http://example.com')).toBe('http://example.com/');
    expect(safeUrl('javascript:alert(1)')).toBeNull();
    expect(safeUrl('data:text/html,<script>')).toBeNull();
    expect(safeUrl('//evil.example')).toBeNull();
    expect(safeUrl('   ')).toBeNull();
    expect(safeUrl(null)).toBeNull();
    expect(safeUrl(undefined)).toBeNull();
});

test('safeEmail rejects markup and accepts addresses', () => {
    expect(safeEmail('support@atyro.cloud')).toBe('mailto:support@atyro.cloud');
    expect(safeEmail('"><script>@x.y')).toBeNull();
    expect(safeEmail('no-at-sign')).toBeNull();
    expect(safeEmail(null)).toBeNull();
});
