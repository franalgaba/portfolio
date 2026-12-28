import { createFileRoute } from '@tanstack/react-router'
import { Page } from '~/components/page'

export const Route = createFileRoute('/projects')({
  component: Projects,
})

const projects = [
  {
    name: 'blood-mlx',
    href: 'https://github.com/franalgaba/blood-mlx',
    note: "an inference engine for apple silicon, in a language that's brand new. i wanted to understand how mlx works under the hood. 362 tokens a second later, i have a better idea.",
  },
  {
    name: 'the telegram bot',
    href: 'https://github.com/franalgaba/chatgpt-telegram-bot-serverless',
    note: 'december 2022. chatgpt was four days old and had no public api, so i reverse engineered it and put it inside telegram. one of the first bots to do it, and still my most starred repo.',
  },
  {
    name: 'search as code',
    href: 'https://github.com/franalgaba/search-as-code',
    note: 'the model writes a small program instead of a search query. perplexity had the idea, i wanted one anybody could open up.',
  },
  {
    name: 'grimoire',
    href: 'https://github.com/franalgaba/grimoire',
    note: 'a language where agents write down what they want to do with your money, and get held to it.',
  },
  {
    name: 'assay',
    href: 'https://useassay.com',
    note: 'markets for what can go wrong in defi. the hacks got to me personally, so we tried to give risk a price before something breaks.',
  },
  {
    name: 'arma',
    href: 'https://x.com/franalgaba_/status/2005604961359392825',
    note: "an agent that moves stablecoins to wherever the yield makes sense. built with the team at giza. it was looking after $30m of other people's money when i left, which does wonders for your testing habits.",
  },
  {
    name: 'felucca',
    href: 'https://github.com/franalgaba/felucca',
    note: 'a package manager for cairo, the language. a felucca is the little boat that goes up and down the nile, next to cairo, the city.',
  },
  {
    name: 'a neural network in cairo',
    href: 'https://github.com/franalgaba/neural-network-cairo',
    note: 'from scratch, reading handwritten digits, in a language made for proofs. nobody asked for it.',
  },
]

function Projects() {
  return (
    <Page title="projects">
      <p>
        most of these started because i didn't understand something and reading
        about it wasn't enough.
      </p>
      <dl>
        {projects.map(({ name, href, note }) => (
          <div key={name}>
            <dt>
              <a href={href}>{name}</a>
            </dt>
            <dd>{note}</dd>
          </div>
        ))}
      </dl>
      <p>
        the unfinished ones are on{' '}
        <a href="https://github.com/franalgaba?tab=repositories">github</a>.
      </p>
    </Page>
  )
}
