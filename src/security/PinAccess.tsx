import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import type { LocaleMessages } from '../i18n/types'
import {
  configureDecoyPin,
  createPinKey,
  getPinLockoutRemainingMs,
  hasPinConfiguration,
  PIN_LENGTH,
  unlockPinKey,
} from './pinKey'
import { EncryptedToolkitStore } from './encryptedToolkitStore'
import type { PinIdentity } from './pinKey'
import { Keypad, PinDots } from '../ui'
import './PinAccess.css'

interface PinAccessProps {
  messages: LocaleMessages['pin']
  identity: PinIdentity | null
  onIdentityChange: (identity: PinIdentity | null) => void
}

type SetupPhase = 'create' | 'confirm'

function PinAccess({ messages, identity, onIdentityChange }: PinAccessProps) {
  const [configured, setConfigured] = useState(hasPinConfiguration)
  const [phase, setPhase] = useState<SetupPhase>('create')
  const [firstPin, setFirstPin] = useState('')
  const [pin, setPin] = useState('')
  const [feedback, setFeedback] = useState('')
  const [isWorking, setIsWorking] = useState(false)
  const [lockedUntil, setLockedUntil] = useState(
    () => Date.now() + getPinLockoutRemainingMs(),
  )
  const [clockNow, setClockNow] = useState(Date.now)
  const [showDecoyForm, setShowDecoyForm] = useState(false)
  const [decoyPin, setDecoyPin] = useState('')
  const [confirmDecoyPin, setConfirmDecoyPin] = useState('')
  const [decoyFeedback, setDecoyFeedback] = useState('')
  const [decoySucceeded, setDecoySucceeded] = useState(false)
  const [isConfiguringDecoy, setIsConfiguringDecoy] = useState(false)
  const remainingSeconds = Math.ceil(Math.max(0, lockedUntil - clockNow) / 1000)
  const keypadDisabled = isWorking || remainingSeconds > 0
  const canSubmit = pin.length === PIN_LENGTH && !keypadDisabled

  useEffect(() => {
    if (remainingSeconds === 0) return
    const timer = window.setInterval(() => {
      const now = Date.now()
      setClockNow(now)
      if (now >= lockedUntil) setLockedUntil(0)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [lockedUntil, remainingSeconds])

  function resetSetup() {
    setPhase('create')
    setFirstPin('')
    setPin('')
  }

  async function finishWithPin(candidate: string) {
    setIsWorking(true)
    setFeedback('')
    try {
      const result = configured
        ? await unlockPinKey(candidate)
        : await createPinKey(candidate)

      if (result.ok) {
        setConfigured(true)
        resetSetup()
        const store = await EncryptedToolkitStore.open(result.key, {
          profileId: result.profileId,
          role: result.role,
        })
        store.close()
        onIdentityChange(result)
        setFeedback('')
        return
      }

      resetSetup()
      if (result.reason === 'already-configured') setConfigured(true)
      if (result.reason === 'not-configured') setConfigured(false)
      if ((result.retryAfterMs ?? 0) > 0) {
        const until = Date.now() + result.retryAfterMs!
        setLockedUntil(until)
        setClockNow(Date.now())
        setFeedback('')
        return
      }

      const errorCopy: Record<string, string> = {
        'invalid-pin': messages.invalidPin,
        'incorrect-pin': messages.incorrectPin,
        locked: messages.lockout.replace('{seconds}', '0'),
        'already-configured': messages.alreadyConfigured,
        'not-configured': messages.notConfigured,
        'corrupt-record': messages.corruptRecord,
        unavailable: messages.unavailable,
      }
      setFeedback(errorCopy[result.reason])
    } catch {
      resetSetup()
      setFeedback(messages.unavailable)
    } finally {
      setIsWorking(false)
    }
  }

  function handleSubmit() {
    if (!canSubmit) return
    if (!configured && phase === 'create') {
      setFirstPin(pin)
      setPin('')
      setPhase('confirm')
      setFeedback('')
      return
    }
    if (!configured && phase === 'confirm' && pin !== firstPin) {
      resetSetup()
      setFeedback(messages.pinMismatch)
      return
    }
    void finishWithPin(pin)
  }

  function handleDigit(digit: string) {
    if (keypadDisabled) return
    setFeedback('')
    setPin((current) =>
      current.length >= PIN_LENGTH ? current : `${current}${digit}`,
    )
  }

  function handleDelete() {
    if (keypadDisabled) return
    setFeedback('')
    setPin((current) => current.slice(0, -1))
  }

  async function handleDecoySubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!identity || isConfiguringDecoy) return
    if (decoyPin !== confirmDecoyPin) {
      setDecoySucceeded(false)
      setDecoyFeedback(messages.pinMismatch)
      return
    }

    setIsConfiguringDecoy(true)
    setDecoyFeedback('')
    try {
      const result = await configureDecoyPin(decoyPin, identity)
      if (result.ok) {
        setDecoySucceeded(true)
        setDecoyFeedback(messages.decoyPinConfigured)
        setDecoyPin('')
        setConfirmDecoyPin('')
        setShowDecoyForm(false)
      } else {
        const errorCopy: Record<string, string> = {
          'pin-already-used': messages.pinAlreadyUsed,
          'not-active-profile': messages.unavailable,
          'not-configured': messages.notConfigured,
          'invalid-pin': messages.invalidPin,
          unavailable: messages.unavailable,
        }
        setDecoySucceeded(false)
        setDecoyFeedback(errorCopy[result.reason])
      }
    } catch {
      setDecoySucceeded(false)
      setDecoyFeedback(messages.unavailable)
    } finally {
      setIsConfiguringDecoy(false)
    }
  }

  if (identity) {
    return (
      <section className="pin-access" aria-labelledby="pin-access-title">
        <h2 id="pin-access-title">{messages.activeTitle}</h2>
        <div className="pin-status">
          <p role="status">{messages.unlocked}</p>
          <button
            className="pin-action"
            type="button"
            onClick={() => onIdentityChange(null)}
          >
            {messages.lockAction}
          </button>
        </div>
        <div className="decoy-setup">
          <button
            className="pin-secondary-action"
            type="button"
            aria-expanded={showDecoyForm}
            onClick={() => {
              setShowDecoyForm((visible) => !visible)
              setDecoyFeedback('')
            }}
          >
            {messages.setupDecoyAction}
          </button>
          {showDecoyForm && (
            <form className="decoy-form" onSubmit={handleDecoySubmit}>
              <h3>{messages.decoyPinTitle}</h3>
              <p>{messages.decoyPinHint}</p>
              <label htmlFor="decoy-pin">{messages.decoyPinLabel}</label>
              <input
                id="decoy-pin"
                type="password"
                inputMode="numeric"
                autoComplete="new-password"
                pattern={`[0-9]{${PIN_LENGTH}}`}
                minLength={PIN_LENGTH}
                maxLength={PIN_LENGTH}
                required
                value={decoyPin}
                onChange={(event) => setDecoyPin(event.target.value)}
              />
              <label htmlFor="confirm-decoy-pin">
                {messages.confirmDecoyPinLabel}
              </label>
              <input
                id="confirm-decoy-pin"
                type="password"
                inputMode="numeric"
                autoComplete="new-password"
                pattern={`[0-9]{${PIN_LENGTH}}`}
                minLength={PIN_LENGTH}
                maxLength={PIN_LENGTH}
                required
                value={confirmDecoyPin}
                onChange={(event) => setConfirmDecoyPin(event.target.value)}
              />
              <button
                className="pin-action"
                type="submit"
                disabled={isConfiguringDecoy}
              >
                {messages.setupDecoyAction}
              </button>
            </form>
          )}
          {decoyFeedback && (
            <p
              className="pin-feedback"
              role={decoySucceeded ? 'status' : 'alert'}
            >
              {decoyFeedback}
            </p>
          )}
        </div>
      </section>
    )
  }

  const title = configured
    ? messages.unlockTitle
    : phase === 'confirm'
      ? messages.confirmTitle
      : messages.setupTitle
  const hint = configured
    ? messages.inputHint
    : phase === 'confirm'
      ? messages.confirmHint
      : messages.createHint

  return (
    <section
      className="pin-access pin-access--keypad"
      aria-labelledby="pin-access-title"
    >
      <div className="pin-access__heading">
        <h2 id="pin-access-title">{title}</h2>
        <p className="pin-access__hint">{hint}</p>
        {!configured && phase === 'create' && (
          <p className="pin-access__warning">{messages.recoveryWarning}</p>
        )}
      </div>

      <PinDots
        filled={pin.length}
        total={PIN_LENGTH}
        label={messages.pinDotsLabel.replace('{count}', String(pin.length))}
      />

      <Keypad
        deleteLabel={messages.deleteLabel}
        disabled={keypadDisabled}
        onDigit={handleDigit}
        onDelete={handleDelete}
        canSubmit={canSubmit}
        submitLabel={configured ? messages.unlockAction : messages.createAction}
        onSubmit={handleSubmit}
      />

      {remainingSeconds > 0 && (
        <p className="pin-feedback pin-feedback--center" role="status">
          {messages.lockout.replace('{seconds}', String(remainingSeconds))}
        </p>
      )}
      {feedback && remainingSeconds === 0 && (
        <p className="pin-feedback pin-feedback--center" role="alert">
          {feedback}
        </p>
      )}

      {!configured && (
        <details className="pin-access__details">
          <summary>{messages.detailsLabel}</summary>
          <p>{messages.detailsNote}</p>
        </details>
      )}
    </section>
  )
}

export default PinAccess
