import { defineTheme, lazyView, Main } from '@pterodactyl/sdk/theme';
import type { ReactNode } from 'react';
import { atyroSkins } from './skins';
import AuthLayout from './views/AuthLayout';

/** The shell draws every area's navigation, so an area's layout only places its pages. */
function AreaLayout({ children }: { children?: ReactNode }) {
    return <Main>{children}</Main>;
}

export default defineTheme({
    ui: atyroSkins,
    views: {
        // The sign-in screen renders without waiting for a chunk. The login form itself stays classic's,
        // so password managers, captcha and two-factor keep working exactly as the engine drives them.
        'layout.auth': AuthLayout,
        'layout.app': lazyView(() => import('./views/AppShell')),
        'layout.server': AreaLayout,
        'layout.account': AreaLayout,
        'layout.admin': AreaLayout,
        'dashboard.serverList': lazyView(() => import('./views/ServerGrid')),
        'dashboard.serverCard': lazyView(() => import('./views/ServerCard')),
        'server.stats': lazyView(() => import('./views/Stats')),
    },
});
