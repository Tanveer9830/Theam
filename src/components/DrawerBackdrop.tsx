export default function DrawerBackdrop({ open, onClose }: { open: boolean; onClose: () => void }) {
    if (!open) return null;
    return <div aria-hidden onClick={onClose} className='fixed inset-0 z-40 bg-black/60 lg:hidden' />;
}
