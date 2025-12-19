import { createFileRoute } from "@tanstack/react-router";
import { Section } from "~/components/section";
import { WorkExperience } from "~/components/work-experience";
import { ContactLink } from "~/components/contact-link";

export const Route = createFileRoute("/")({
  component: Home,
});

const workExperiences = [
  {
    title: "Giza (CTO & co-founder), from ZKML to financial AI agents",
    description:
      "I led engineering, hiring, shaping, and scaling a hands-on team. We began with a <strong>ZKML platform</strong> to make model outputs provable. The market was early. Protocols weren't ready to embed models in contracts, so we pivoted to <strong>financial AI agents</strong> that automate the manual work and improve UX. That's how <strong>ARMA</strong> was born: an <strong>autonomous yield-optimization agent</strong> for treasuries. It continuously scans venues, prices risk, and reallocates to improve realized yield, within explicit guardrails for liquidity, slippage, fees, and protocol risk. Decisions are transparent, actions are auditable, and the system is built to <strong>self-recover</strong>.",
    achievements: [
      'Raised $5M from CoinFund, Coinbase Ventures, and others (<a href="https://fortune.com/crypto/2023/07/11/giza-raises-3-million-pre-seed-ai-crypto-zero-knowledge-proofs-zkml/" target="_blank" rel="noopener noreferrer" class="underline hover:no-underline">Fortune</a>, <a href="https://x.com/gizatechxyz/status/1923024732342948026" target="_blank" rel="noopener noreferrer" class="underline hover:no-underline">Twitter</a>).',
      "Scaled the engineering team to 13 and set the delivery/quality bar.",
      "Shipped Orion and the ZKML platform (foundation for trust).",
      "ARMA: managing $30M+ in assets with 5k+ daily active users.",
    ],
  },
  {
    title: "Adidas, Head of ML, production-grade recommender infrastructure",
    description:
      "I built the <strong>production backbone</strong> for recommendations: <strong>feature store</strong>, <strong>real-time pipelines</strong>, and <strong>serving</strong>, so discovery feels personal at global scale. Fewer clicks to what you actually want, with <strong>reliability that holds up on peak days</strong>.",
    achievements: [
      "Time-to-market for AI products cut by ~60%; training/preproc ~80% faster.",
      "Stable real-time inference at 21k+ TPS during peaks, millions of requests/day.",
    ],
  },
  {
    title: "BBVA, Head of ML, infrastructure for financial recommendations",
    description:
      "From scattered notebooks to a real path to prod: I co-designed the platform that powers balance prediction and personalized advice, then wrote the <strong>developer tooling</strong> so teams could ship without bespoke pipelines.",
    achievements: [
      "Launched BBVA's first hybrid-cloud ML workloads into production.",
      "Delivered dev tools that made model deploys repeatable across teams.",
    ],
  },
];

const techAchievements = [
  "Shipped the $GIZA token via LayerZero OFT; peaked around $500M FDV.",
  "Built/operated staking contracts securing $5M+ in value.",
];

interface Publication {
  title: string;
  authors: string;
  venue: string;
  year: number;
  link: string;
  description: string;
}

const publications: Publication[] = [
  {
    title: "Deep Q-Learning Applied to Robotics",
    authors: "Francisco Algaba de la Vieja",
    venue: "Bachelor's Thesis, Universidad Politécnica de Madrid",
    year: 2017,
    link: "https://oa.upm.es/48885/1/TFG_FRANCISCO_ALGABA_DE_LA_VIEJA.pdf",
    description:
      "Research on applying Deep Reinforcement Learning techniques, specifically Deep Q-Networks (DQN), to robotic control problems. Explored how neural networks can learn optimal policies directly from high-dimensional sensory inputs for autonomous robot navigation and decision-making.",
  },
];

interface MediaItem {
  type: "Talk" | "Podcast" | "Writeup" | "Video";
  title: string;
  link: string;
  venue?: string;
  date?: string; // ISO date string for sorting
}

