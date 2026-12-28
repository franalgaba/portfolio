import { createFileRoute } from '@tanstack/react-router'
import { Page } from '~/components/page'

export const Route = createFileRoute('/misc')({
  component: Misc,
})

function Misc() {
  return (
    <Page title="misc">
      <h2>the long way here</h2>
      <p>
        robots first, at university. then bbva, getting models out of notebooks
        and into a bank. then adidas, recommending shoes 21,000 times a second on
        the busy days.
      </p>
      <p>
        then i co-founded giza and was cto for three years. we set out to prove
        machine learning with zero-knowledge, which was a beautiful idea and too
        early. so we built agents that move money instead. those were on time.
      </p>

      <h2>me, on stages</h2>
      <ul>
        <li>
          <a href="https://www.youtube.com/watch?v=dRszSyNMjIg">how verifiable ml will shape ai</a>,
          the zkml years in one talk
        </li>
        <li>
          <a href="https://www.youtube.com/watch?v=YqR0P6Om8m8">on-chain or off-chain?</a>,
          at ethcc
        </li>
        <li>
          <a href="https://www.youtube.com/watch?v=hZhaw8uBovg&t=159s">stark struck, episode 15</a>,
          a podcast
        </li>
        <li>
          <a href="https://www.youtube.com/watch?v=KMahQZLD6q8">a talk by “frank algaba”</a>,
          who i assume is me
        </li>
      </ul>

      <h2>other lives</h2>
      <p>
        as a teenager i played call of duty professionally. national top 3. it
        taught me to talk clearly and decide fast, usually while being shot at.
      </p>
      <p>
        now i lift. the same few movements, a bit heavier, for as long as it
        takes.
      </p>

      <h2>things i keep sending people</h2>
      <ul>
        <li>
          <a href="https://lucumr.pocoo.org/2026/2/9/a-language-for-agents/">a language for agents</a>,
          armin ronacher
        </li>
        <li>
          <a href="https://lucumr.pocoo.org/2026/3/20/some-things-just-take-time/">some things just take time</a>,
          also armin
        </li>
        <li>
          <a href="https://research.perplexity.ai/articles/rethinking-search-as-code-generation">rethinking search as code generation</a>,
          perplexity
        </li>
      </ul>

      <h2>the thing at the top</h2>
      <p>
        it's <a href="https://en.wikipedia.org/wiki/Conway%27s_Game_of_Life">conway's game of life</a>,
        starting from my name. a few rules, no plan, and it still comes up with
        something. you can draw on it.
      </p>
    </Page>
  )
}
