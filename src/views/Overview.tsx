import { Activity, Power, Server } from 'lucide-react';
import type { ServerListTotals } from '@pterodactyl/sdk/theme';

/** Real counts only: the panel reports running/offline for the loaded page, so the tiles say so. */
export default function Overview({ totals }: { totals: ServerListTotals }) {
    const tiles = [
        { label: 'Servers', value: totals.servers, icon: Server },
        { label: 'Running on this page', value: totals.runningOnPage, icon: Activity },
        { label: 'Offline on this page', value: totals.offlineOnPage, icon: Power },
    ];

    return (
        <ul className='grid grid-cols-1 gap-3 sm:grid-cols-3'>
            {tiles.map(({ label, value, icon: Glyph }) => (
                <li key={label} className='atyro-surface flex items-center gap-3 rounded-xl border-l-2 border-l-primary p-4'>
                    <Glyph className='size-5 text-primary' aria-hidden />
                    <div>
                        <p className='text-xs tracking-wider text-muted-foreground uppercase'>{label}</p>
                        <p className='text-2xl font-extrabold'>{value}</p>
                    </div>
                </li>
            ))}
        </ul>
    );
}
