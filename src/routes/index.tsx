import { createFileRoute, Link } from '@tanstack/react-router'
import { Page } from '~/components/page'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <Page title="hi, i'm fran" tabTitle="fran algaba">
      <img
        src="/headshot.png"
        alt="fran in a pine forest, smiling"
        width={140}
        height={140}
        className="mb-5 h-[140px] w-[140px] object-cover sm:float-right sm:mb-4 sm:ml-10"
      />
      <p>
        i make agents that work while nobody is watching. then i read the traces
        to find out what they actually did.
      </p>
      <p>
        by day that happens at <a href="https://www.happyrobot.ai">happyrobot</a>,
        where they have to survive contact with real operations. a demo only has
        to survive the demo.
      </p>
      <p>
        the rest of the time there's a mac studio running claude, codex and neon
        around the clock, and me bossing them around from my phone. one of us
        sleeps.
      </p>

      <h2>around here</h2>
      <ul>
        <li>
          a <Link to="/manifesto">manifesto</Link>, short enough to read standing
          up
        </li>
        <li>
          <Link to="/projects">projects</Link>, mostly excuses to understand
          something
        </li>
        <li>
          <Link to="/writing">writing</Link>, for when a post isn't enough
        </li>
        <li>
          <Link to="/misc">misc</Link>: robots, call of duty, me on stages
        </li>
      </ul>

      <h2>lately</h2>
      <ul>
        <li>
          rewrote an <a href="https://github.com/franalgaba/blood-mlx">inference engine</a>{' '}
          over christmas. some people do puzzles
        </li>
        <li>
          thinking about how you verify work you didn't do. writing the code
          stopped being the hard part
        </li>
      </ul>

      <h2>say hi</h2>
      <p>
        i'm on <a href="https://x.com/franalgaba_">x</a>,{' '}
        <a href="https://github.com/franalgaba">github</a>,{' '}
        <a href="https://www.linkedin.com/in/falgaba/">linkedin</a> and{' '}
        <a href="mailto:f.algaba.work@gmail.com">email</a>. if you're in madrid,
        skip the meeting. let's get a coffee and walk.
      </p>
    </Page>
  )
}
