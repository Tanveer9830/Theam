import { LogOut } from 'lucide-react';
import { Avatar, cn } from '@pterodactyl/sdk';
import type { ViewProps } from '@pterodactyl/sdk/theme';
import { navItem } from './navStyles';

type User = ViewProps<'layout.app'>['model']['user'];

export default function UserCard({ user, onSignOut }: { user: User; onSignOut: () => void }) {
    return (
        <div className='atyro-surface flex items-center gap-2 rounded-xl p-2'>
            <Avatar name={user.uuid} image={user.avatar ?? undefined} size={32} />
            <div className='atyro-label min-w-0 flex-1'>
                <p className='truncate text-sm font-semibold'>{user.username}</p>
                <p className='truncate text-xs text-muted-foreground'>{user.rootAdmin ? 'Administrator' : 'User'}</p>
            </div>
            <button type='button' aria-label='Sign out' title='Sign out' onClick={onSignOut} className={cn(navItem, 'px-2')}>
                <LogOut className='size-4' aria-hidden />
            </button>
        </div>
    );
}
