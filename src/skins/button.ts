import { skin, type PrimitiveState } from '@pterodactyl/sdk/theme';

type ButtonState = PrimitiveState<'Button'>;

const fills: Record<ButtonState['color'], string> = {
    primary: 'atyro-gradient text-primary-foreground hover:not-disabled:brightness-110',
    grey: 'atyro-surface text-foreground hover:not-disabled:bg-popover',
    green: 'bg-success text-success-foreground hover:not-disabled:bg-success/85',
    red: 'bg-destructive text-destructive-foreground hover:not-disabled:bg-destructive/85',
    orange: 'bg-caution text-caution-foreground hover:not-disabled:bg-caution/85',
};
const sizes: Record<ButtonState['size'], string> = {
    xsmall: 'h-8 px-3 text-xs',
    small: 'h-10 px-4 text-sm',
    large: 'h-11 px-6 text-sm',
    xlarge: 'h-12 w-full px-6 text-sm',
};

/** Crimson gradient buttons. Only `root` is replaced; `spinner` and `label` keep classic's recipes. */
export const buttonSkin = skin('Button', {
    root: ({ color, size, secondary }) =>
        [
            'relative inline-flex items-center justify-center gap-2 rounded-lg font-semibold tracking-wide transition',
            'active:translate-y-px disabled:opacity-50',
            sizes[size],
            secondary ? 'bg-transparent text-foreground ring-1 ring-border hover:not-disabled:bg-popover' : fills[color],
        ].join(' '),
});
