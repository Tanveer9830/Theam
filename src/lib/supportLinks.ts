import { safeEmail, safeUrl } from '../safeUrl';

export type SupportIcon = 'support' | 'discord' | 'email' | 'order';
export interface SupportLink {
    readonly label: string;
    readonly text: string;
    readonly href: string;
    readonly icon: SupportIcon;
}
export interface SupportSettings {
    readonly supportUrl: string | null;
    readonly discordUrl: string | null;
    readonly supportEmail: string | null;
    readonly orderUrl: string | null;
}

/** Only entries with a safe link are returned, so an empty or hostile setting simply hides its card. */
export function buildSupportLinks(s: SupportSettings): SupportLink[] {
    const candidates: { label: string; text: string; href: string | null; icon: SupportIcon }[] = [
        { label: 'Support', text: 'Open a ticket or read the guides.', href: safeUrl(s.supportUrl), icon: 'support' },
        { label: 'Discord', text: 'Chat with our community.', href: safeUrl(s.discordUrl), icon: 'discord' },
        { label: 'Email', text: s.supportEmail?.trim() ?? '', href: safeEmail(s.supportEmail), icon: 'email' },
        { label: 'Order a server', text: 'Add another server.', href: safeUrl(s.orderUrl), icon: 'order' },
    ];
    return candidates.filter((c): c is SupportLink => c.href !== null);
}
