import { LifeBuoy, Mail, MessageCircle, ShoppingCart } from 'lucide-react';
import type { SupportIcon, SupportLink } from '../lib/supportLinks';

const icons: Record<SupportIcon, typeof LifeBuoy> = { support: LifeBuoy, discord: MessageCircle, email: Mail, order: ShoppingCart };

export default function SupportLinks({ links }: { links: readonly SupportLink[] }) {
    if (links.length === 0) return null;

    return (
        <ul className='grid gap-3 sm:grid-cols-2'>
            {links.map(({ label, text, href, icon }) => {
                const Glyph = icons[icon];
                return (
                    <li key={label}>
                        <a href={href} target='_blank' rel='noopener noreferrer' className='atyro-surface atyro-lift flex min-h-11 items-center gap-3 rounded-xl p-4 text-foreground no-underline'>
                            <Glyph className='size-5 shrink-0 text-primary' aria-hidden />
                            <span className='min-w-0'>
                                <strong className='block'>{label}</strong>
                                <span className='block truncate text-xs text-muted-foreground'>{text}</span>
                            </span>
                        </a>
                    </li>
                );
            })}
        </ul>
    );
}
