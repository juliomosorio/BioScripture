<template>
  <div class="min-h-screen bg-parchment py-16 px-4 sm:px-6 lg:px-8 text-ink">
    <div class="max-w-3xl mx-auto">
      <NuxtLink to="/colecciones" class="text-sm font-semibold text-brand-600 hover:text-brand-700">&larr; Todas las colecciones</NuxtLink>

      <header class="mt-6 mb-8">
        <h1 class="font-serif text-4xl md:text-5xl font-black tracking-tight">{{ col.title }}</h1>
        <p class="text-ink-soft mt-3">{{ col.desc }}</p>
        <div class="h-2 rounded-full bg-line-soft overflow-hidden mt-6 mb-2">
          <ClientOnly><div class="h-full bg-brand-500 rounded-full transition-all" :style="{ width: `${pct}%` }"></div></ClientOnly>
        </div>
        <ClientOnly>
          <p class="text-xs font-bold uppercase tracking-wider text-ink-faint">{{ done }} de {{ members.length }} leídos</p>
          <p v-if="members.length && done === members.length" class="mt-3 text-brand-600 font-bold">Colección completada.</p>
          <NuxtLink v-else-if="nextUnread" :to="`/personaje/${nextUnread.id}`" class="inline-block mt-4 px-6 py-3 bg-ink-fixed hover:bg-brand-600 text-white dark:bg-gold-400 dark:hover:bg-gold-300 dark:text-ink-fixed font-bold rounded-xl transition-colors">
            {{ done ? 'Continuar con' : 'Empezar con' }} {{ nextUnread.name }} &rarr;
          </NuxtLink>
        </ClientOnly>
      </header>

      <div class="space-y-3">
        <CharacterRow v-for="c in members" :key="c.id" :character="c" />
      </div>
    </div>
  </div>
</template>

<script setup>
const route = useRoute()
const col = COLLECTIONS.find((c) => c.slug === route.params.slug)
if (!col) throw createError({ statusCode: 404, statusMessage: 'Colección no encontrada', fatal: true })
useHead({ title: col.title })

const config = useRuntimeConfig()
const { data: summary } = await useFetch(`${config.public.apiBase}/characters/summary/`, { default: () => [], retry: 6, retryDelay: 3000 })
const { readIds } = useReadProgress()

const members = computed(() => resolveCollection(col, summary.value))
const done = computed(() => members.value.filter((m) => readIds.value.has(m.id)).length)
const pct = computed(() => (members.value.length ? Math.round((done.value / members.value.length) * 100) : 0))
const nextUnread = computed(() => members.value.find((m) => !readIds.value.has(m.id)))
</script>
