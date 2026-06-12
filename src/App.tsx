import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDownRight,
  ArrowUpRight,
  Braces,
  Github,
  Linkedin,
  Mail,
  Menu,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react'

const profile = {
  name: 'Hamza Naseer',
  email: 'hamzanaseersolutions@gmail.com',
  phone: '+92 302 0052069',
  whatsapp: 'https://wa.me/923020052069',
  location: 'Available worldwide',
  github: 'https://github.com/',
  linkedin: 'https://linkedin.com/',
}

const projects = [
  {
    number: '01',
    title: 'Flux Finance',
    type: 'Fintech dashboard',
    description:
      'A real-time personal finance workspace that turns scattered accounts into clear, actionable decisions.',
    result: '38% faster task completion',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    color: 'bg-[#d9ff75]',
    visual: 'finance',
  },
  {
    number: '02',
    title: 'Noma',
    type: 'Mobile travel app',
    description:
      'An offline-first trip companion for planning, navigating, and sharing journeys without the usual friction.',
    result: '4.8 average beta rating',
    stack: ['React Native', 'Expo', 'Supabase', 'Mapbox'],
    color: 'bg-[#ff8f6b]',
    visual: 'mobile',
  },
  {
    number: '03',
    title: 'Relay',
    type: 'Team operations platform',
    description:
      'A focused command center that helps distributed teams turn recurring processes into reliable workflows.',
    result: '12 hours saved per team / month',
    stack: ['Next.js', 'tRPC', 'Prisma', 'AWS'],
    color: 'bg-[#8ba7ff]',
    visual: 'workflow',
  },
]

const experience = [
  ['2024 — NOW', 'Senior Software Developer', 'Independent / Remote'],
  ['2022 — 2024', 'Product Engineer', 'Northstar Labs'],
  ['2020 — 2022', 'Mobile App Developer', 'Goodshape Studio'],
]

const skills = [
  'React',
  'React Native',
  'TypeScript',
  'Next.js',
  'Node.js',
  'PostgreSQL',
  'Supabase',
  'AWS',
  'Product Design',
]

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
}

