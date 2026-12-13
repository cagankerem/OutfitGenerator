export type ErrorCode =
  | 'network'
  | 'timeout'
  | 'validation'
  | 'unauthorized'
  | 'forbidden'
  | 'server'
  | 'configuration'
  | 'unknown';

export class AppError extends Error {
  constructor(readonly code: ErrorCode) {
    super(code);
    this.name = 'AppError';
  }
}

// Never copy raw server messages, URLs or request details into the UI.
export function toAppError(error: unknown): AppError {
  if (error instanceof AppError) return error;

  if (error instanceof Error && error.name === 'TimeoutError') return new AppError('timeout');
  if (error instanceof TypeError && /network request failed|failed to fetch/i.test(error.message)) {
    return new AppError('network');
  }

  if (error && typeof error === 'object' && 'status' in error) {
    const { status } = error;
    if (status === 401) return new AppError('unauthorized');
    if (status === 403) return new AppError('forbidden');
    if (status === 408 || status === 504) return new AppError('timeout');
    if (status === 422) return new AppError('validation');
    if (typeof status === 'number' && status >= 500 && status < 600) return new AppError('server');
  }

  return new AppError('unknown');
}
