import { Badge, Card, bytesToString } from '@pterodactyl/sdk';
import type { ViewProps } from '@pterodactyl/sdk/theme';
import UsageMeter from '../components/UsageMeter';

const withLimit = (value: number, limit: number, format: (n: number) => string) => (limit > 0 ? `${format(value)} / ${format(limit)}` : format(value));

/** Live values from the server's websocket; they update several times a second while it runs. */
export default function Stats({ model }: ViewProps<'server.stats'>) {
    const pct = (n: number) => `${n.toFixed(1)}%`;

    return (
        <Card title='Resources' actions={<Badge tone={model.state === 'running' ? 'success' : 'neutral'}>{model.state ?? 'unknown'}</Badge>}>
            <div className='space-y-4'>
                <UsageMeter label='CPU' text={withLimit(model.cpu.value, model.cpu.limit, pct)} metric={model.cpu} />
                <UsageMeter label='RAM' text={withLimit(model.memory.value, model.memory.limit, bytesToString)} metric={model.memory} />
                <UsageMeter label='Disk' text={withLimit(model.disk.value, model.disk.limit, bytesToString)} metric={model.disk} />
                <p className='font-mono text-xs text-muted-foreground'>{model.address ?? 'No allocation'}</p>
            </div>
        </Card>
    );
}
