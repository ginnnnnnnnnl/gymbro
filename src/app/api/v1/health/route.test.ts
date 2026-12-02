// import vites-environment node

import { beforeEach, expect, test, vi } from "vitest";
import { GET } from './route';

vi.mock('next/server', () => ({ connection: async () => { } })); // connection() only works in a real request

// set initial fake setting before test
beforeEach(() => {
    vi.unstubAllEnvs();
    vi.stubEnv('SUPABASE_URL', 'http://127.0.0.1:54321');
    vi.stubEnv('SUPABASE_PUBLISHABLE_KEY', 'sb_publishable_test');
});

test('return ok when Supabase answer', async () => {
    vi.stubGlobal('fetch', async () => new Response('{}', { status: 200 })) //fake supabase up
    const res = await GET();
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ status: 'ok' });
});

test('returns 503 when Supabase is down', async () => {
    vi.stubGlobal('fetch', async () => { throw new Error('Connection refused'); });
    //fake supabase down
    const res = await GET();
    expect(res.status).toBe(503);
    expect(await res.json()).toEqual({ status: 'down' });
});

test('returns 503 without details when a setting is missing', async () => {
    vi.stubEnv('SUPABASE_URL', '');
    const res = await GET();
    expect(res.status).toBe(503);
    expect(await res.text()).not.toContain('SUPABASE');
});