const mediaItemsRaw: MediaItem[] = [
  {
    type: "Video",
    title:
      "Orion: Vision, Benchmarks, and Future, by Francisco Algaba of Giza Tech",
    link: "https://www.youtube.com/watch?v=g6J8V27FV8Y&t=71s",
    date: "2024-01-01",
  },
  {
    type: "Video",
    title:
      "Agents Unleashed at ETHCC - On-chain or Off-chain? How Autonomous AI Agents are built today!",
    link: "https://www.youtube.com/watch?v=YqR0P6Om8m8",
    date: "2024-07-01",
  },
  {
    type: "Video",
    title:
      "Agents Unleashed - Technologies for AI Agent Use Cases at the Nexus of On- and Off-chain",
    link: "https://www.youtube.com/watch?v=zS3lMP8zDSY",
    date: "2024-06-01",
  },
  {
    type: "Video",
    title: "How Verifiable ML will shape the future of AI | Fran Algaba",
    link: "https://www.youtube.com/watch?v=dRszSyNMjIg",
    date: "2024-05-01",
  },
  {
    type: "Video",
    title: "StarkCity Denver - Growing ZKML with Orion by Fran Algaba",
    link: "https://www.youtube.com/watch?v=dNtZbrm3LjU",
    date: "2024-04-01",
  },
  {
    type: "Video",
    title: "Acting onchain with AI agents - Fran Algaba",
    link: "https://www.youtube.com/watch?v=o-HM1gOWcso",
    date: "2024-03-01",
  },
  {
    type: "Podcast",
    title:
      "STARK Struck Podcast | Episode 15 | Henri Lieutaud with Fran Algaba from Giza",
    link: "https://www.youtube.com/watch?v=hZhaw8uBovg&t=159s",
    date: "2024-02-01",
  },
  {
    type: "Writeup",
    title: "The ZKML Workflow",
    link: "https://www.franalgaba.me/the-zkml-workflow/",
    date: "2023-12-28",
  },
  {
    type: "Writeup",
    title: "Introduction to Zero-Knowledge Machine Learning for Blockchains",
    link: "https://www.franalgaba.me/introduction-to-zero-knowledge-machine-learning-for-blockchains/",
    date: "2023-12-19",
  },
  {
    type: "Video",
    title:
      "Giza and the future of Zk-AI | Fran Algaba | STARKSanFrancisco Meetup 2023",
    link: "https://www.youtube.com/watch?v=OC3qUBqw6_Q",
    date: "2023-12-01",
  },
  {
    type: "Video",
    title: "Giza : Enabling ML in the blockchain using Cairo - Fran Algaba",
    link: "https://www.youtube.com/watch?v=t1Z5Anx_t6c",
    date: "2023-11-01",
  },
  {
    type: "Video",
    title: "Frank Algaba, Giza",
    link: "https://www.youtube.com/watch?v=KMahQZLD6q8",
    date: "2023-10-01",
  },
  {
    type: "Podcast",
    title: "How AI Will Change Web 3 Forever - Cem & Fran, Giza, Ep. 242",
    link: "https://www.youtube.com/watch?v=5_juhefoN2Y",
    date: "2023-09-01",
  },
];

const mediaItems = mediaItemsRaw.sort((a, b) => {
  // Sort by date descending (newest first)
  if (!a.date && !b.date) return 0;
  if (!a.date) return 1;
  if (!b.date) return -1;
  return new Date(b.date).getTime() - new Date(a.date).getTime();
});

const contactLinks = [
  {
    href: "mailto:f.algaba.work@gmail.com",
    label: "Email: f.algaba.work@gmail.com",
  },
  { href: "https://github.com/franalgaba", label: "GitHub: franalgaba" },
  { href: "https://twitter.com/franalgaba_", label: "X/Twitter: @franalgaba_" },
  {
    href: "https://www.linkedin.com/in/falgaba/?originalSubdomain=es",
    label: "LinkedIn: falgaba",
  },
] as const;

/**
 * Home page component displaying portfolio content.
 */
