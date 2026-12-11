import { Play, RotateCcw, Square } from 'lucide-react';
import { Button } from '@pterodactyl/sdk';
import type { ServerListItem } from '@pterodactyl/sdk/theme';

/** Signals go through the client API, so they work without a console connection. */
export default function PowerButtons({ item }: { item: ServerListItem }) {
    const { state, permissions, actions, sending } = item;
    if (state.kind !== 'ready') return null;

    return (
        <div className='flex gap-2'>
            {state.power === 'offline'
                ? permissions.start && (
                      <Button size='xsmall' color='green' disabled={sending} onClick={actions.start}>
                          <Play className='size-3.5' aria-hidden /> Start
                      </Button>
                  )
                : [
                      permissions.restart && (
                          <Button key='restart' size='xsmall' color='grey' disabled={sending} onClick={actions.restart}>
                              <RotateCcw className='size-3.5' aria-hidden /> Restart
                          </Button>
                      ),
                      permissions.stop && (
                          <Button key='stop' size='xsmall' color='red' disabled={sending} onClick={actions.stop}>
                              <Square className='size-3.5' aria-hidden /> Stop
                          </Button>
                      ),
                  ]}
        </div>
    );
}
