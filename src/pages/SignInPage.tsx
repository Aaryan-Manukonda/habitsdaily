import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { buttonLinkClass } from '../components/styles'
import { GOOGLE_CLIENT_ID } from '../config'
import { firstNameFromCredential, saveUser } from '../lib/auth'
import { loadGoogleScript } from '../lib/google'

const NOT_SET_UP = 'Google sign-in is not set up yet.'
const LOAD_FAILED =
  'Could not load Google sign-in. Check your internet connection, or continue without signing in.'
const SIGN_IN_FAILED = 'Sign-in did not work. Please try again.'

function SignInPage() {
  const navigate = useNavigate()
  const buttonRef = useRef<HTMLDivElement>(null)
  const [error, setError] = useState<string | null>(
    GOOGLE_CLIENT_ID ? null : NOT_SET_UP,
  )

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) return
    let cancelled = false

    loadGoogleScript()
      .then(() => {
        const google = window.google
        if (cancelled || !buttonRef.current || !google) return
        google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: (response) => {
            const firstName = firstNameFromCredential(response.credential)
            if (!firstName) {
              setError(SIGN_IN_FAILED)
              return
            }
            saveUser(window.sessionStorage, { firstName })
            navigate('/app')
          },
        })
        google.accounts.id.renderButton(buttonRef.current, {
          theme: 'outline',
          size: 'large',
          text: 'signin_with',
          shape: 'pill',
        })
      })
      .catch(() => {
        if (!cancelled) setError(LOAD_FAILED)
      })

    return () => {
      cancelled = true
    }
  }, [navigate])

  return (
    <main className="mx-auto max-w-md px-4 py-12">
      <h1 className="text-3xl font-bold text-sky-800">Sign in</h1>
      <p className="mt-2 text-slate-700">
        Sign in with Google so HabitsDaily can say hello.
      </p>

      <section className="mt-8 rounded-xl bg-white p-6 shadow-sm ring-1 ring-sky-200">
        <div ref={buttonRef} className="flex min-h-11 justify-center" />
        {error && (
          <p role="alert" className="mt-3 text-center font-medium text-red-700">
            {error}
          </p>
        )}
        <p className="mt-6 rounded-md bg-amber-50 px-3 py-2 text-sm text-amber-900">
          Demo sign-in: we only keep your first name, in this browser tab, to
          say hello. We never see your password. Your water and medicines data
          stays in this browser.
        </p>
      </section>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link to="/app" className={buttonLinkClass}>
          Continue without signing in
        </Link>
        <Link to="/" className={buttonLinkClass}>
          <span aria-hidden="true">← </span>Back to the home page
        </Link>
      </div>
    </main>
  )
}

export default SignInPage
