/** Class string shared by every sidebar link and sidebar-style button. */
export const navItem = [
    'flex items-center gap-3 rounded-lg border-l-2 border-transparent px-3 py-2 text-sm text-sidebar-foreground no-underline transition',
    'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
    'data-[status=active]:border-primary data-[status=active]:bg-primary/15 data-[status=active]:text-foreground',
].join(' ');
