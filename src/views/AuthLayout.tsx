import { Main, useThemeSettings, type ViewProps } from '@pterodactyl/sdk/theme';
import AuthBrandPanel from '../components/AuthBrandPanel';
import AuthCard from '../components/AuthCard';
import SchemeSwitch from '../SchemeSwitch';
import type { ThemeSettings } from '../theme-types';

/**
 * Split screen: the brand on a crimson-lit panel, the engine's sign-in pages beside it. The login form itself
 * stays the panel's own, so CSRF, captcha, two-factor and password managers are untouched.
 */
export default function AuthLayout({ model, children }: ViewProps<'layout.auth'>) {
    const { tagline } = useThemeSettings<ThemeSettings>();

    return (
        <div data-atyro-layout className='atyro-auth grid min-h-dvh lg:grid-cols-2'>
            <AuthBrandPanel name={model.brand.name} logoUrl={model.brand.logoUrl} tagline={tagline} />
            <div className='flex flex-col'>
                <div className='flex items-center justify-between p-4'>
                    <span className='font-semibold lg:hidden'>{model.brand.name}</span>
                    <span className='ml-auto'>
                        <SchemeSwitch />
                    </span>
                </div>
                <Main className='flex flex-1 items-center justify-center p-4 sm:p-6'>
                    <AuthCard>{children}</AuthCard>
                </Main>
            </div>
        </div>
    );
}
