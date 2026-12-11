import { useState } from 'react';
import { readFlag, writeFlag } from '../lib/storage';

const KEY = 'atyro:rail';

/** Desktop sidebar collapsed state, remembered per browser. `initial` is the admin's default. */
export function usePersistedRail(initial: boolean): [boolean, () => void] {
    const [rail, setRail] = useState(() => readFlag(KEY, initial));
    const toggle = () => {
        const next = !rail;
        setRail(next);
        writeFlag(KEY, next);
    };
    return [rail, toggle];
}
