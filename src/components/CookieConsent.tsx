import { useEffect, useRef, useState, type PropsWithChildren } from 'react'
import { X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CookieConsentContext } from './CookieConsentContext'

const CONSENT_STORAGE_KEY = 'agmarkets:cookie-consent'
const CONSENT_POLICY_VERSION = '2026-12-27-v1'

function hasCurrentConsent(value: string): boolean {
  const parsed: unknown = JSON.parse(value)
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return false
  return 'policyVersion' in parsed &&
    parsed.policyVersion === CONSENT_POLICY_VERSION &&
    'necessary' in parsed &&
    parsed.necessary === true
}

export function CookieConsentProvider({ children }: PropsWithChildren) {
  const [ready, setReady] = useState(false)
  const [hasConsent, setHasConsent] = useState(false)
  const [preferencesOpen, setPreferencesOpen] = useState(false)
  const [storageError, setStorageError] = useState<string | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const openerRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    // Read after hydration so server and browser renders start from the same state.
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY)
      // oxlint-disable-next-line react/set-state-in-effect
      setHasConsent(saved !== null && hasCurrentConsent(saved))
    } catch {
      setStorageError('Saved preferences could not be read. Please choose again.')
    } finally {
      setReady(true)
    }
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (preferencesOpen && !dialog.open) {
      dialog.showModal()
      closeButtonRef.current?.focus()
    } else if (!preferencesOpen && dialog.open) {
      dialog.close()
    }
  }, [preferencesOpen])

  const openPreferences = (trigger: HTMLButtonElement) => {
    openerRef.current = trigger
    setPreferencesOpen(true)
  }

  const saveConsent = () => {
    const consent = JSON.stringify({
      policyVersion: CONSENT_POLICY_VERSION,
      necessary: true,
    })

    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, consent)
    } catch {
      setStorageError('Your choice could not be saved in this browser. You can continue using the site, but this choice will not be remembered.')
      return
    }

    setStorageError(null)
    setHasConsent(true)
    setPreferencesOpen(false)
  }

  const closePreferences = () => setPreferencesOpen(false)

  const contextValue = { openPreferences }

  return (
    <CookieConsentContext.Provider value={contextValue}>
      {children}
      {ready && !hasConsent && (
        <section
          className="cookie-consent-banner"
          aria-labelledby="cookie-consent-title"
          aria-describedby="cookie-consent-description"
          role="region"
          aria-label="Cookie preferences"
        >
          <div className="cookie-consent-banner__copy">
            <p className="cookie-consent-kicker">AG Markets · Privacy</p>
            <h2 id="cookie-consent-title">Your privacy preferences</h2>
            <p id="cookie-consent-description">
              We use essential technologies to operate AG Markets and, with your permission, optional technologies to improve your experience. You can manage your preferences at any time.
            </p>
            <p className="cookie-consent-note">
              No optional preference, analytics or marketing technologies are currently active on this site.
            </p>
            <nav className="cookie-consent-policy-links" aria-label="Privacy policies">
              <Link to="/cookie-policy">Cookie Policy</Link>
              <Link to="/privacy-policy">Privacy Policy</Link>
            </nav>
          </div>
          <div className="cookie-consent-banner__actions" aria-label="Consent actions">
            <button className="cookie-consent-button cookie-consent-button--primary" type="button" onClick={saveConsent}>
              Accept All
            </button>
            <button className="cookie-consent-button cookie-consent-button--secondary" type="button" onClick={saveConsent}>
              Reject Non-Essential
            </button>
            <button
              className="cookie-consent-button cookie-consent-button--tertiary"
              type="button"
              onClick={(event) => openPreferences(event.currentTarget)}
            >
              Customize Settings
            </button>
          </div>
          {storageError && <p className="cookie-consent-error" role="alert">{storageError}</p>}
        </section>
      )}

      <dialog
        ref={dialogRef}
        className="cookie-preferences"
        aria-labelledby="cookie-preferences-title"
        aria-describedby="cookie-preferences-description"
        onCancel={closePreferences}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            closePreferences()
          }
        }}
        onClose={() => {
          setPreferencesOpen(false)
          window.requestAnimationFrame(() => {
            if (openerRef.current?.isConnected) {
              openerRef.current.focus()
            } else {
              document.querySelector<HTMLElement>('#main-content')?.focus()
            }
          })
        }}
      >
        <div className="cookie-preferences__header">
          <div>
            <p className="cookie-consent-kicker">AG Markets · Privacy</p>
            <h2 id="cookie-preferences-title">Cookie Settings</h2>
          </div>
          <button
            ref={closeButtonRef}
            className="cookie-preferences__close"
            type="button"
            aria-label="Close cookie preferences without saving"
            onClick={closePreferences}
          >
            <X size={19} aria-hidden="true" />
          </button>
        </div>
        <p id="cookie-preferences-description" className="cookie-preferences__intro">
          Choose how AG Markets may use browser technologies. Closing this panel does not save a choice.
        </p>

        <section className="cookie-preferences__category" aria-labelledby="cookie-necessary-title">
          <div className="cookie-preferences__category-heading">
            <h3 id="cookie-necessary-title">Strictly Necessary</h3>
            <span>Always active</span>
          </div>
          <p>Required for essential website functionality and to remember your consent choice.</p>
        </section>

        <p className="cookie-preferences__notice">
          No optional functional, analytics or marketing technologies are currently active on this site, so there are no optional categories to enable.
        </p>

        {storageError && <p className="cookie-consent-error" role="alert">{storageError}</p>}

        <div className="cookie-preferences__actions">
          <button className="cookie-consent-button cookie-consent-button--primary" type="button" onClick={saveConsent}>
            Accept All
          </button>
          <button className="cookie-consent-button cookie-consent-button--secondary" type="button" onClick={saveConsent}>
            Reject Non-Essential
          </button>
          <button className="cookie-consent-button cookie-consent-button--save" type="button" onClick={saveConsent}>
            Save Preferences
          </button>
        </div>
        <nav className="cookie-consent-policy-links" aria-label="Privacy policies">
          <Link to="/cookie-policy">Cookie Policy</Link>
          <Link to="/privacy-policy">Privacy Policy</Link>
        </nav>
      </dialog>
    </CookieConsentContext.Provider>
  )
}
