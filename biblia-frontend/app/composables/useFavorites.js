// Personajes favoritos guardados en el navegador (localStorage), sin cuentas.
const KEY = 'bioscripture_favorites'
const ids = ref([])
let loaded = false

function ensureLoaded() {
  if (loaded || !import.meta.client) return
  loaded = true
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]')
    if (Array.isArray(raw)) ids.value = raw
  } catch {
    // localStorage no disponible; los favoritos duran solo la sesión.
  }
}

export function useFavorites() {
  ensureLoaded()
  const isFavorite = (id) => ids.value.includes(id)
  const toggle = (id) => {
    ids.value = isFavorite(id) ? ids.value.filter((x) => x !== id) : [...ids.value, id]
    try { localStorage.setItem(KEY, JSON.stringify(ids.value)) } catch { /* no es crítico */ }
  }
  return { ids, isFavorite, toggle }
}
