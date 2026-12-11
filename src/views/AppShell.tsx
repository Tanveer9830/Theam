import { SpinnerOverlay, cn, usePanelLocation } from '@pterodactyl/sdk';
import { Main, View, useThemeSettings, type ViewProps } from '@pterodactyl/sdk/theme';
import Brand from '../components/Brand';
import DrawerBackdrop from '../components/DrawerBackdrop';
import FooterText from '../components/FooterText';
import MainNav from '../components/MainNav';
import MobileHeader from '../components/MobileHeader';
import SidebarToggle from '../components/SidebarToggle';
import UserCard from '../components/UserCard';
import WelcomeHero from '../components/WelcomeHero';
import { navItem } from '../components/navStyles';
import { useDrawer } from '../hooks/useDrawer';
import { usePersistedRail } from '../hooks/usePersistedRail';
import SchemeSwitch from '../SchemeSwitch';
import type { ThemeSettings } from '../theme-types';
import AreaNav from './AreaNav';

/**
 * A sidebar beside the page on large screens (collapsible to an icon rail, remembered per browser) and a
 * slide-out drawer below them. Renders every slot the classic shell does.
 */
export default function AppShell({ model, children }: ViewProps<'layout.app'>) {
    const { brand, user } = model;
    const { sidebar } = useThemeSettings<ThemeSettings>();
    const { pathname } = usePanelLocation();
    const [open, setOpen] = useDrawer(pathname);
    const [rail, toggleRail] = usePersistedRail(sidebar === 'rail');

    return (
        <div data-atyro-layout className='min-h-dvh lg:flex'>
            <SpinnerOverlay visible={model.signingOut} fixed />
            <MobileHeader name={brand.name} logoUrl={brand.logoUrl} open={open} onOpen={() => setOpen(true)} />
            <DrawerBackdrop open={open} onClose={() => setOpen(false)} />

            <aside
                id='atyro-sidebar'
                aria-label='Sidebar'
                className={cn(
                    'atyro-safe-top atyro-safe-bottom fixed inset-y-0 left-0 z-50 flex w-[min(82vw,18rem)] flex-col gap-4 overflow-y-auto border-r border-sidebar-border bg-sidebar p-4 transition-transform',
                    'lg:sticky lg:top-0 lg:z-auto lg:h-dvh lg:w-(--layout-sidebar-width) lg:shrink-0 lg:translate-x-0',
                    rail && 'atyro-rail lg:w-19 lg:items-center',
                    open ? 'translate-x-0' : '-translate-x-full'
                )}
            >
                <Brand name={brand.name} logoUrl={brand.logoUrl} rail={rail} />
                <MainNav links={model.links} />
                <AreaNav area={model.area} />
                <View name='app.search' className={navItem} />
                <div className='mt-auto flex flex-col gap-3'>
                    <SidebarToggle rail={rail} onToggle={toggleRail} />
                    <UserCard user={user} onSignOut={model.signOut} />
                    <div className='atyro-label'>
                        <SchemeSwitch />
                    </div>
                </div>
            </aside>

            <div className='min-w-0 flex-1'>
                <Main className='min-w-0'>
                    {pathname === '/' && <WelcomeHero username={user.username} />}
                    {children}
                </Main>
                <FooterText />
            </div>
        </div>
    );
}
