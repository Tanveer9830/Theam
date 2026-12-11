import { skin } from '@pterodactyl/sdk/theme';

export const dropdownMenuSkin = skin('DropdownMenu', {
    root: [
        'atyro-surface min-w-56 rounded-xl p-1.5 text-sm text-popover-foreground shadow-lg outline-hidden',
        'origin-(--transform-origin) transition duration-100',
        'data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0',
    ].join(' '),
});
