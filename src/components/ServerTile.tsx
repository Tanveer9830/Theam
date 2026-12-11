import { PanelLink } from '@pterodactyl/sdk';
import { Slot, View, type ServerListItem } from '@pterodactyl/sdk/theme';
import PowerButtons from './PowerButtons';

export default function ServerTile({ item }: { item: ServerListItem }) {
    const { server } = item;

    return (
        <li className='atyro-surface atyro-lift flex flex-col gap-4 rounded-2xl p-5'>
            <Slot name='dashboard.serverRow.before' data={server} />
            <PanelLink destination={{ to: '/server/$id', params: { id: item.identifier } }} aria-label={item.name} className='text-foreground no-underline'>
                <View name='dashboard.serverCard' server={server} />
            </PanelLink>
            <Slot name='dashboard.serverRow.metrics.after' data={server} />
            <PowerButtons item={item} />
            <Slot name='dashboard.serverRow.after' data={server} />
        </li>
    );
}
