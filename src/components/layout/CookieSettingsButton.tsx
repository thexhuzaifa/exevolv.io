'use client'

export default function CookieSettingsButton() {
  const reset = () => {
    try {
      localStorage.removeItem('cookie-consent')
    } catch {
      // storage blocked: nothing to reset
    }
    window.location.reload()
  }

  return (
    <button type="button" onClick={reset} className="hover:text-primary transition-colors">
      Cookie settings
    </button>
  )
}
