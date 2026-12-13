export default function WelcomeHero({ username }: { username: string }) {
    return (
        <section className='page-width mt-4 sm:mt-6'>
            <div className='atyro-hero relative flex min-h-32 items-center rounded-2xl px-5 py-5 sm:px-6'>
                <div className='relative z-10 min-w-0 sm:pr-40'>
                    <p className='mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground'>Your space</p>
                    <h1 className='break-words text-2xl font-bold tracking-tight'>Welcome back, {username}</h1>
                    <p className='mt-1 max-w-xl text-sm text-muted-foreground'>Manage your servers and account from your dashboard.</p>
                </div>
                <div className='atyro-hero-art' aria-hidden='true'>
                    <svg viewBox='0 0 224 224' fill='none' focusable='false'>
                        <defs>
                            <radialGradient id='atyro-hero-core' cx='0' cy='0' r='1' gradientTransform='matrix(76 82 -82 76 94 75)' gradientUnits='userSpaceOnUse'>
                                <stop stopColor='#f6b1b2' />
                                <stop offset='.35' stopColor='#db4c55' />
                                <stop offset='1' stopColor='#5e202c' />
                            </radialGradient>
                            <radialGradient id='atyro-hero-halo' cx='0' cy='0' r='1' gradientTransform='matrix(86 91 -91 86 112 110)' gradientUnits='userSpaceOnUse'>
                                <stop stopColor='#a7a0ed' stopOpacity='.2' />
                                <stop offset='1' stopColor='#a7a0ed' stopOpacity='0' />
                            </radialGradient>
                        </defs>
                        <circle cx='112' cy='112' r='106' fill='url(#atyro-hero-halo)' />
                        <circle cx='112' cy='112' r='78' stroke='currentColor' strokeOpacity='.18' />
                        <ellipse cx='112' cy='112' rx='102' ry='37' transform='rotate(-31 112 112)' stroke='currentColor' strokeDasharray='3 7' strokeOpacity='.4' />
                        <path d='M35 149c30-32 75-50 122-47' stroke='#d9d3ff' strokeOpacity='.32' />
                        <circle cx='112' cy='112' r='38' fill='url(#atyro-hero-core)' />
                        <circle cx='112' cy='112' r='29' stroke='#ffe4e5' strokeOpacity='.4' />
                        <circle cx='161' cy='71' r='4' fill='#f2b3c0' />
                        <circle cx='45' cy='92' r='2.5' fill='#d9d3ff' />
                        <circle cx='154' cy='174' r='2' fill='#fff' fillOpacity='.75' />
                    </svg>
                </div>
            </div>
        </section>
    );
}
