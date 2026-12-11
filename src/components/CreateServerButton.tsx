import { useThemeSettings } from '@pterodactyl/sdk/theme';
import { safeUrl } from '../safeUrl';
import type { ThemeSettings } from '../theme-types';

/** Shown only when the admin set a safe Order URL in the theme settings. */
export default function CreateServerButton() {
    const href = safeUrl(useThemeSettings<ThemeSettings>().orderUrl);
    if (!href) return null;

    return (
        <a href={href} target='_blank' rel='noopener noreferrer' className='atyro-gradient inline-flex h-10 items-center rounded-lg px-4 text-sm font-semibold text-primary-foreground no-underline'>
            + Create Server
        </a>
    );
}
