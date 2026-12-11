export default function AuthBrandPanel({ name, logoUrl, tagline }: { name: string; logoUrl: string | null; tagline: string | null }) {
    return (
        <section className='atyro-hero relative hidden flex-col justify-between rounded-none border-0 p-12 lg:flex'>
            {logoUrl ? <img src={logoUrl} alt={name} className='relative h-12 w-auto self-start' /> : <p className='relative text-3xl font-extrabold tracking-wide'>{name}</p>}
            <p className='relative max-w-sm text-4xl leading-tight font-bold text-balance'>{tagline || name}</p>
        </section>
    );
}
