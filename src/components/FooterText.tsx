import { useThemeSettings } from '@pterodactyl/sdk/theme';
import type { ThemeSettings } from '../theme-types';

export default function FooterText() {
    const { footerText, copyrightText } = useThemeSettings<ThemeSettings>();
    if (!footerText && !copyrightText) return null;

    return (
        <footer className='page-width pb-6 text-center text-xs text-muted-foreground'>
            {footerText && <p>{footerText}</p>}
            {copyrightText && <p>{copyrightText}</p>}
        </footer>
    );
}
