export default function StatusDot({ online }: { online: boolean }) {
    return <span aria-hidden className={`size-2 rounded-full ${online ? 'bg-success shadow-[0_0_8px_var(--success)]' : 'bg-muted-foreground'}`} />;
}
