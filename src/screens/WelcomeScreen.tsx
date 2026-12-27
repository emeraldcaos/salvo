import { useState } from 'react'
import type { LocaleMessages } from '../i18n/types'
import type { Language } from '../i18n'
import { languages } from '../i18n'
import {
  currentInstallPlatform,
  currentlyStandalone,
  useInstallPrompt,
} from '../pwa/install'
import PinAccess from '../security/PinAccess'
import type { PinIdentity } from '../security/pinKey'
import { Button, Muted } from '../ui'
import { routes } from '../routing/routes'
import { navigate } from '../routing/usePath'
import './WelcomeScreen.css'

type WelcomeScreenProps = {
  messages: LocaleMessages
  language: Language
  onLanguageChange: (language: Language) => void
  identity: PinIdentity | null
  onIdentityChange: (identity: PinIdentity | null) => void
}

export function WelcomeScreen({
  messages,
  language,
  onLanguageChange,
  identity,
  onIdentityChange,
}: WelcomeScreenProps) {
  const [standalone] = useState(currentlyStandalone)
  const [platform] = useState(currentInstallPlatform)
  const [step, setStep] = useState<'install' | 'pin'>(() =>
    standalone ? 'pin' : 'install',
  )
  const { canPromptInstall, installed, promptInstall } = useInstallPrompt()

  const steps =
    platform === 'ios'
      ? messages.welcome.iosSteps
      : platform === 'android'
        ? messages.welcome.androidSteps
        : messages.welcome.desktopSteps

  return (
    <main className="ui-screen screen-main screen-welcome">
      <div
        className="welcome-language-options"
        role="group"
        aria-label={messages.languageSwitcher.label}
      >
        {languages.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={language === option}
            className={
              language === option
                ? 'welcome-language-option welcome-language-option--active'
                : 'welcome-language-option'
            }
            onClick={() => onLanguageChange(option)}
          >
            {option === 'en' ? 'English' : 'Español'}
          </button>
        ))}
      </div>

      {step === 'install' ? (
        <>
          <div className="welcome-heading">
            <p className="eyebrow">{messages.welcome.eyebrow}</p>
            <h1>{messages.welcome.installTitle}</h1>
            <Muted>{messages.welcome.installDescription}</Muted>
          </div>

          <ul className="welcome-reasons">
            {messages.welcome.installReasons.map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </ul>

          {installed ? (
            <section className="welcome-install-card" role="status">
              <h2>{messages.welcome.installedTitle}</h2>
              <p>{messages.welcome.installedDescription}</p>
            </section>
          ) : (
            <section className="welcome-install-card">
              <ol className="welcome-steps">
                {steps.map((installStep, index) => (
                  <li key={installStep}>
                    <span className="welcome-step-number" aria-hidden="true">
                      {index + 1}
                    </span>
                    <span>{installStep}</span>
                  </li>
                ))}
              </ol>
              {canPromptInstall && (
                <Button
                  variant="primary"
                  block
                  onClick={() => void promptInstall()}
                >
                  {messages.welcome.installButton}
                </Button>
              )}
            </section>
          )}

          <div className="welcome-continue">
            <Button variant="ghost" block onClick={() => setStep('pin')}>
              {messages.welcome.continueBrowser}
            </Button>
            <Muted>{messages.welcome.continueWarning}</Muted>
          </div>
        </>
      ) : (
        <>
          {!standalone && (
            <button
              type="button"
              className="welcome-back"
              onClick={() => setStep('install')}
            >
              {messages.welcome.backToInstall}
            </button>
          )}
          <PinAccess
            messages={messages.pin}
            identity={identity}
            onIdentityChange={(next) => {
              onIdentityChange(next)
              if (next) navigate(routes.home, true)
            }}
          />
        </>
      )}
    </main>
  )
}
