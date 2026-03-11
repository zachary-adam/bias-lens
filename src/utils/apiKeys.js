const STORAGE = {
  openai: 'framescope_openai_key',
  gemini: 'framescope_gemini_key',
  hf:     'framescope_hf_token',
}

export function getKeys() {
  return {
    openai: localStorage.getItem(STORAGE.openai) || '',
    gemini: localStorage.getItem(STORAGE.gemini) || '',
    hf:     localStorage.getItem(STORAGE.hf)     || '',
  }
}

export function saveKeys({ openai, gemini, hf }) {
  const set = (k, v) => v?.trim()
    ? localStorage.setItem(k, v.trim())
    : localStorage.removeItem(k)
  set(STORAGE.openai, openai)
  set(STORAGE.gemini, gemini)
  set(STORAGE.hf,     hf)
}

export function hasAnyKey() {
  return Object.values(STORAGE).some(k => !!localStorage.getItem(k))
}
