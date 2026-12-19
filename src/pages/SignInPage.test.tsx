import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { loadUser } from '../lib/auth'
import type { CredentialResponse } from '../lib/google'
import { fakeCredential } from '../mocks/googleCredential'
import SignInPage from './SignInPage'

const mocks = vi.hoisted(() => ({ clientId: '' }))

vi.mock('../config', () => ({
  get GOOGLE_CLIENT_ID() {
    return mocks.clientId
  },
}))

function renderPage() {
  return render(
    <MemoryRouter initialEntries={['/signin']}>
      <Routes>
        <Route path="/signin" element={<SignInPage />} />
        <Route path="/app" element={<h1>Today page</h1>} />
      </Routes>
    </MemoryRouter>,
  )
}

function fakeGoogle() {
  let callback: ((response: CredentialResponse) => void) | undefined
  const renderButton = vi.fn()
  window.google = {
    accounts: {
      id: {
        initialize: (options) => {
          callback = options.callback
        },
        renderButton,
        disableAutoSelect: vi.fn(),
      },
    },
  }
  return {
    renderButton,
    signIn: (credential: string) => callback?.({ credential }),
  }
}

afterEach(() => {
  mocks.clientId = ''
  delete window.google
})

describe('SignInPage', () => {
  it('says when Google sign-in is not set up, and offers a way in', () => {
    renderPage()
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Google sign-in is not set up yet.',
    )
    expect(
      screen.getByRole('link', { name: 'Continue without signing in' }),
    ).toHaveAttribute('href', '/app')
  })

  it('explains what is kept', () => {
    renderPage()
    expect(
      screen.getByText(/we only keep your first name/i),
    ).toBeInTheDocument()
  })

  it('shows the Google button and signs in with the first name only', async () => {
    mocks.clientId = 'test-client-id.apps.googleusercontent.com'
    const google = fakeGoogle()
    renderPage()
    await waitFor(() => expect(google.renderButton).toHaveBeenCalled())

    google.signIn(
      fakeCredential({ given_name: 'Mark', email: 'mark@example.com' }),
    )

    expect(
      await screen.findByRole('heading', { name: 'Today page' }),
    ).toBeInTheDocument()
    expect(loadUser(window.sessionStorage)).toEqual({ firstName: 'Mark' })
    expect(window.sessionStorage.getItem('habitsdaily.user')).not.toContain(
      'example.com',
    )
  })

  it('shows an error if the Google answer has no name', async () => {
    mocks.clientId = 'test-client-id.apps.googleusercontent.com'
    const google = fakeGoogle()
    renderPage()
    await waitFor(() => expect(google.renderButton).toHaveBeenCalled())

    google.signIn('nonsense')

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Sign-in did not work. Please try again.',
    )
    expect(loadUser(window.sessionStorage)).toBeNull()
  })
})
