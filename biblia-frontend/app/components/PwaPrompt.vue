<template>
  <ClientOnly>
    <div v-if="visible" class="fixed bottom-4 left-4 right-4 sm:left-auto sm:max-w-sm z-[60] bg-ink-fixed text-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
      <div class="flex-1 min-w-0">
        <template v-if="$pwa?.needRefresh">
          <p class="text-sm font-bold">Hay una versión nueva</p>
          <p class="text-xs text-white/60">Actualiza para ver los últimos cambios.</p>
        </template>
        <template v-else-if="showIos">
          <p class="text-sm font-bold">Instala BioScripture en tu iPhone</p>
          <p class="text-xs text-white/60">Toca <b>Compartir</b> (el cuadrado con flecha) y luego <b>Agregar a pantalla de inicio</b>.</p>
        </template>
        <template v-else>
          <p class="text-sm font-bold">Instala BioScripture</p>
          <p class="text-xs text-white/60">Ábrela como app y lee sin conexión.</p>
        </template>
      </div>
      <button v-if="$pwa?.needRefresh" @click="$pwa.updateServiceWorker()" class="px-3 py-1.5 bg-gold-400 text-ink-fixed text-sm font-bold rounded-lg hover:bg-gold-300 transition-colors">Actualizar</button>
      <button v-else-if="!showIos" @click="$pwa.install()" class="px-3 py-1.5 bg-gold-400 text-ink-fixed text-sm font-bold rounded-lg hover:bg-gold-300 transition-colors">Instalar</button>
      <button @click="dismiss" class="text-white/50 hover:text-white p-1" aria-label="Cerrar">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
      </button>
    </div>
  </ClientOnly>
</template>

<script setup>
const { $pwa } = useNuxtApp()
const KEY = 'pwa_install_dismissed'
const dismissed = ref(false)
const isIos = ref(false)

onMounted(() => {
  try { dismissed.value = localStorage.getItem(KEY) === '1' } catch { /* sin localStorage */ }
  // iOS nunca dispara el aviso de instalación: se explica el procedimiento manual (solo en Safari, que es donde existe).
  const ua = navigator.userAgent
  const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  const safari = !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua)
  const standalone = navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches
  isIos.value = ios && safari && !standalone
})

const showIos = computed(() => isIos.value && !dismissed.value && !$pwa?.needRefresh)

// Una actualización disponible siempre se muestra; la invitación a instalar se puede descartar.
const visible = computed(() => showIos.value || !!$pwa && ($pwa.needRefresh || ($pwa.showInstallPrompt && !$pwa.isPWAInstalled && !dismissed.value)))

const dismiss = () => {
  if ($pwa?.needRefresh) return $pwa.cancelPrompt()
  dismissed.value = true
  $pwa?.cancelInstall()
  try { localStorage.setItem(KEY, '1') } catch { /* no es crítico */ }
}
</script>
