import { describe, expect, it } from 'vitest'
import { fakeCredential } from '../mocks/googleCredential'
import {
  clearUser,
  firstNameFromCredential,
  loadUser,
  saveUser,
  USER_STORAGE_KEY,
} from './auth'

describe('firstNameFromCredential', () => {
  it('reads given_name', () => {
    expect(
      firstNameFromCredential(
        fakeCredential({ given_name: 'Mark', email: 'mark@example.com' }),
      ),
    ).toBe('Mark')
  })

  it('falls back to the first word of name', () => {
    expect(
      firstNameFromCredential(fakeCredential({ name: 'Mark Example' })),
    ).toBe('Mark')
  })

  it('handles accents and other alphabets', () => {
    expect(firstNameFromCredential(fakeCredential({ given_name: 'Zoë' }))).toBe(
      'Zoë',
    )
  })

  it('cuts very long names to 40 characters', () => {
    const name = firstNameFromCredential(
      fakeCredential({ given_name: 'a'.repeat(100) }),
    )
    expect(name).toHaveLength(40)
  })

  it.each([
    ['not a token', 'nonsense'],
    ['broken payload', 'header.!!!.signature'],
    ['no name', fakeCredential({ email: 'mark@example.com' })],
    ['empty name', fakeCredential({ given_name: '   ' })],
  ])('returns null for %s', (_label, credential) => {
    expect(firstNameFromCredential(credential)).toBeNull()
  })
})

describe('user storage', () => {
  it('saves, loads and clears only the first name', () => {
    saveUser(window.sessionStorage, { firstName: 'Mark' })
    expect(loadUser(window.sessionStorage)).toEqual({ firstName: 'Mark' })
    clearUser(window.sessionStorage)
    expect(loadUser(window.sessionStorage)).toBeNull()
  })

  it('ignores broken saved data', () => {
    window.sessionStorage.setItem(USER_STORAGE_KEY, '{oops')
    expect(loadUser(window.sessionStorage)).toBeNull()
  })
})
