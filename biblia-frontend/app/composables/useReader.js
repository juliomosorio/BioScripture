// Preferencias de lectura (tamaño de letra y modo lectura), guardadas en el navegador.
const KEY = 'bioscripture_reader'
export const READER_SIZES = ['prose-base', 'prose-lg', 'prose-xl', 'prose-2xl']
const state = reactive({ size: 1, focus: false })
let loaded = false

function ensureLoaded() {
  if (loaded || !import.meta.client) return
  loaded = true
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}')
    if (Number.isInteger(raw.size) && raw.size >= 0 && raw.size < READER_SIZES.length) state.size = raw.size
    state.focus = !!raw.focus
  } catch {
    // preferencias por defecto
  }
}

export function useReader() {
  // Se carga al montar (no en el render del servidor) para no provocar diferencias de hidratación.
  if (getCurrentInstance()) onNuxtReady(ensureLoaded)
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* no es crítico */ } }
  const bigger = () => { if (state.size < READER_SIZES.length - 1) { state.size++; save() } }
  const smaller = () => { if (state.size > 0) { state.size--; save() } }
  const toggleFocus = () => { state.focus = !state.focus; save() }
  return { state, bigger, smaller, toggleFocus, sizeClass: computed(() => READER_SIZES[state.size]) }
}
