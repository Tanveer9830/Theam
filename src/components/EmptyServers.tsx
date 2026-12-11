import { Server as ServerIcon } from 'lucide-react';
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@pterodactyl/sdk';

export default function EmptyServers() {
    return (
        <Empty className='atyro-surface rounded-2xl'>
            <EmptyHeader>
                <EmptyMedia variant='icon'>
                    <ServerIcon />
                </EmptyMedia>
                <EmptyTitle>No servers yet</EmptyTitle>
                <EmptyDescription>Servers you own or are invited to show up here.</EmptyDescription>
            </EmptyHeader>
        </Empty>
    );
}
