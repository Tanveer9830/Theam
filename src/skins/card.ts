import { skin } from '@pterodactyl/sdk/theme';

export const cardSkin = skin('Card', {
    root: {
        base: 'atyro-surface rounded-xl',
        variants: { titled: { false: 'p-5' }, loading: { true: 'relative' } },
    },
    header: 'flex items-center gap-3 border-b border-border px-5 py-3',
    title: 'text-sm font-semibold text-foreground',
    body: 'p-5',
});
