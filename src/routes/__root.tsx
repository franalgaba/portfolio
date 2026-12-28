import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { Life } from '~/components/life'
import { Page } from '~/components/page'

export const Route = createRootRoute({
  component: RootComponent,
  notFoundComponent: NotFound,
})

const pages = [
  { to: '/', label: 'home' },
  { to: '/manifesto', label: 'manifesto' },
  { to: '/projects', label: 'projects' },
  { to: '/writing', label: 'writing' },
  { to: '/misc', label: 'misc' },
] as const

function RootComponent() {
  return (
    <div className="mx-auto max-w-[43rem] px-5 pb-24 pt-8 sm:pt-12">
      <Life />
      <nav className="mb-10 mt-5 flex flex-wrap gap-x-4 gap-y-1">
        {pages.map(({ to, label }) => (
          <Link key={to} to={to}>
            {label}
          </Link>
        ))}
      </nav>
      <Outlet />
    </div>
  )
}

function NotFound() {
  return (
    <Page title="nothing alive here">
      <p>
        this cell is empty. <Link to="/">go home</Link>.
      </p>
    </Page>
  )
}
