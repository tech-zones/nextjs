// Opens the floating AI assistant from anywhere (optionally with a first question).
export function openAssistant(prompt) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-assistant', { detail: { prompt } }));
  }
}
