<template>
  <div class="min-h-screen bg-parchment py-16 px-4 sm:px-6 lg:px-8 text-ink">
    <div class="max-w-3xl mx-auto">
      <header class="text-center mb-10">
        <h2 class="text-brand-600 font-extrabold tracking-widest text-sm uppercase mb-3">Guardados en este dispositivo</h2>
        <h1 class="font-serif text-5xl md:text-6xl font-black tracking-tight">Favoritos</h1>
      </header>

      <ClientOnly>
        <div v-if="favorites.length" class="space-y-3">
          <CharacterRow v-for="c in favorites" :key="c.id" :character="c" />
        </div>
        <div v-else class="bg-surface border border-line rounded-3xl p-10 text-center">
          <p class="text-ink-soft mb-5">Aún no tienes favoritos. Toca el corazón en la portada de un personaje para guardarlo aquí.</p>
          <NuxtLink to="/" class="inline-block px-6 py-3 bg-ink-fixed hover:bg-brand-600 text-white dark:bg-gold-400 dark:hover:bg-gold-300 dark:text-ink-fixed font-bold rounded-xl transition-colors">Explorar personajes</NuxtLink>
        </div>
        <template #fallback><p class="text-center text-ink-faint">Cargando...</p></template>
      </ClientOnly>
    </div>
  </div>
</template>

<script setup>
useHead({ title: 'Favoritos' })
const { data: all } = await useAllCharacters()
const { ids } = useFavorites()
const favorites = computed(() => ids.value.map((id) => all.value.find((c) => c.id === id)).filter(Boolean))
</script>
