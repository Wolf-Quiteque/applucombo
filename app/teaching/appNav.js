'use client'

// Native-app style back navigation for the teaching area.
// Every screen or sheet that opens registers how to close itself and adds a
// browser-history entry, so the phone's Back button (or swipe-back) closes the
// top-most screen instead of leaving the site. UI close buttons call goBack(),
// which goes through the same path.

const stack = []
let listening = false

function onPop() {
  const close = stack.pop()
  if (close) close()
}

export function pushBack(close) {
  if (typeof window === 'undefined') return
  if (!listening) {
    window.addEventListener('popstate', onPop)
    listening = true
  }
  stack.push(close)
  window.history.pushState({ appDepth: stack.length }, '')
}

export function goBack() {
  if (typeof window === 'undefined') return
  if (stack.length) window.history.back()
}

export function resetBack() {
  stack.length = 0
}

export const haptic = (pattern = 8) => {
  try {
    if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(pattern)
  } catch {}
}
