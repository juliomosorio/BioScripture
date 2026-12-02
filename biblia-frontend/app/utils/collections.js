// Colecciones temáticas: rutas de lectura. Se arman con ids o con una regla sobre los datos,
// y solo cuentan los personajes que existan, así que sobreviven a altas y bajas de contenido.
const hasRole = (c, word) => (c.roles || []).some((r) => r.toLowerCase().includes(word))

export const COLLECTIONS = [
  { slug: 'los-inicios', title: 'Los inicios', desc: 'La primera familia y el mundo antes y después del diluvio.', ids: ['adan', 'eva', 'cain', 'noe'] },
  { slug: 'patriarcas', title: 'Los patriarcas', desc: 'Abraham, Isaac, Jacob y José: la historia de una promesa.', ids: ['abraham', 'sara', 'agar', 'lot', 'isaac', 'jacob', 'jose'] },
  { slug: 'mujeres-de-la-biblia', title: 'Mujeres de la Biblia', desc: 'Matriarcas, jueces, reinas y discípulas.', ids: ['eva', 'sara', 'agar', 'rut', 'debora', 'betsabe', 'ester', 'maria', 'maria-magdalena'] },
  { slug: 'jueces-de-israel', title: 'Jueces de Israel', desc: 'Líderes en tiempos sin rey.', match: (c) => c.era === 'Jueces' },
  { slug: 'reyes-de-israel', title: 'Reyes de Israel', desc: 'De Saúl a Salomón, y quienes los rodearon.', ids: ['samuel', 'saul', 'jonatan', 'david', 'betsabe', 'salomon'] },
  { slug: 'profetas', title: 'Los profetas', desc: 'Voces que hablaron a reyes y a pueblos.', match: (c) => hasRole(c, 'profet') },
  { slug: 'alrededor-de-jesus', title: 'Alrededor de Jesús', desc: 'Su familia, sus seguidores y quienes lo juzgaron.', ids: ['maria', 'juan-el-bautista', 'jesus', 'pedro', 'maria-magdalena', 'nicodemo', 'zaqueo', 'judas-iscariote', 'poncio-pilato'] },
  { slug: 'apostoles', title: 'Los apóstoles', desc: 'Los enviados: del pescador al perseguidor convertido.', match: (c) => hasRole(c, 'apóstol') },
  { slug: 'evangelistas', title: 'Los evangelistas y sus compañeros', desc: 'Quienes pusieron por escrito la vida de Jesús y la iglesia primitiva.', ids: ['mateo', 'marcos', 'lucas', 'juan-apostol', 'pablo-de-tarso', 'esteban'] },
]

// Devuelve los personajes de la colección, en el orden de la lista (o cronológico si es por regla).
export function resolveCollection(col, summary = []) {
  if (col.ids) return col.ids.map((id) => summary.find((s) => s.id === id)).filter(Boolean)
  return summary.filter(col.match).sort((a, b) => eraRank(a.era) - eraRank(b.era))
}
