<template>
  <div class="min-h-screen bg-parchment py-16 px-4 sm:px-6 lg:px-8 text-ink">
    <div class="max-w-5xl mx-auto">
      <header class="text-center mb-12">
        <h2 class="text-brand-600 font-extrabold tracking-widest text-sm uppercase mb-3">Rutas de lectura</h2>
        <h1 class="font-serif text-5xl md:text-6xl font-black tracking-tight">Colecciones</h1>
        <p class="text-ink-soft mt-4 max-w-xl mx-auto">Agrupaciones temáticas para recorrer las historias con un hilo conductor. Tu avance se guarda en este dispositivo.</p>
      </header>

      <div class="grid sm:grid-cols-2 gap-5">
        <NuxtLink v-for="col in cards" :key="col.slug" :to="`/colecciones/${col.slug}`" class="block bg-surface border border-line rounded-3xl p-6 hover:border-gold-200 hover:shadow-lg transition-all">
          <h3 class="font-serif text-2xl font-black mb-1">{{ col.title }}</h3>
          <p class="text-sm text-ink-soft mb-4">{{ col.desc }}</p>
          <div class="h-1.5 rounded-full bg-line-soft overflow-hidden mb-2">
            <ClientOnly><div class="h-full bg-brand-500 rounded-full" :style="{ width: `${col.pct}%` }"></div></ClientOnly>
          </div>
          <ClientOnly>
            <p class="text-xs font-bold uppercase tracking-wider text-ink-faint">{{ col.done }} de {{ col.total }} leídos</p>
            <template #fallback><p class="text-xs font-bold uppercase tracking-wider text-ink-faint">{{ col.total }} personajes</p></template>
          </ClientOnly>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
useHead({ title: 'Colecciones' })
const config = useRuntimeConfig()
const { data: summary } = await useFetch(`${config.public.apiBase}/characters/summary/`, { default: () => [], retry: 6, retryDelay: 3000 })
const { readIds } = useReadProgress()

const cards = computed(() => COLLECTIONS.map((col) => {
  const members = resolveCollection(col, summary.value)
  const done = members.filter((m) => readIds.value.has(m.id)).length
  return { ...col, total: members.length, done, pct: members.length ? Math.round((done / members.length) * 100) : 0 }
}).filter((c) => c.total > 0))
</script>
