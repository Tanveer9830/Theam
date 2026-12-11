import { Megaphone } from 'lucide-react';

export default function AnnouncementCard({ title, body }: { title: string | null; body: string | null }) {
    if (!title && !body) return null;

    return (
        <div className='atyro-surface rounded-xl p-5'>
            <h2 className='mb-3 flex items-center gap-2 text-sm font-semibold'>
                <Megaphone className='size-4 text-primary' aria-hidden /> Announcements
            </h2>
            {title && <p className='font-semibold'>{title}</p>}
            {body && <p className='mt-1 text-sm text-muted-foreground'>{body}</p>}
        </div>
    );
}
