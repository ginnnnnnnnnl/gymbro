//import vite environment

import { existsSync, readdirSync } from "node:fs";
import { dirname, join } from 'node:path';
import { expect, test } from 'vitest';

//section 6 loading states: every page needs a skeleton -> make this test to check

test('every page has a loading.tsx next to it', () => {
    //every file under src/app
    const files = readdirSync('src/app', { recursive: true }) as string[];
    const pages = files.filter((file) => file.endsWith('page.tsx'));
    const missing = pages.filter((page) => !existsSync(join('src/app', dirname(page), 'loading.tsx')));
    expect(missing).toEqual([]); // lists any page without a skeleton
});