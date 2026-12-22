export type SpeechRecognitionAlternativeLike = { transcript: string }
export type SpeechRecognitionResultLike = ArrayLike<SpeechRecognitionAlternativeLike> & { isFinal?: boolean }
export type SpeechRecognitionEventLike = { resultIndex: number; results: ArrayLike<SpeechRecognitionResultLike> }
export type RecognitionLike = {
  lang: string
  continuous: boolean
  interimResults: boolean
  onresult: ((event: SpeechRecognitionEventLike) => void) | null
  onerror: ((event: { error?: string }) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
}
type RecognitionConstructor = new () => RecognitionLike

declare global {
  interface Window {
    SpeechRecognition?: RecognitionConstructor
    webkitSpeechRecognition?: RecognitionConstructor
  }
}

export function createRecognition(): RecognitionLike | null {
  const Constructor = window.SpeechRecognition ?? window.webkitSpeechRecognition
  if (!Constructor) return null
  const recognition = new Constructor()
  recognition.lang = 'uz-UZ'
  recognition.continuous = true
  recognition.interimResults = false
  return recognition
}

/**
 * Prefer an installed Uzbek male voice (for example, Microsoft Sardor).
 * Browser voice availability depends on the device and operating system.
 */
function getPreferredUzbekMaleVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices()
  const uzbekVoices = voices.filter(voice => voice.lang.toLowerCase().startsWith('uz'))
  return (
    uzbekVoices.find(voice => /sardor|male|erkak/i.test(voice.name)) ??
    uzbekVoices[0] ??
    null
  )
}

export function speak(text: string) {
  if (!('speechSynthesis' in window)) return

  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'uz-UZ'
  utterance.rate = 0.96
  utterance.pitch = 0.94
  utterance.volume = 1

  const preferredVoice = getPreferredUzbekMaleVoice()
  if (preferredVoice) utterance.voice = preferredVoice

  window.speechSynthesis.speak(utterance)
}
