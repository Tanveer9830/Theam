import { useThemeSettings } from '@pterodactyl/sdk/theme';
import AnnouncementCard from '../components/AnnouncementCard';
import SupportLinks from '../components/SupportLinks';
import { buildSupportLinks } from '../lib/supportLinks';
import type { ThemeSettings } from '../theme-types';

/** Announcement and support cards, filled from the theme settings on Admin > Themes. */
export default function InfoCards() {
    const s = useThemeSettings<ThemeSettings>();
    const links = buildSupportLinks(s);
    const hasAnnouncement = Boolean(s.announcementTitle || s.announcementBody);

    if (!hasAnnouncement && links.length === 0) return null;

    return (
        <section aria-label='News and support' className='mt-6 grid gap-4 lg:grid-cols-2'>
            <AnnouncementCard title={s.announcementTitle} body={s.announcementBody} />
            <SupportLinks links={links} />
        </section>
    );
}
