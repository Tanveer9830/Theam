import { skin } from '@pterodactyl/sdk/theme';

export const listRowSkin = skin('ListRow', {
    root: {
        base: 'atyro-surface flex items-center rounded-xl p-4 text-foreground no-underline',
        variants: { interactive: { true: 'atyro-lift' } },
    },
});
