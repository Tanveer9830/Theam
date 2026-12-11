import { Menu } from 'lucide-react';
import { cn } from '@pterodactyl/sdk';
import { navItem } from './navStyles';

export default function MobileHeader({ name, logoUrl, open, onOpen }: { name: string; logoUrl: string | null; open: boolean; onOpen: () => void }) {
    return (
        <header className='atyro-safe-top sticky top-0 z-30 flex items-center gap-2 border-b border-sidebar-border bg-background/80 p-2 backdrop-blur lg:hidden'>
            <button type='button' aria-expanded={open} aria-controls='atyro-sidebar' aria-label='Open menu' onClick={onOpen} className={cn(navItem, 'min-h-11')}>
                <Menu className='size-5' aria-hidden />
            </button>
            {logoUrl ? <img src={logoUrl} alt={name} className='h-7 w-auto' /> : <span className='font-semibold'>{name}</span>}
        </header>
    );
}
