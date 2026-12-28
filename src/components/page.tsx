import { useEffect, type ReactNode } from 'react'

interface PageProps {
  title: string
  /** Browser tab title, when it shouldn't follow the heading. */
  tabTitle?: string
  children: ReactNode
}

/** A page body with its heading and browser tab title. */
export function Page({ title, tabTitle = `${title} | fran algaba`, children }: PageProps) {
  useEffect(() => {
    document.title = tabTitle
  }, [tabTitle])

  return (
    <main>
      <h1>{title}</h1>
      {children}
    </main>
  )
}
