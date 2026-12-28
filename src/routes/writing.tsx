import { createFileRoute } from '@tanstack/react-router'
import { Page } from '~/components/page'

export const Route = createFileRoute('/writing')({
  component: Writing,
})

const pieces = [
  {
    title: 'on agents that survive contact with real operations',
    href: 'https://x.com/franalgaba_/status/2084744857742901305',
    date: 'aug 2026',
    note: 'the loop matters more than looking clever in a demo.',
  },
  {
    title: 'defi yield has a pricing problem',
    href: 'https://x.com/franalgaba_/status/2048809087891333142',
    date: 'apr 2026',
    note: 'one number is doing too much work.',
  },
  {
    title: 'leaving giza',
    href: 'https://x.com/franalgaba_/status/2005604961359392825',
    date: 'dec 2025',
    note: 'three years, one goodbye.',
  },
  {
    title: 'deep q-learning applied to robotics',
    href: 'https://oa.upm.es/48885/1/TFG_FRANCISCO_ALGABA_DE_LA_VIEJA.pdf',
    date: '2017',
    note: 'my thesis. teaching robots by letting them fail a lot. still more or less the job.',
  },
]

function Writing() {
  return (
    <Page title="writing">
      <p>
        i mostly think out loud on <a href="https://x.com/franalgaba_">x</a>.
        these are the ones that needed more room.
      </p>
      <dl>
        {pieces.map(({ title, href, date, note }) => (
          <div key={href}>
            <dt>
              <a href={href}>{title}</a> <small>{date}</small>
            </dt>
            <dd>{note}</dd>
          </div>
        ))}
      </dl>
    </Page>
  )
}
