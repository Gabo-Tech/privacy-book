import { computed, ref } from 'vue'
import en from '@/i18n/en.json'
import es from '@/i18n/es.json'

export type Language = 'en' | 'es'

const STORAGE_KEY = 'digital-fortress-lang'

const dictionary = {
  en,
  es,
}

function getLanguageFromList(candidates: string[]): Language {
  for (const candidate of candidates) {
    const normalized = candidate.toLowerCase()
    if (normalized.startsWith('es')) {
      return 'es'
    }

    if (normalized.startsWith('en')) {
      return 'en'
    }
  }

  return 'en'
}

function parseAcceptLanguage(headerValue: string): string[] {
  return headerValue
    .split(',')
    .map((entry) => entry.trim().split(';')[0] ?? '')
    .filter((value): value is string => value.length > 0)
}

export function useLanguage() {
  const language = ref<Language>('en')

  function detectLanguage(acceptLanguageHeader?: string): Language {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'en' || stored === 'es') {
      return stored
    }

    if (acceptLanguageHeader) {
      return getLanguageFromList(parseAcceptLanguage(acceptLanguageHeader))
    }

    if (Array.isArray(navigator.languages) && navigator.languages.length > 0) {
      return getLanguageFromList(navigator.languages)
    }

    if (navigator.language) {
      return getLanguageFromList([navigator.language])
    }

    return 'en'
  }

  function setLanguage(next: Language) {
    language.value = next
    localStorage.setItem(STORAGE_KEY, next)
    document.documentElement.lang = next
  }

  function initLanguage(acceptLanguageHeader?: string) {
    setLanguage(detectLanguage(acceptLanguageHeader))
  }

  const messages = computed(() => dictionary)

  return {
    language,
    messages,
    setLanguage,
    initLanguage,
  }
}
