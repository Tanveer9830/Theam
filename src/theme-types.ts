// Mirrors what `npm run types` (p:extension:types) generates from extension.json.
import type { ExtensionConfig as SdkExtensionConfig } from '@pterodactyl/sdk';

export type ExtensionId = 'atyro';
export type ExtensionScreenId = never;
export type ExtensionPermission = never;
export interface ExtensionConfig extends SdkExtensionConfig {}
export type ExtensionPublicConfigKey = never;
export type ExtensionPublicConfig = Pick<ExtensionConfig, ExtensionPublicConfigKey>;
// The theme's settings, as useThemeSettings<ThemeSettings>() returns them. Text without a default may be empty.
export interface ThemeSettings {
    readonly logo: string | null;
    readonly loginBackground: string | null;
    readonly tagline: string | null;
    readonly footerText: string | null;
    readonly copyrightText: string | null;
    readonly primaryColor: string;
    readonly deepColor: string;
    readonly secondaryColor: string;
    readonly amoled: boolean;
    readonly glow: boolean;
    readonly noise: boolean;
    readonly motion: boolean;
    readonly sidebar: 'full' | 'rail';
    readonly orderUrl: string | null;
    readonly websiteUrl: string | null;
    readonly supportUrl: string | null;
    readonly discordUrl: string | null;
    readonly supportEmail: string | null;
    readonly announcementTitle: string | null;
    readonly announcementBody: string | null;
    readonly liveStats: boolean;
}
