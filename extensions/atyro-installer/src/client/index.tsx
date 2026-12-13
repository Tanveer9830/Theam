import { definePterodactylExtension } from '@pterodactyl/sdk';
import ConsoleAddons from './slots/ConsoleAddons';

export default definePterodactylExtension({
    setup({ slots, screens }) {
        screens.register('game-installer', () => import('./screens/GameInstaller'));
        slots.register('server.console.after', ConsoleAddons);
    },
});
