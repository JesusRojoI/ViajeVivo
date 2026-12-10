import es from '@/i18n/es.json';
import en from '@/i18n/en.json';

const dictionaries: Record<string, Record<string, string>> = {
  es: es as Record<string, string>,
  en: en as Record<string, string>,
};

/**
 * Traducción basada en diccionarios JSON (es/en).
 * Útil en el servidor (correos, rutas API) donde no hay provider de React.
 */
export function translate(text: string, locale?: string): string {
  const dictionary = dictionaries[locale === 'en' ? 'en' : 'es'];
  return dictionary[text] ?? text;
}
