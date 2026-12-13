import { AppError } from '@/lib/errors';
import { getSupabase } from '@/lib/supabase';

jest.mock('expo/virtual/env', () => ({ env: {} }));
const { env } = jest.requireMock<{ env: Record<string, string> }>('expo/virtual/env');

afterEach(() => {
  jest.restoreAllMocks();
});

test('yapılandırma hatası önbelleğe alınmaz ve geçerli istemci tekrar kullanılır', async () => {
  expect(getSupabase).toThrow(new AppError('configuration'));
  env.EXPO_PUBLIC_SUPABASE_URL = 'https://example.invalid';
  env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY = 'sb_secret_invalid';
  expect(getSupabase).toThrow(new AppError('configuration'));

  env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_test';
  const request = jest
    .spyOn(globalThis, 'fetch')
    .mockResolvedValue(new Response('[]', { headers: { 'Content-Type': 'application/json' } }));

  const client = getSupabase();
  expect(getSupabase()).toBe(client);
  expect(request).not.toHaveBeenCalled();
  const { data, error } = await client.from('example').select('id');
  expect(error).toBeNull();
  expect(data).toEqual([]);
  expect(String(request.mock.calls[0][0])).toBe(
    'https://example.invalid/rest/v1/example?select=id',
  );
});
