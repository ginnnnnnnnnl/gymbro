import { connection } from 'next/server';
import { getEnv } from '@/lib/env';


// section 9 REST: GET /api/v1/health -> is the database up?

export async function GET() {
    await connection();  //run on every request, not once at build time

    try {
        const res = await fetch(`${getEnv('SUPABASE_URL')}/auth/v1/health`, {
            headers: { apikey: getEnv("SUPABASE_PUBLISHABLE_KEY") },
            signal: AbortSignal.timeout(3000), //Section 12.1 A10 give up after 3 seconds
        });
        if (res.ok) {
            return Response.json({ status: 'ok' });
        }
    } catch {
        // this for network error or missing setting
    }

    return Response.json({ status: 'down' }, { status: 503 }); // section 12.1 A10: no error details
}