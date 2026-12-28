import { useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import { useRegisterSW } from "virtual:pwa-register/react";
import { resolveLanguage, translations } from "./i18n";
import type { Language } from "./i18n";
import { resolveGuardedRoute } from "./routing/path";
import { routes, showsTabBar, tabBar } from "./routing/routes";
import { navigate, usePath } from "./routing/usePath";
import { HomeScreen } from "./screens/HomeScreen";
import { LockScreen } from "./screens/LockScreen";
import { PlanScreen } from "./screens/PlanScreen";
import { ScreenPlaceholder } from "./screens/ScreenPlaceholder";
import { SettingsScreen } from "./screens/SettingsScreen";
import { WelcomeScreen } from "./screens/WelcomeScreen";
import PinKeyContext from "./security/PinKeyContext";
import { hasPinConfiguration } from "./security/pinKey";
import type { PinIdentity } from "./security/pinKey";
import { useAutoLock } from "./security/useAutoLock";
import { TabBar } from "./shell/TabBar";
import { ComponentGallery, Icon } from "./ui";
import "./App.css";
import "./screens/LockScreen.css";

function App() {
  // Auto-update: new service worker skips waiting and claims clients, then
  // the page reloads once onto the new build. Plan data lives in the
  // encrypted local store, not the SW cache, so reload loses nothing and
  // lands on Lock. No offline/update popup is shown.
  useRegisterSW({
    immediate: true,
    onRegisteredSW(_swUrl, registration) {
      if (!registration) return;
      const checkForUpdate = () => void registration.update();
      window.setInterval(checkForUpdate, 60 * 60 * 1000);
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") checkForUpdate();
      });
    },
  });
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("salvo-language");
    return saved === "en" || saved === "es"
      ? saved
      : resolveLanguage(navigator.language);
  });
  const [pinIdentity, setPinIdentity] = useState<PinIdentity | null>(null);
  const [switcherBlank, setSwitcherBlank] = useState(false);
  const requestedPath = usePath();
  const messages = translations[language];
  const unlocked = pinIdentity !== null;
  const pinConfigured = unlocked || hasPinConfiguration();

  const activeRoute = resolveGuardedRoute({
    requestedPath,
    pinConfigured,
    unlocked,
  });

  const lockSession = () => {
    setPinIdentity(null);
    navigate(routes.lock, true);
  };

  useAutoLock({
    enabled: unlocked,
    onLock: lockSession,
  });

  useEffect(() => {
    const blankAndLock = () => {
      setSwitcherBlank(true);
      setPinIdentity((current) => {
        if (current) navigate(routes.lock, true);
        return null;
      });
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") blankAndLock();
      else setSwitcherBlank(false);
    };

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", blankAndLock);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", blankAndLock);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem("salvo-language", language);
    document.documentElement.lang = language;
    document.title = messages.appName;
  }, [language, messages.appName]);

  useEffect(() => {
    if (requestedPath !== activeRoute) {
      navigate(activeRoute, true);
    }
  }, [requestedPath, activeRoute]);

  // Belt and braces with the keyed .app-body below: reset scroll before
  // paint so a new tab never renders at the previous tab's scroll offset.
  useLayoutEffect(() => {
    const screen = document.querySelector(".screen-main");
    if (screen && "scrollTo" in screen) screen.scrollTo({ top: 0 });
  }, [activeRoute]);

  const showTabs = unlocked && showsTabBar(activeRoute);
  // Section name lives in the top toolbar, using the short bottom-nav
  // label. Language lives in Settings (chosen at Welcome, rarely changed),
  // so the toolbar is just title + full-label quick exit.
  const activeTab = tabBar.find((tab) => tab.path === activeRoute);
  const headerTitle =
    showTabs && activeTab ? messages.nav[activeTab.id] : null;
  const showChrome =
    activeRoute !== routes.lock && activeRoute !== routes.welcome;

  let screen: ReactNode;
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
      );
      break;
    case routes.lock:
      screen = (
        <LockScreen
          messages={messages}
          onUnlock={(identity) => setPinIdentity(identity)}
        />
      );
      break;
    case routes.home:
      screen = <HomeScreen messages={messages} />;
      break;
    case routes.plan:
      screen = <PlanScreen messages={messages} />;
      break;
    case routes.help:
      screen = (
        <ScreenPlaceholder description={messages.screens.help.description} />
      );
      break;
    case routes.rights:
      screen = (
        <ScreenPlaceholder
          description={messages.screens.rights.description}
        />
      );
      break;
    case routes.settings:
      screen = (
        <SettingsScreen
          messages={messages}
          language={language}
          onLanguageChange={setLanguage}
          onLock={lockSession}
        />
      );
      break;
    case routes.verifier:
      screen = (
        <ScreenPlaceholder
          title={messages.screens.verifier.title}
          description={messages.screens.verifier.description}
        />
      );
      break;
    case routes.gallery:
      screen = (
        <ComponentGallery
          messages={messages.gallery}
          onBack={() => navigate(routes.settings)}
        />
      );
      break;
    default:
      screen = null;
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
            showChrome ? "app-header" : "app-header app-header--minimal"
          }
        >
          {headerTitle ? (
            <h1 className="header-title">{headerTitle}</h1>
          ) : showChrome ? (
            <span className="brand">{messages.appName}</span>
          ) : null}
          <div className="header-actions">
            <a
              className="quick-exit"
              aria-label={messages.quickExit}
              href={`${import.meta.env.BASE_URL}neutral.html`}
              onClick={(event) => {
                event.preventDefault();
                window.location.replace(
                  `${import.meta.env.BASE_URL}neutral.html`,
                );
              }}
            >
              <Icon name="exit" />
              <span className="quick-exit__label">{messages.quickExit}</span>
            </a>
          </div>
        </header>


        {/* Keyed by route: each tab gets a fresh scroll container, so no
            inherited scroll position or stale composited layer can ghost
            the previous screen over the new one on iOS. */}
        <div className="app-body" key={activeRoute}>
          {screen}
        </div>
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
    </PinKeyContext.Provider>
  );
}

export default App;