export default function Home() {
  return (
    <main className="min-h-screen bg-background px-6 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-2xl">
        <header className="mb-16 pb-8">
          <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <img
              src="/headshot.png"
              alt="Fran Algaba"
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover object-center border-2 border-gray-200 flex-shrink-0 scale-110"
            />
            <div className="flex-1">
              <h1 className="mb-3 text-4xl font-bold text-foreground">
                Fran Algaba
              </h1>
              <p className="text-lg leading-relaxed text-foreground/90 text-justify">
                I build autonomous systems; they sleep less than I do.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {contactLinks.map((link, index) => (
              <ContactLink key={index} {...link} />
            ))}
          </div>
        </header>

        <Section>
          <h2 className="mb-4 text-2xl font-bold text-foreground">About</h2>
          <p className="leading-relaxed text-foreground text-justify">
            I started in ML for robotics, moved through finance and ecommerce,
            and ended up in DeFi because of the decentralization ethos. I care
            about clear thinking, honest work, and systems that keep running
            while I'm asleep. I'm skeptical by default, optimistic by choice,
            and I'd rather fix the thing than perform around it.
          </p>
        </Section>

        <Section>
          <h2 className="mb-4 text-2xl font-bold text-foreground">
            What I care about
          </h2>
          <p className="leading-relaxed text-foreground text-justify">
            I care about building software that helps real people choose well
            and worry less. That means autonomy with guardrails, transparency
            over black boxes, and boring reliability over flashy demos. I prune
            complexity until the essentials breathe, then harden in production,
            not in slides. The bar is trust: the system should behave the same
            on a good day and a bad one. My habits are simple: write, ship,
            measure, refine. And my rule is simpler: I'll take responsibility;
            the team takes the credit.
          </p>
        </Section>

        <Section>
          <h2 className="mb-6 text-2xl font-bold text-foreground">
            Work, briefly
          </h2>
          {workExperiences.map((experience, index) => (
            <WorkExperience key={index} {...experience} />
          ))}
        </Section>

        <Section>
          <h2 className="mb-4 text-2xl font-bold text-foreground">
            How I work
          </h2>
          <p className="leading-relaxed text-foreground text-justify">
            I start with the <strong>user problem, not the architecture</strong>
            . I write it down, set a clear bar, and ship the{" "}
            <strong>smallest thing that actually changes a decision</strong>. We
            keep the loop tight: <strong>build → review → ship → learn</strong>,
            with fast, honest feedback on both sides. Reliability comes from
            good defaults and guardrails, not heroics. I protect focus, push
            decisions to where the knowledge lives, and optimize for{" "}
            <strong>trust and repeatability</strong>.
          </p>
        </Section>

        <Section>
          <h2 className="mb-4 text-2xl font-bold text-foreground">
            Tech stack & engineering approach
          </h2>
          <p className="mb-2 leading-relaxed text-foreground text-justify">
            I started deep in Python, training models, building microservices,
            and shipping on Google Cloud and AWS. Moving into a CTO role widened
            the aperture: I needed the full picture. Now I move comfortably from
            backend Python to <strong>Rust</strong> when safety/performance wins
            matter, up the stack to <strong>Next.js/React</strong> (with
            wagmi/viem), and down-chain with <strong>Solidity</strong>, from{" "}
            <strong>LayerZero OFT bridges</strong> to{" "}
            <strong>staking systems</strong> that secure real value. These days
            I'm a <strong>product engineer first</strong>: results over stack
            loyalty,{" "}
            <strong>simple mechanisms over ornate architectures</strong>. Under
            the hood that means pragmatic infra (IaC, CI/CD, observability),
            small deployable slices, and guardrails that keep progress safe.
            I'll pick the simplest tool that improves the next decision and swap
            it when the data says so.
          </p>
          <ul className="list-inside list-disc space-y-1 text-foreground">
            {techAchievements.map((achievement, index) => (
              <li key={index} className="text-justify">
                {achievement}
              </li>
            ))}
          </ul>
        </Section>

        <Section>
          <h2 className="mb-6 text-2xl font-bold text-foreground">
            Publications
          </h2>
          <div className="space-y-6">
            {publications.map((pub, index) => (
              <div key={index}>
                <a
                  href={pub.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-semibold text-foreground hover:underline"
                >
                  {pub.title}
                </a>
                <p className="mt-1 text-sm text-foreground/70">
                  {pub.authors} · {pub.venue} · {pub.year}
                </p>
                <p className="mt-2 leading-relaxed text-foreground text-justify">
                  {pub.description}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section>
          <h2 className="mb-4 text-2xl font-bold text-foreground">Personal</h2>
          <p className="leading-relaxed text-foreground text-justify">
            Madrid-based. Coffee walks &gt; coffee meetings. I'm deeply into
            weightlifting: patient form, progressive overload, showing up when
            it's unglamorous. I'm also a competitive Call of Duty player; as a
            teenager I played professionally and reached{" "}
            <strong>national top-3</strong>. The gym drilled consistency;
            esports taught{" "}
            <strong>focus, comms, and making good decisions fast</strong>.
          </p>
        </Section>

        {mediaItems.length > 0 && (
          <Section>
            <h2 className="mb-6 text-2xl font-bold text-foreground">
              Talks, writeups & podcasts
            </h2>
            <div className="space-y-4">
              {mediaItems.map((item, index) => {
                const getTagStyles = (type: string) => {
                  switch (type) {
                    case "Video":
                      return "bg-red-100 text-red-700";
                    case "Podcast":
                      return "bg-blue-100 text-blue-700";
                    case "Writeup":
                      return "bg-green-100 text-green-700";
                    default:
                      return "bg-gray-100 text-gray-600";
                  }
                };

                return (
                  <div key={index} className="flex items-center gap-3">
                    <span
                      className={`w-20 flex-shrink-0 rounded-full px-2 py-0.5 text-xs font-medium text-center ${getTagStyles(item.type)}`}
                    >
                      {item.type}
                    </span>
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-sm text-foreground underline-offset-2 hover:underline"
                    >
                      {item.title}
                    </a>
                  </div>
                );
              })}
            </div>
          </Section>
        )}
      </div>
    </main>
  );
}
