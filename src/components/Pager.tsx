import { Button } from '@pterodactyl/sdk';
import type { ServerListModel } from '@pterodactyl/sdk/theme';

export default function Pager({ model }: { model: ServerListModel }) {
    const { pagination, actions } = model;
    if (!pagination || pagination.totalPages < 2) return null;

    return (
        <nav aria-label='Pages' className='mt-6 flex items-center justify-center gap-3 text-sm'>
            <Button size='xsmall' color='grey' disabled={pagination.currentPage === 1} onClick={() => actions.setPage(pagination.currentPage - 1)}>
                Previous
            </Button>
            {pagination.currentPage} of {pagination.totalPages}
            <Button size='xsmall' color='grey' disabled={pagination.currentPage === pagination.totalPages} onClick={() => actions.setPage(pagination.currentPage + 1)}>
                Next
            </Button>
        </nav>
    );
}
