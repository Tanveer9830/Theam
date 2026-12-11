import { PanelLink, cn } from '@pterodactyl/sdk';

export default function Brand({ name, logoUrl, rail }: { name: string; logoUrl: string | null; rail: boolean }) {
    return (
        <PanelLink destination={{ to: '/' }} className='flex h-10 min-w-0 items-center px-2 font-semibold tracking-wide no-underline'>
            {logoUrl ? (
                <img src={logoUrl} alt={name} className={cn('h-8 w-auto max-w-full object-contain', rail && 'lg:max-w-9')} />
            ) : (
                <span className='truncate'>{name}</span>
            )}
        </PanelLink>
    );
}
