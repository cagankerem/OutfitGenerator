import { AppError, toAppError } from '@/lib/errors';

test('uygulama hatası aynı nesne olarak korunur', () => {
  const error = new AppError('validation');
  expect(toAppError(error)).toBe(error);
});

test.each([
  [new TypeError('Network request failed'), 'network'],
  [Object.assign(new Error(), { name: 'TimeoutError' }), 'timeout'],
  [{ status: 401 }, 'unauthorized'],
  [{ status: 403 }, 'forbidden'],
  [{ status: 422 }, 'validation'],
  [{ status: 503 }, 'server'],
  [{ status: 504 }, 'timeout'],
  [null, 'unknown'],
  ['unexpected', 'unknown'],
] as const)('hata türünü belirler (%#)', (input, code) => {
  expect(toAppError(input).code).toBe(code);
});
