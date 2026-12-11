import { Badge, Spinner, bytesToString } from '@pterodactyl/sdk';
import { Slot, useThemeSettings, type ViewProps } from '@pterodactyl/sdk/theme';
import StatusDot from '../components/StatusDot';
import UsageMeter from '../components/UsageMeter';
import type { ThemeSettings } from '../theme-types';

/** A server's name, address and usage as the panel polls it (every 20 seconds at most). */
export default function ServerCard({ model, server }: ViewProps<'dashboard.serverCard'>) {
    const { liveStats } = useThemeSettings<ThemeSettings>();
    const { state } = model;
    const online = state.kind === 'ready' && state.power === 'running';

    return (
        <div className='space-y-4'>
            <div className='flex items-start gap-2'>
                <div className='min-w-0 flex-1'>
                    <p className='flex items-center gap-2 text-xs text-muted-foreground'>
                        <StatusDot online={online} />
                        {state.kind === 'ready' ? state.power : state.kind === 'loading' ? 'loading' : 'unavailable'}
                    </p>
                    <p className='mt-1 truncate text-lg font-bold'>{model.name}</p>
                    <p className='truncate font-mono text-xs text-muted-foreground'>{model.address ?? 'No address'}</p>
                </div>
                <Slot name='dashboard.serverRow.name.after' data={server} />
                {state.kind === 'unavailable' && <Badge tone='warning'>{state.reason.replace('-', ' ')}</Badge>}
            </div>
            {state.kind === 'loading' && <Spinner size='small' />}
            {liveStats && state.kind === 'ready' && (
                <div className='space-y-3'>
                    <UsageMeter label='CPU' text={`${state.cpu.value.toFixed(1)}%`} metric={state.cpu} />
                    <UsageMeter label='RAM' text={bytesToString(state.memory.value)} metric={state.memory} />
                    <UsageMeter label='Disk' text={bytesToString(state.disk.value)} metric={state.disk} />
                </div>
            )}
        </div>
    );
}
