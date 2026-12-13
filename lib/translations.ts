import type { ErrorCode } from '@/lib/errors';

export type AppLanguage = 'en' | 'tr';

export const errorMessages = {
  en: {
    network: 'Check your internet connection.',
    timeout: 'The request timed out.',
    validation: 'Check the information you entered.',
    unauthorized: 'Please sign in again.',
    forbidden: 'You don’t have access to this screen.',
    server: 'The service is temporarily unavailable.',
    configuration: 'The service isn’t configured yet.',
    unknown: 'This screen couldn’t load.',
    retry: 'Try again',
  },
  tr: {
    network: 'İnternet bağlantını kontrol et.',
    timeout: 'İstek zaman aşımına uğradı.',
    validation: 'Girdiğin bilgileri kontrol et.',
    unauthorized: 'Lütfen tekrar giriş yap.',
    forbidden: 'Bu ekrana erişim iznin yok.',
    server: 'Hizmet geçici olarak kullanılamıyor.',
    configuration: 'Hizmet henüz yapılandırılmadı.',
    unknown: 'Bu ekran yüklenemedi.',
    retry: 'Tekrar dene',
  },
} satisfies Record<AppLanguage, Record<ErrorCode | 'retry', string>>;
