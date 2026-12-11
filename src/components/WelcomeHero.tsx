export default function WelcomeHero({ username }: { username: string }) {
    return (
        <section className='page-width mt-4 sm:mt-6'>
            <div className='atyro-hero rounded-2xl px-5 py-5 sm:px-6'>
                <h1 className='relative text-2xl font-bold tracking-tight'>Welcome back, {username}</h1>
                <p className='relative mt-1 text-sm text-muted-foreground'>Manage your servers and account from your dashboard.</p>
            </div>
        </section>
    );
}
