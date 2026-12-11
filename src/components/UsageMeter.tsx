import { ProgressBar } from '@pterodactyl/sdk';
import type { ServerStatMetric } from '@pterodactyl/sdk/theme';
import { percent } from '../lib/percent';

/** One labelled usage bar. `text` is the right-hand reading, e.g. "12.5%" or "1.2 GB / 4 GB". */
export default function UsageMeter({ label, text, metric }: { label: string; text: string; metric: ServerStatMetric }) {
    return (
        <div className='space-y-1'>
            <div className='flex justify-between text-xs'>
                <span className='font-semibold text-foreground'>{label}</span>
                <span className='text-muted-foreground'>{text}</span>
            </div>
            <ProgressBar value={percent(metric)} label={label} tone={metric.alarm ?? 'accent'} />
        </div>
    );
}
