import { useEffect, useState, type ReactNode } from 'react'
import { useRegisterSW } from 'virtual:pwa-register/react'
import { languages, resolveLanguage, translations } from './i18n'
import type { Language } from './i18n'
import { resolveGuardedRoute } from './routing/path'
import { routes, showsTabBar } from './routing/routes'
import { navigate, usePath } from './routing/usePath'
import { HomeScreen } from './screens/HomeScreen'
import { LockScreen } from './screens/LockScreen'
import { PlanScreen } from './screens/PlanScreen'
import { ScreenPlaceholder } from './screens/ScreenPlaceholder'
import { SettingsScreen } from './screens/SettingsScreen'
import { WelcomeScreen } from './screens/WelcomeScreen'
import PinKeyContext from './security/PinKeyContext'
import { hasPinConfiguration } from './security/pinKey'
import type { PinIdentity } from './security/pinKey'
import { useAutoLock } from './security/useAutoLock'
import { TabBar } from './shell/TabBar'
import { ComponentGallery, Icon } from './ui'
import './App.css'
import './screens/LockScreen.css'

function App() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({ immediate: true })
  const [language, setLanguage] = useState<Language>(() =>
    resolveLanguage(navigator.language),
  )
  const [pinIdentity, setPinIdentity] = useState<PinIdentity | null>(null)
  const [switcherBlank, setSwitcherBlank] = useState(false)
  const requestedPath = usePath()
  const messages = translations[language]
  const unlocked = pinIdentity !== null
  const pinConfigured = unlocked || hasPinConfiguration()

  const activeRoute = resolveGuardedRoute({
    requestedPath,
    pinConfigured,
    unlocked,
  })

  const lockSession = () => {
    setPinIdentity(null)
    navigate(routes.lock, true)
  }

  useAutoLock({
    enabled: unlocked,
    onLock: lockSession,
  })

  useEffect(() => {
    const blankAndLock = () => {
      setSwitcherBlank(true)
      setPinIdentity((current) => {
        if (current) navigate(routes.lock, true)
        return null
      })
    }
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') blankAndLock()
      else setSwitcherBlank(false)
    }

    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('pagehide', blankAndLock)
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pagehide', blankAndLock)
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
    document.title = messages.appName
  }, [language, messages.appName])

  useEffect(() => {
    if (requestedPath !== activeRoute) {
      navigate(activeRoute, true)
    }
  }, [requestedPath, activeRoute])

  useEffect(() => {
    const screen = document.querySelector('.screen-main')
    if (screen && 'scrollTo' in screen) screen.scrollTo({ top: 0 })
  }, [activeRoute])

  const showTabs = unlocked && showsTabBar(activeRoute)
  const showChrome =
    activeRoute !== routes.lock && activeRoute !== routes.welcome

  let screen: ReactNode
  switch (activeRoute) {
    case routes.welcome:
      screen = (
        <WelcomeScreen
          messages={messages}
          language={language}
          onLanguageChange={setLanguage}
          identity={pinIdentity}
          onIdentityChange={setPinIdentity}
        />
      )
      break
    case routes.lock:
      screen = (
        <LockScreen
          messages={messages}
          onUnlock={(identity) => setPinIdentity(identity)}
        />
      )
      break
    case routes.home:
      screen = <HomeScreen messages={messages} />
      break
    case routes.plan:
      screen = <PlanScreen messages={messages} />
      break
    case routes.help:
      screen = (
        <ScreenPlaceholder
          title={messages.screens.help.title}
          description={messages.screens.help.description}
        />
      )
      break
    case routes.rights:
      screen = (
        <ScreenPlaceholder
          title={messages.screens.rights.title}
          description={messages.screens.rights.description}
        />
      )
      break
    case routes.settings:
      screen = <SettingsScreen messages={messages} onLock={lockSession} />
      break
    case routes.verifier:
      screen = (
        <ScreenPlaceholder
          title={messages.screens.verifier.title}
          description={messages.screens.verifier.description}
        />
      )
      break
    case routes.gallery:
      screen = (
        <ComponentGallery
          messages={messages.gallery}
          onBack={() => navigate(routes.settings)}
        />
      )
      break
    default:
      screen = null
  }

  return (
    <PinKeyContext.Provider
      value={
        pinIdentity
          ? {
              key: pinIdentity.key,
              profileId: pinIdentity.profileId,
              role: pinIdentity.role,
            }
          : null
      }
    >
      {switcherBlank ? (
        <div className="switcher-blank" aria-hidden="true" />
      ) : null}
      <div className="app-shell">
        <header
          className={
            showChrome ? 'app-header' : 'app-header app-header--minimal'
          }
        >
          {showChrome ? (
            <span className="brand">{messages.appName}</span>
          ) : null}
          <div className="header-actions">
            {showChrome ? (
              <div
                className="language-toggle"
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
                        ? 'language-toggle__option language-toggle__option--active'
                        : 'language-toggle__option'
                    }
                    onClick={() => setLanguage(option)}
                  >
                    {option === 'en' ? 'EN' : 'ES'}
                  </button>
                ))}
              </div>
            ) : null}
            <a
              className="quick-exit"
              href={`${import.meta.env.BASE_URL}neutral.html`}
              onClick={(event) => {
                event.preventDefault()
                window.location.replace(
                  `${import.meta.env.BASE_URL}neutral.html`,
                )
              }}
            >
              <Icon name="exit" />
              {messages.quickExit}
            </a>
          </div>
        </header>

        {needRefresh && (
          <aside className="pwa-notice" role="status">
            <p>{messages.pwa.updateAvailable}</p>
            <div className="pwa-actions">
              <button
                className="update-button"
                type="button"
                onClick={() => void updateServiceWorker(true)}
              >
                {messages.pwa.updateNow}
              </button>
              <button
                className="dismiss-button"
                type="button"
                onClick={() => setNeedRefresh(false)}
              >
                {messages.pwa.dismissUpdate}
              </button>
            </div>
          </aside>
        )}

        <div className="app-body">
          {screen}
          {showTabs ? (
            <TabBar
              activePath={activeRoute}
              navLabel={messages.nav.label}
              labels={{
                home: messages.nav.home,
                plan: messages.nav.plan,
                help: messages.nav.help,
                rights: messages.nav.rights,
                settings: messages.nav.settings,
              }}
            />
          ) : null}
        </div>
      </div>
    </PinKeyContext.Provider>
  )
}

export default App
