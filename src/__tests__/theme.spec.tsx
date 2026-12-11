import { afterEach, beforeAll, expect, test } from 'vitest';
import { Button } from '@pterodactyl/sdk';
import { preloadTheme, renderView, renderWithTheme, type RenderedView } from '@pterodactyl/sdk/testing';
import theme from '../theme';

const themes = [theme];
let rendered: RenderedView | undefined;

beforeAll(() => preloadTheme(themes));
afterEach(() => rendered?.unmount());

test('frames the app layout with the ATYRO sidebar', () => {
    rendered = renderView('layout.app', { themes, fixture: 'admin' });
    expect(rendered.container.querySelector('[data-atyro-layout] main')).not.toBeNull();
    expect(rendered.container.querySelector('#atyro-sidebar')).not.toBeNull();
});

test('primary buttons use the crimson gradient', () => {
    rendered = renderWithTheme(<Button>Save</Button>, { themes });
    expect(rendered.container.querySelector('button')?.className).toContain('atyro-gradient');
});

test('red buttons keep the destructive colour', () => {
    rendered = renderWithTheme(<Button color='red'>Delete</Button>, { themes });
    expect(rendered.container.querySelector('button')?.className).toContain('bg-destructive');
});
