// reads a setting from .env.local (on your computer) or from Vercel (live)

export function getEnv(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`Missing environment variable: ${name}`); // section 12.1 A09 : says which one, never its value
    }
    return value;
}