import { useEffect, useState } from 'react';

/** Mobile drawer state: closes on navigation and on Escape. */
export function useDrawer(pathname: string): [boolean, (open: boolean) => void] {
    const [open, setOpen] = useState(false);
    useEffect(() => setOpen(false), [pathname]);
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open]);
    return [open, setOpen];
}
