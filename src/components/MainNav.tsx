import { NamedIcon, PanelLink } from '@pterodactyl/sdk';
import { Slot, type ViewProps } from '@pterodactyl/sdk/theme';
import { navItem } from './navStyles';

type Links = ViewProps<'layout.app'>['model']['links'];

export default function MainNav({ links }: { links: Links }) {
    return (
        <nav aria-label='Main' className='flex flex-col gap-1'>
            <Slot name='nav.items.before' />
            {links.map((link) => (
                <PanelLink key={link.id} destination={link.destination} exact={link.exact} className={navItem} title={link.label}>
                    <NamedIcon name={link.icon} size={18} aria-hidden />
                    <span className='atyro-label'>{link.label}</span>
                </PanelLink>
            ))}
            <Slot name='nav.items.after' />
        </nav>
    );
}
