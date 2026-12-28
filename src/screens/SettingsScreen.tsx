import { languages } from '../i18n'
import type { Language } from '../i18n'
import type { LocaleMessages } from '../i18n/types'
import { Button, Muted } from '../ui'
import { routes } from '../routing/routes'
import { navigate } from '../routing/usePath'
import './SettingsScreen.css'

type SettingsScreenProps = {
  messages: LocaleMessages
  language: Language
  onLanguageChange: (language: Language) => void
  onLock: () => void
}

export function SettingsScreen({
  messages,
  language,
  onLanguageChange,
  onLock,
}: SettingsScreenProps) {
  return (
    <main className="ui-screen screen-main">
      <section aria-labelledby="settings-language-heading">
        <h2 id="settings-language-heading">
          {messages.languageSwitcher.label}
        </h2>
        <div
          className="settings-language-options"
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
                  ? 'settings-language-option settings-language-option--active'
                  : 'settings-language-option'
              }
              onClick={() => onLanguageChange(option)}
            >
              {option === 'en' ? 'English' : 'Español'}
            </button>
          ))}
        </div>
      </section>
      <Muted>{messages.screens.settings.description}</Muted>
      <Button variant="ghost" onClick={() => navigate(routes.gallery)}>
        {messages.gallery.open}
      </Button>
      <Button
        variant="ghost"
        onClick={() => {
          onLock()
          navigate(routes.lock, true)
        }}
      >
        {messages.pin.lockAction}
      </Button>
      <Muted>
        {messages.build.label} {__BUILD_STAMP__}
      </Muted>
    </main>
  )
}
