import { UI, type Locale } from '../consts.ts';

type Strings = (typeof UI)[Locale];

export function useTranslations(locale: Locale) {
  return function t(key: keyof Strings): string {
    const dict = UI[locale] ?? UI.zh;
    return (dict as Record<string, string>)[key] ?? (UI.zh as Record<string, string>)[key] ?? String(key);
  };
}

export type Translator = ReturnType<typeof useTranslations>;

export function isLocale(value: string | undefined | null): value is Locale {
  return value === 'zh' || value === 'en';
}