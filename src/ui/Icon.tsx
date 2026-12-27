import type { ReactNode, SVGProps } from 'react'
import { type IconName } from './iconNames'

const paths: Record<IconName, ReactNode> = {
  home: (
    <>
      <path d="M3 11l9-7 9 7" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-6h4v6" />
    </>
  ),
  plan: (
    <>
      <rect x="3.5" y="4.5" width="13" height="16.5" rx="2" />
      <rect x="7.5" y="2.5" width="5" height="3" rx="1" />
      <path d="M6.5 9.5c.8-1 1.4 1 2.2 0s1.4 1 2.2 0 1.4 1 2.2 0" />
      <path d="M6.5 13.5c.8-1 1.4 1 2.2 0s1.4 1 2.2 0" />
      <path d="M6.5 17h3" />
      <path d="M19.5 9.5l2.5 2.5-7 7-3.2.7.7-3.2z" />
      <path d="M17.5 11.5l2.5 2.5" />
    </>
  ),
  help: (
    <>
      <path d="M12 14.5C9.5 12.8 7.5 11.2 7.5 9a2.5 2.5 0 0 1 4.5-1.5A2.5 2.5 0 0 1 16.5 9c0 2.2-2 3.8-4.5 5.5z" />
      <path d="M3 16c0 3 4 5 9 5s9-2 9-5" />
    </>
  ),
  alerts: (
    <>
      <path d="M12 3.5L2.8 19.5h18.4L12 3.5z" />
      <path d="M12 10v4.5" />
      <path d="M12 17.2v.1" />
    </>
  ),
  rights: (
    <>
      <path d="M12 4v16" />
      <path d="M7 20h10" />
      <path d="M5 7h14" />
      <path d="M5 7l-3 6a3 3 0 0 0 6 0L5 7z" />
      <path d="M19 7l-3 6a3 3 0 0 0 6 0l-3-6z" />
    </>
  ),
  settings: (
    <>
      <circle
        cx="12"
        cy="12"
        r="9"
        strokeWidth="2.4"
        strokeDasharray="3.5 3.5"
      />
      <circle cx="12" cy="12" r="6.5" />
      <circle cx="12" cy="12" r="2.4" />
    </>
  ),
  backspace: (
    <>
      <path d="M21 5H9l-6 7 6 7h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1z" />
      <path d="M13 9.5l5 5M18 9.5l-5 5" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" strokeWidth="2.4" />,
  exit: (
    <>
      <path d="M14 4H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h7" />
      <path d="M10 12h10" />
      <path d="M16 8l4 4-4 4" />
    </>
  ),
  message: (
    <>
      <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-5 4z" />
      <path d="M8 9h8" />
      <path d="M8 12h5" />
    </>
  ),
}

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName
  title?: string
}

export function Icon({ name, title, className, ...props }: IconProps) {
  return (
    <svg
      className={['ui-icon', className].filter(Boolean).join(' ')}
      viewBox="0 0 24 24"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {paths[name]}
    </svg>
  )
}
