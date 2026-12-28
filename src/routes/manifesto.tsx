import { createFileRoute } from '@tanstack/react-router'
import { Page } from '~/components/page'

export const Route = createFileRoute('/manifesto')({
  component: Manifesto,
})

function Manifesto() {
  return (
    <Page title="manifesto">
      <p>make things that keep running after you close the laptop.</p>
      <p>write the evals first. then you're allowed to write the agent.</p>
      <p>read the traces. the interesting part is always in there.</p>
      <p>recursion over loops.</p>
      <p>
        “earn 6%” is not a complete sentence. ask the rest of it: for taking what
        risk?
      </p>
      <p>
        a score is an opinion. a dashboard is an opinion. a price with money
        behind it is something else.
      </p>
      <p>
        outsource the thinking if you want. the understanding you have to do
        yourself.
      </p>
      <p>everyone is building a harness, for now.</p>
      <p>skeptical by default, optimistic by choice.</p>
      <p>some things just take time. yes, still.</p>
      <p>
        add a little weight. keep the form honest. come back on the boring days.
      </p>
    </Page>
  )
}
