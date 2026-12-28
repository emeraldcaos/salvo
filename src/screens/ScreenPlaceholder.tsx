import { Muted } from '../ui'

type ScreenPlaceholderProps = {
  // Tab screens get their h1 from the top toolbar (short nav label), so
  // they pass no title; non-tab routes (verifier) still title themselves.
  title?: string
  description: string
}

export function ScreenPlaceholder({
  title,
  description,
}: ScreenPlaceholderProps) {
  return (
    <main className="ui-screen screen-main">
      {title ? <h1>{title}</h1> : null}
      <Muted>{description}</Muted>
    </main>
  )
}
