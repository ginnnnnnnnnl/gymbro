import { expect, test, vi } from 'vitest';
import { getEnv } from './env';

test('returns the value when the setting exists', () => {
    vi.stubEnv('MY_SETTING', 'hello'); //pretend this setting exists -> for this test only
    expect(getEnv('MY_SETTING')).toBe('hello');
});

test('throws a clear error when the setting is missing', () => {
    expect(() => getEnv('NOT_SET')).toThrow('Missing environment variable: NOT_SET')
});
