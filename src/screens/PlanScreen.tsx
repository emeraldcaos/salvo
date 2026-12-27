import type { LocaleMessages } from '../i18n/types'
import {
  corePlanItemIds,
  keepPlanItemIds,
  usePlanState,
  type PlanItemId,
} from '../plan/usePlanState'
import { Badge, Button, Icon, Muted, ProgressBar } from '../ui'
import './HomePlan.css'

type PlanScreenProps = {
  messages: LocaleMessages
}

function fill(template: string, values: Record<string, string | number>) {
  return Object.entries(values).reduce(
    (text, [key, value]) => text.replace(`{${key}}`, String(value)),
    template,
  )
}

export function PlanScreen({ messages }: PlanScreenProps) {
  const plan = usePlanState()
  const copy = messages.plan
  const progressLabel = fill(copy.progress, {
    done: plan.coreDone,
    total: plan.coreTotal,
  })

  const renderRow = (id: PlanItemId) => {
    const item = copy.items[id]
    const done = plan.completed[id]
    const status = done ? copy.done : copy.todo
    const action = done ? copy.markTodo : copy.markDone
    return (
      <button
        key={id}
        type="button"
        className={['plan-row', done ? 'plan-row--done' : '']
          .filter(Boolean)
          .join(' ')}
        aria-pressed={done}
        aria-label={`${item.title}: ${status}. ${action}`}
        disabled={plan.status !== 'ready'}
        onClick={() => plan.toggle(id)}
      >
        <span className="plan-row__check" aria-hidden="true">
          {done ? <Icon name="check" /> : null}
        </span>
        <span className="plan-row__copy">
          <span className="plan-row__title">{item.title}</span>
          <span className="plan-row__meta">{item.description}</span>
        </span>
        <Badge tone={done ? 'ok' : 'warn'}>{status}</Badge>
      </button>
    )
  }

  return (
    <main className="ui-screen screen-main home-plan-screen">
      <header className="screen-heading">
        <h1>{messages.screens.plan.title}</h1>
        <Muted>{copy.subtitle}</Muted>
      </header>

      <section className="surface-card" aria-label={progressLabel}>
        <div className="surface-card__heading">
          <h2>{progressLabel}</h2>
        </div>
        <ProgressBar
          value={plan.coreDone}
          max={plan.coreTotal}
          label={progressLabel}
        />
        <Muted>{copy.hint}</Muted>
      </section>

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

      {plan.saveError ? (
        <p className="plan-state plan-state--error" role="alert">
          {messages.planState.saveError}
        </p>
      ) : null}

      <section className="plan-section" aria-labelledby="plan-family-title">
        <h2 id="plan-family-title">{copy.familySection}</h2>
        <div className="plan-list">{corePlanItemIds.map(renderRow)}</div>
      </section>

      <section className="plan-section" aria-labelledby="plan-keep-title">
        <h2 id="plan-keep-title">{copy.keepSection}</h2>
        <div className="plan-list">{keepPlanItemIds.map(renderRow)}</div>
      </section>

      <p className="privacy-note">{copy.privacyNote}</p>
    </main>
  )
}
