import { character, ui } from '../data/character'
import { food } from '../data/food'
import { music } from '../data/music'
import { movies } from '../data/movies'
import { galleryCopy } from '../data/gallery'
import vi from '../data/locales/vi'
import en from '../data/locales/en'

// Merge translations without duplicating owner-supplied image paths or identity data.
// Stable IDs keep menu/artist translations attached correctly after reordering.
function merge(base, translation) {
  if (translation === undefined) return base
  if (Array.isArray(base) && Array.isArray(translation)) {
    return base.map((item, index) => merge(item, item?.id
      ? translation.find(entry => entry.id === item.id)
      : translation[index]))
  }
  if (base && translation && typeof base === 'object' && !Array.isArray(base)) {
    return Object.fromEntries([...new Set([...Object.keys(base), ...Object.keys(translation)])]
      .map(key => [key, merge(base[key], translation[key])]))
  }
  return translation
}

const shared = { character, ui, food, music, movies, galleryCopy }
export const content = { vi: merge(shared, vi), en: merge(shared, en) }

// Optional bilingual gallery captions/alt text; existing plain strings still work.
export function localizedText(value, language) {
  if (typeof value === 'string') return value
  return value?.[language] || value?.vi || value?.en || ''
}
