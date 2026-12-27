import type { LocaleMessages } from '../i18n/types'
import { corePlanItemIds, usePlanState } from '../plan/usePlanState'
import { routes } from '../routing/routes'
import { navigate } from '../routing/usePath'
import { Badge, Button, Icon, Muted, ProgressBar } from '../ui'
import './HomePlan.css'

type HomeScreenProps = {
  messages: LocaleMessages
}

function fill(template: string, values: Record<string, string | number>) {
  return Object.entries(values).reduce(
    (text, [key, value]) => text.replace(`{${key}}`, String(value)),
    template,
  )
}

export function HomeScreen({ messages }: HomeScreenProps) {
  const plan = usePlanState()
  const home = messages.home
  const contactsReady = plan.completed.contacts
  const nextItem = corePlanItemIds.find((id) => !plan.completed[id])
  const progressLabel = fill(home.planProgress, {
    done: plan.coreDone,
    total: plan.coreTotal,
  })

  return (
    <main className="ui-screen screen-main home-plan-screen">
      <header className="screen-heading">
        <h1>{messages.screens.home.title}</h1>
        <Muted>{home.subtitle}</Muted>
      </header>

      {plan.status === 'loading' ? (
        <p className="plan-state" role="status">
          {messages.planState.loading}
        </p>
      ) : null}

      {plan.status === 'error' ? (
        <section className="plan-state plan-state--error" role="alert">
          <p>{messages.planState.loadError}</p>
          <Button variant="ghost" onClick={plan.retry}>
            {messages.planState.retry}
          </Button>
        </section>
      ) : null}

      <section className="hero-card" aria-labelledby="emergency-title">
        <div className="hero-card__heading">
          <span className="hero-card__icon" aria-hidden="true">
            <Icon name="message" />
          </span>
          <div>
            <h2 id="emergency-title">{home.emergencyTitle}</h2>
            <Muted>{home.emergencyDescription}</Muted>
          </div>
        </div>

        <div className="message-preview">
          <p className="message-preview__label">{home.messagePreviewLabel}</p>
          <p>{contactsReady ? home.messageTemplate : home.messageEmpty}</p>
        </div>

        {contactsReady ? (
          <a
            className="ui-button ui-button--primary ui-button--block"
            href={`sms:?&body=${encodeURIComponent(home.messageTemplate)}`}
          >
            {home.openMessageApp}
          </a>
        ) : (
          <Button
            block
            disabled={plan.status !== 'ready'}
            onClick={() => navigate(routes.plan)}
          >
            {home.addContacts}
          </Button>
        )}
      </section>

      <section className="surface-card" aria-labelledby="home-plan-title">
        <div className="surface-card__heading">
          <h2 id="home-plan-title">{home.planTitle}</h2>
          <Badge tone={plan.coreDone === plan.coreTotal ? 'ok' : 'warn'}>
            {progressLabel}
          </Badge>
        </div>
        <ProgressBar
          value={plan.coreDone}
          max={plan.coreTotal}
          label={progressLabel}
        />
        <Muted>
          {nextItem
            ? fill(home.planNext, {
                item: messages.plan.items[nextItem].title,
              })
            : home.planComplete}
        </Muted>
        <Button variant="ghost" block onClick={() => navigate(routes.plan)}>
          {home.viewPlan}
        </Button>
      </section>

      <div className="shortcut-grid">
        <button
          type="button"
          className="shortcut-card"
          onClick={() => navigate(routes.rights)}
        >
          <Icon name="rights" />
          <span className="shortcut-card__title">{home.rightsTitle}</span>
          <span className="shortcut-card__meta">{home.rightsDescription}</span>
        </button>
        <button
          type="button"
          className="shortcut-card"
          onClick={() => navigate(routes.help)}
        >
          <Icon name="help" />
          <span className="shortcut-card__title">{home.helpTitle}</span>
          <span className="shortcut-card__meta">{home.helpDescription}</span>
        </button>
      </div>
    </main>
  )
}
