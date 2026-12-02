// Lectura en voz alta con la síntesis de voz del propio navegador (gratis, sin servidor).
// El texto se parte en frases porque algunos navegadores cortan las locuciones largas.
const status = ref('idle') // idle | playing | paused
let queue = []
let index = 0
let token = 0

function pickVoice() {
  const voices = window.speechSynthesis.getVoices()
  return voices.find((v) => /^es[-_](MX|US|419)/i.test(v.lang)) || voices.find((v) => /^es/i.test(v.lang)) || null
}

function toChunks(sections) {
  const out = []
  for (const s of sections) {
    if (s.heading) out.push(s.heading + '.')
    for (const sentence of String(s.content || '').replace(/\s+/g, ' ').match(/[^.!?]+[.!?]*/g) || []) {
      const t = sentence.trim()
      if (t) out.push(t)
    }
  }
  return out
}

export function useSpeech() {
  const supported = import.meta.client && 'speechSynthesis' in window

  const speakNext = (myToken) => {
    if (myToken !== token) return
    if (index >= queue.length) { status.value = 'idle'; return }
    const u = new SpeechSynthesisUtterance(queue[index])
    const voice = pickVoice()
    u.lang = voice?.lang || 'es-ES'
    if (voice) u.voice = voice
    u.rate = 0.95
    u.onend = () => { index++; speakNext(myToken) }
    u.onerror = () => { if (myToken === token) status.value = 'idle' }
    window.speechSynthesis.speak(u)
  }

  const play = (sections) => {
    if (!supported) return
    window.speechSynthesis.cancel()
    queue = toChunks(sections)
    index = 0
    token++
    status.value = 'playing'
    speakNext(token)
  }
  const pause = () => { if (supported && status.value === 'playing') { window.speechSynthesis.pause(); status.value = 'paused' } }
  const resume = () => { if (supported && status.value === 'paused') { window.speechSynthesis.resume(); status.value = 'playing' } }
  const stop = () => {
    if (!supported) return
    token++
    window.speechSynthesis.cancel()
    status.value = 'idle'
  }

  return { supported, status, play, pause, resume, stop }
}
