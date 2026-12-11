import { ChevronsLeft, ChevronsRight } from 'lucide-react';
import { cn } from '@pterodactyl/sdk';
import { navItem } from './navStyles';

export default function SidebarToggle({ rail, onToggle }: { rail: boolean; onToggle: () => void }) {
    return (
        <button type='button' onClick={onToggle} aria-pressed={rail} aria-label={rail ? 'Expand sidebar' : 'Collapse sidebar'} className={cn(navItem, 'hidden lg:flex')}>
            {rail ? <ChevronsRight className='size-4' aria-hidden /> : <ChevronsLeft className='size-4' aria-hidden />}
            <span className='atyro-label'>Collapse</span>
        </button>
    );
}
