type TranslationMap = Record<string, Record<string, unknown>>;

const supportedLanguages = new Set(['en', 'fr', 'es', 'ar']);

export const getRequestLanguage = (value: unknown) => {
  const lang = typeof value === 'string' ? value.toLowerCase() : 'en';
  return supportedLanguages.has(lang) ? lang : 'en';
};

const isTranslationMap = (value: unknown): value is TranslationMap => {
  return Boolean(value && typeof value === 'object' && !Array.isArray(value));
};

export const translatedField = (translations: unknown, lang: string, field: string, fallback: string) => {
  if (lang === 'en' || !isTranslationMap(translations)) {
    return fallback;
  }

  const translated = translations[lang]?.[field];
  return typeof translated === 'string' && translated.trim() ? translated : fallback;
};
