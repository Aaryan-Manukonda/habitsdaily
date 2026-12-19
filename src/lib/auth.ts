export type SignedInUser = {
  /** Only the first name is kept, to say hello. No email, no photo. */
  firstName: string
}

export const USER_STORAGE_KEY = 'habitsdaily.user'
const MAX_FIRST_NAME_LENGTH = 40

function cleanFirstName(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const firstName = value
    .trim()
    .split(/\s+/)[0]
    ?.slice(0, MAX_FIRST_NAME_LENGTH)
  return firstName ? firstName : null
}

/**
 * Reads the first name from the ID token Google gives the browser.
 * Note: without a server we cannot verify this token, so this is only used
 * to say hello, never to protect data.
 */
export function firstNameFromCredential(credential: string): string | null {
  const parts = credential.split('.')
  if (parts.length !== 3) return null

  try {
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/')
    const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=')
    const bytes = Uint8Array.from(atob(padded), (char) => char.charCodeAt(0))
    const payload: unknown = JSON.parse(new TextDecoder().decode(bytes))
    if (typeof payload !== 'object' || payload === null) return null

    const { given_name: givenName, name } = payload as Record<string, unknown>
    return cleanFirstName(givenName) ?? cleanFirstName(name)
  } catch {
    return null
  }
}

export function loadUser(storage: Storage): SignedInUser | null {
  const raw = storage.getItem(USER_STORAGE_KEY)
  if (raw === null) return null
  try {
    const data: unknown = JSON.parse(raw)
    if (typeof data !== 'object' || data === null) return null
    const firstName = cleanFirstName(
      (data as Record<string, unknown>).firstName,
    )
    return firstName ? { firstName } : null
  } catch {
    return null
  }
}

export function saveUser(storage: Storage, user: SignedInUser): void {
  storage.setItem(USER_STORAGE_KEY, JSON.stringify(user))
}

export function clearUser(storage: Storage): void {
  storage.removeItem(USER_STORAGE_KEY)
}
