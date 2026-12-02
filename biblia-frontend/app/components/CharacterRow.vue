<template>
  <NuxtLink :to="`/personaje/${character.id}`" class="flex items-center gap-4 bg-surface border border-line rounded-2xl p-4 hover:border-gold-200 hover:shadow-md transition-all">
    <div class="relative w-12 h-12 shrink-0">
      <CharacterIcon :roles="character.roles" />
      <ClientOnly>
        <span v-if="isRead(character.id)" title="Ya leíste esta historia" class="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-brand-600 border-2 border-parchment flex items-center justify-center text-white">
          <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>
        </span>
      </ClientOnly>
    </div>
    <div class="min-w-0">
      <p class="font-serif text-xl font-black text-ink truncate">{{ character.name }}</p>
      <p class="text-sm text-ink-faint truncate">{{ character.era }}<template v-if="character.roles?.length"> · {{ character.roles.slice(0, 2).join(', ') }}</template></p>
    </div>
  </NuxtLink>
</template>

<script setup>
defineProps({ character: { type: Object, required: true } })
const { isRead } = useReadProgress()
</script>
