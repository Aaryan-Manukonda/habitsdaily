/** The small part of Google Identity Services that this app uses. */
export type CredentialResponse = { credential: string }

type GoogleAccountsId = {
  initialize(options: {
    client_id: string
    callback: (response: CredentialResponse) => void
  }): void
  renderButton(parent: HTMLElement, options: Record<string, string>): void
  disableAutoSelect(): void
}

declare global {
  interface Window {
    google?: { accounts: { id: GoogleAccountsId } }
  }
}

const GOOGLE_SCRIPT_URL = 'https://accounts.google.com/gsi/client'
let loading: Promise<void> | null = null

/** Loads Google's sign-in script once. */
export function loadGoogleScript(): Promise<void> {
  if (window.google?.accounts.id) return Promise.resolve()
  if (!loading) {
    loading = new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = GOOGLE_SCRIPT_URL
      script.async = true
      script.onload = () => resolve()
      script.onerror = () => {
        loading = null
        reject(new Error('Could not load Google sign-in'))
      }
      document.head.appendChild(script)
    })
  }
  return loading
}

/** Stops Google from signing the user in again automatically. */
export function googleSignOut(): void {
  window.google?.accounts.id.disableAutoSelect()
}
