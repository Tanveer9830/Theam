import { PageHeading, Spinner, Switch } from '@pterodactyl/sdk';
import { Slot, type ViewProps } from '@pterodactyl/sdk/theme';
import { useMemo, useState } from 'react';
import CreateServerButton from '../components/CreateServerButton';
import EmptyServers from '../components/EmptyServers';
import NoMatch from '../components/NoMatch';
import Pager from '../components/Pager';
import SearchBox from '../components/SearchBox';
import ServerTile from '../components/ServerTile';
import { filterByName } from '../lib/filterByName';
import InfoCards from './InfoCards';
import Overview from './Overview';

/** The dashboard: overview tiles, a searchable grid of server cards with power buttons, then news and support. */
export default function ServerGrid({ model }: ViewProps<'dashboard.serverList'>) {
    const others = model.scope === 'others';
    const [query, setQuery] = useState('');
    const shown = useMemo(() => filterByName(model.servers, query), [model.servers, query]);

    return (
        <>
            <PageHeading
                title='Servers'
                actions={
                    <div className='flex flex-wrap items-center gap-3'>
                        <CreateServerButton />
                        {model.canViewOthers && (
                            <Switch checked={others} onChange={() => model.actions.setScope(others ? 'mine' : 'others')} label="Show other users' servers" controlPosition='end' />
                        )}
                    </div>
                }
            />
            <Slot name='dashboard.before' />
            <div className='mb-4 space-y-4'>
                <Overview totals={model.totals} />
                <SearchBox value={query} onChange={setQuery} />
            </div>
            {model.loading && <Spinner size='large' centered />}
            {!model.loading && model.servers.length === 0 && <EmptyServers />}
            {!model.loading && model.servers.length > 0 && shown.length === 0 && <NoMatch query={query} />}
            <ul className='grid gap-4 sm:grid-cols-2 xl:grid-cols-3'>
                {shown.map((item) => (
                    <ServerTile key={item.uuid} item={item} />
                ))}
            </ul>
            <Pager model={model} />
            <InfoCards />
            <Slot name='dashboard.after' />
        </>
    );
}
