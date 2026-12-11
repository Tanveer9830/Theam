import { skin } from '@pterodactyl/sdk/theme';

/** Builds on classic's recipes by adding classes they do not set. */
export const dialogSkin = skin('Dialog', {
    backdrop: (_state, below) => below('backdrop-blur-sm'),
    description: (_state, below) => below('text-balance'),
});