function ProjectVisual({ type }: { type: string }) {
  if (type === 'mobile') {
    return (
      <div className="flex h-full items-center justify-center gap-4 overflow-hidden p-8">
        <div className="mt-16 h-[78%] w-36 rotate-[-7deg] rounded-[30px] border-[5px] border-ink bg-bone p-3 shadow-2xl">
          <div className="h-28 rounded-2xl bg-[#c7d9c2]" />
          <div className="mt-3 h-3 w-16 rounded bg-ink/80" />
          <div className="mt-2 h-2 w-24 rounded bg-ink/20" />
          <div className="mt-6 grid grid-cols-2 gap-2">
            <div className="h-14 rounded-lg bg-[#ffdb73]" />
            <div className="h-14 rounded-lg bg-[#8ba7ff]" />
          </div>
        </div>
        <div className="mb-10 h-[78%] w-36 rotate-[6deg] rounded-[30px] border-[5px] border-ink bg-ink p-3 shadow-2xl">
          <div className="flex h-full flex-col rounded-[18px] bg-[#1c211f] p-3 text-bone">
            <span className="font-mono text-[8px] text-acid">NEXT STOP</span>
            <span className="mt-2 text-lg font-bold">Kyoto</span>
            <div className="my-4 flex-1 rounded-xl bg-[radial-gradient(circle_at_30%_40%,#c8ff3d_0,transparent_8%),linear-gradient(130deg,#25362c,#111)]" />
            <div className="h-7 rounded-full bg-acid" />
          </div>
        </div>
      </div>
    )
  }

  if (type === 'workflow') {
    return (
      <div className="relative h-full overflow-hidden p-8">
        <div className="absolute left-10 top-12 w-[72%] rounded-xl border-2 border-ink bg-bone p-4 shadow-[8px_8px_0_#0b0d0c]">
          <div className="mb-5 flex gap-2">
            <i className="h-2.5 w-2.5 rounded-full bg-[#ff8f6b]" />
            <i className="h-2.5 w-2.5 rounded-full bg-[#ffdb73]" />
            <i className="h-2.5 w-2.5 rounded-full bg-acid" />
          </div>
          {[75, 48, 88].map((width, i) => (
            <div key={width} className="mb-3 flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded bg-ink font-mono text-[9px] text-bone">
                0{i + 1}
              </span>
              <span className="h-2 rounded-full bg-ink/20" style={{ width: `${width}%` }} />
            </div>
          ))}
        </div>
        <div className="absolute bottom-9 right-7 w-44 rounded-xl border-2 border-ink bg-acid p-4 shadow-[7px_7px_0_#0b0d0c]">
          <div className="font-mono text-[9px]">AUTOMATION STATUS</div>
          <div className="mt-2 text-3xl font-extrabold">98.4%</div>
          <div className="mt-3 h-2 rounded-full bg-ink/15">
            <div className="h-full w-[86%] rounded-full bg-ink" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-full overflow-hidden p-8">
      <div className="absolute inset-x-8 top-10 rounded-xl border-2 border-ink bg-ink p-5 text-bone shadow-[8px_8px_0_rgba(11,13,12,.22)]">
        <div className="flex items-start justify-between">
          <div>
            <div className="font-mono text-[9px] text-bone/50">TOTAL BALANCE</div>
            <div className="mt-1 text-3xl font-bold">$28,490.80</div>
          </div>
          <div className="rounded-full bg-acid px-3 py-1 font-mono text-[9px] text-ink">+12.8%</div>
        </div>
        <div className="mt-7 flex h-20 items-end gap-2">
          {[35, 55, 42, 72, 58, 84, 100, 76, 92].map((height) => (
            <div key={height} className="flex-1 rounded-t-sm bg-acid/80" style={{ height: `${height}%` }} />
          ))}
        </div>
      </div>
      <div className="absolute bottom-7 left-14 rounded-lg border-2 border-ink bg-bone px-5 py-3 shadow-[5px_5px_0_#0b0d0c]">
        <div className="font-mono text-[8px] text-ink/50">MONTHLY SAVED</div>
        <div className="mt-1 text-xl font-extrabold text-ink">$1,842</div>
      </div>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <main className="overflow-hidden bg-ink text-bone">
      <div className="noise" />

      <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/85 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 md:px-10">
          <a href="#top" className="flex items-center gap-3 tracking-tight">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-acid text-ink">
              HN
            </span>
            <span className="hidden flex-col sm:flex">
              <span className="font-bold">Hamza Naseer</span>
              <span className="font-mono text-[11px] font-normal leading-[1.15rem] text-bone">
                {profile.email}
              </span>
              <span className="font-mono text-[11px] font-normal leading-[1.15rem] text-bone">
                {profile.phone}
              </span>
            </span>
          </a>
          <div className="hidden items-center gap-9 font-mono text-xs md:flex">
            {['Work', 'Expertise', 'About'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-bone/55 transition hover:text-acid">
                {item}
              </a>
            ))}
            <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="text-bone/55 transition hover:text-acid">
              {profile.phone}
            </a>
            <a href={`mailto:${profile.email}`} className="flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 transition hover:border-acid hover:text-acid">
              LET&apos;S TALK <ArrowUpRight size={14} />
            </a>
          </div>
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-white/10 bg-ink px-5 py-6 md:hidden">
            {['Work', 'Expertise', 'About'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="block border-b border-white/10 py-4 text-2xl font-semibold">
                {item}
              </a>
            ))}
          </div>
        )}
      </nav>

      <section id="top" className="grid-bg relative flex min-h-screen items-end pt-32">
        <div className="absolute right-[8%] top-[19%] hidden h-36 w-36 rounded-full border border-acid/30 lg:block" />
        <div className="absolute right-[12%] top-[24%] hidden h-10 w-10 rounded-full bg-acid lg:block" />
        <div className="mx-auto w-full max-w-[1440px] px-5 pb-12 md:px-10 md:pb-16">
          <motion.div {...fadeUp} className="mb-8 flex items-center gap-3 font-mono text-xs text-acid">
            <span className="h-2 w-2 animate-pulse rounded-full bg-acid" />
            AVAILABLE FOR SELECT PROJECTS — 2026
          </motion.div>
          <motion.h1 {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.08 }} className="max-w-6xl text-[clamp(3.8rem,10vw,9.5rem)] font-extrabold leading-[0.88] tracking-[-0.07em]">
            SOFTWARE
            <br />
            <span className="text-acid">&amp; APP</span> DEVELOPER
          </motion.h1>
          <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.16 }} className="mt-10 flex flex-col justify-between gap-8 border-t border-white/15 pt-7 md:flex-row md:items-end">
            <div>
              <p className="max-w-xl text-lg leading-relaxed text-bone/65 md:text-xl">
                I design and build purposeful digital products, from first sketch to production-ready code.
              </p>
              <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="mt-4 inline-flex font-mono text-xs text-acid transition hover:text-bone">
                WHATSAPP · {profile.phone}
              </a>
            </div>
            <a href="#work" className="group flex items-center gap-4 font-mono text-xs">
              EXPLORE SELECTED WORK
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 transition group-hover:rotate-45 group-hover:border-acid group-hover:bg-acid group-hover:text-ink">
                <ArrowDownRight size={19} />
              </span>
            </a>
          </motion.div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-ink bg-acid py-4 text-ink">
        <div className="marquee-track flex w-max whitespace-nowrap font-mono text-sm font-medium">
          {[...skills, ...skills].map((skill, i) => (
            <span key={`${skill}-${i}`} className="flex items-center gap-7 px-5">
              {skill} <span className="text-lg">✳</span>
            </span>
          ))}
        </div>
      </div>

      <section id="work" className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-40">
        <motion.div {...fadeUp} className="mb-16 flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div>
            <div className="mb-5 font-mono text-xs text-acid">01 / SELECTED WORK</div>
            <h2 className="text-5xl font-bold tracking-[-0.05em] md:text-7xl">Built to make<br />a difference.</h2>
          </div>
          <p className="max-w-sm text-bone/55">A selection of product work spanning web platforms, mobile experiences, and the systems behind them.</p>
        </motion.div>

        <div className="space-y-6">
          {projects.map((project) => (
            <motion.article key={project.title} {...fadeUp} className="group grid overflow-hidden rounded-2xl border border-white/10 bg-[#121513] lg:grid-cols-[.9fr_1.1fr]">
              <div className="flex min-h-[440px] flex-col p-7 md:p-10">
                <div className="flex items-center justify-between font-mono text-xs text-bone/40">
                  <span>{project.number}</span>
                  <span>{project.type.toUpperCase()}</span>
                </div>
                <div className="my-auto py-12">
                  <h3 className="text-5xl font-bold tracking-[-0.05em] md:text-7xl">{project.title}</h3>
                  <p className="mt-6 max-w-lg text-base leading-relaxed text-bone/60 md:text-lg">{project.description}</p>
                </div>
                <div className="flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="font-mono text-[10px] text-bone/35">MEASURED IMPACT</div>
                    <div className="mt-1 text-sm font-semibold">{project.result}</div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span key={tech} className="rounded-full border border-white/15 px-3 py-1.5 font-mono text-[9px] text-bone/60">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className={`project-card relative min-h-[380px] overflow-hidden ${project.color}`}>
                <ProjectVisual type={project.visual} />
                <div className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-ink text-bone transition duration-300 group-hover:rotate-45 group-hover:bg-bone group-hover:text-ink">
                  <ArrowUpRight size={18} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="expertise" className="border-y border-white/10 bg-bone text-ink">
        <div className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-40">
          <motion.div {...fadeUp} className="mb-16 font-mono text-xs">02 / WHAT I DO</motion.div>
          <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr]">
            <motion.h2 {...fadeUp} className="text-5xl font-bold tracking-[-0.05em] md:text-7xl">Ideas in.<br />Products out.</motion.h2>
            <div>
              {[
                [Braces, 'Web applications', 'Fast, scalable web products with thoughtful architecture and interfaces that feel effortless.'],
                [Smartphone, 'Mobile experiences', 'Native-quality iOS and Android apps designed for real people, real contexts, and repeat use.'],
                [Sparkles, 'Product development', 'Practical partnership from strategy and prototyping through launch, learning, and iteration.'],
              ].map(([Icon, title, description]) => {
                const IconComponent = Icon as typeof Braces
                return (
                  <motion.div key={title as string} {...fadeUp} className="grid gap-5 border-t border-ink/15 py-9 sm:grid-cols-[52px_1fr_1.4fr]">
                    <IconComponent size={25} strokeWidth={1.7} />
                    <h3 className="text-xl font-bold">{title as string}</h3>
                    <p className="leading-relaxed text-ink/55">{description as string}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-40">
        <div className="grid gap-20 lg:grid-cols-[1.15fr_.85fr]">
          <motion.div {...fadeUp}>
            <div className="mb-8 font-mono text-xs text-acid">03 / ABOUT</div>
            <p className="text-4xl font-semibold leading-[1.12] tracking-[-0.045em] md:text-6xl">
              I care about the details users notice <span className="text-bone/30">and the engineering they never have to.</span>
            </p>
            <p className="mt-9 max-w-xl text-lg leading-relaxed text-bone/55">
              I&apos;m a software developer who enjoys turning complex problems into clear, dependable products. My work sits between product thinking, interface craft, and robust engineering.
            </p>
            <div className="mt-10 flex flex-col gap-3 border-l-2 border-acid pl-5 font-mono text-xs">
              <a href={`mailto:${profile.email}`} className="text-bone/60 transition hover:text-acid">{profile.email}</a>
              <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="text-bone/60 transition hover:text-acid">WhatsApp · {profile.phone}</a>
            </div>
          </motion.div>
          <motion.div {...fadeUp} className="lg:pt-28">
            <div className="mb-5 font-mono text-xs text-bone/35">EXPERIENCE</div>
            {experience.map(([period, role, company]) => (
              <div key={role} className="border-t border-white/12 py-6">
                <div className="font-mono text-[10px] text-acid">{period}</div>
                <div className="mt-3 text-lg font-semibold">{role}</div>
                <div className="mt-1 text-sm text-bone/45">{company}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <footer className="relative overflow-hidden bg-acid text-ink">
        <div className="grid-bg absolute inset-0 opacity-30" />
        <div className="relative mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
          <motion.div {...fadeUp} className="font-mono text-xs">HAVE A PROJECT IN MIND?</motion.div>
          <motion.a {...fadeUp} href={`mailto:${profile.email}`} className="group mt-9 flex items-end justify-between border-b-2 border-ink pb-5">
            <span className="text-[clamp(3rem,9vw,8rem)] font-extrabold leading-none tracking-[-0.07em]">LET&apos;S BUILD IT.</span>
            <ArrowUpRight className="mb-2 shrink-0 transition-transform duration-300 group-hover:rotate-45" size={48} strokeWidth={1.5} />
          </motion.a>
          <div className="mt-16 flex flex-col justify-between gap-8 border-t border-ink/20 pt-7 sm:flex-row sm:items-center">
            <div className="font-mono text-[10px]">© 2026 {profile.name.toUpperCase()} · {profile.location.toUpperCase()}</div>
            <div className="flex gap-3">
              {[
                [Github, profile.github, 'GitHub'],
                [Linkedin, profile.linkedin, 'LinkedIn'],
                [Mail, `mailto:${profile.email}`, 'Email'],
              ].map(([Icon, href, label]) => {
                const IconComponent = Icon as typeof Github
                return (
                  <a key={label as string} href={href as string} aria-label={label as string} className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/25 transition hover:bg-ink hover:text-acid">
                    <IconComponent size={17} />
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}

export default App
