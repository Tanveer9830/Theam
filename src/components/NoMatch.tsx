import { Power } from 'lucide-react';

export default function NoMatch({ query }: { query: string }) {
    return (
        <p className='flex items-center gap-2 text-sm text-muted-foreground'>
            <Power className='size-4' aria-hidden /> No server matches "{query}".
        </p>
    );
}
