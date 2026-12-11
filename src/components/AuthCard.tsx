import type { ReactNode } from 'react';

export default function AuthCard({ children }: { children?: ReactNode }) {
    return <div className='atyro-surface w-full max-w-auth rounded-2xl p-6 shadow-lg sm:p-8'>{children}</div>;
}
