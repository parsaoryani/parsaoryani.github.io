import { Container } from "@/components/layout/container"
import { Section } from "@/components/layout/container"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/ui/section-header"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { TypewriterText } from "@/components/ui/typewriter"
import { TechnicalFoundations } from "@/components/content/technical-foundations"
import { AcademicCollaborators } from "@/components/content/academic-collaborators"
import { getSiteSettings } from "@/lib/public-data"
import { canonicalPath } from "@/lib/site/metadata"
import Link from "next/link"
import { ArrowUpRight, Code2, Mail, ChevronRight, Target, Compass, Network, UserCheck } from "lucide-react"
import type { Metadata } from "next"

export const revalidate = 3600

export const metadata: Metadata = {
  alternates: canonicalPath("/"),
}

const researchInterests = [
  {
    label: "Primary Focus",
    description: "Security of LLM agent systems",
    icon: Target,
    color: "text-cyan",
  },
  {
    label: "Current Focus",
    description: "Information-flow control, authorization, provenance, and runtime enforcement for tool-using AI agents",
    icon: Compass,
    color: "text-indigo",
  },
  {
    label: "Related Areas",
    description: "Applied cryptography, formal methods, deep learning, and multi-agent systems",
    icon: Network,
    color: "text-emerald",
  },
]

export default async function HomePage() {
  const settings = await getSiteSettings()
  const researchDirections = settings.research_directions

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] md:min-h-[64vh] flex items-center overflow-hidden pb-6 md:pb-4">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="absolute inset-0 bg-glow" />

        <Container className="relative z-10 pt-16">
          <div className="max-w-2xl">
            <p className="font-mono text-xs md:text-sm text-mist mb-3">
              M.Sc. Computer Engineering · Secure Computing · Sharif University of Technology
            </p>

            <h1 className="font-serif text-6xl sm:text-7xl md:text-8xl font-semibold leading-[1.05] tracking-tight mb-5">
              <span className="text-gradient-accent">Parsa Oryani</span>
            </h1>

            <p className="text-xl md:text-2xl text-mist leading-snug mb-6 min-h-[3.9em]">
              <TypewriterText
                speed={28}
                startDelay={600}
                segments={[
                  { text: "I study the security of LLM agents — information-flow control, authorization, provenance, and runtime enforcement." },
                ]}
              />
            </p>

            <div className="animate-in animate-in-delay-3 flex flex-wrap items-center gap-5 text-xs font-mono text-ash">
              <Link href="mailto:parsa.oryani82@sharif.edu" className="flex items-center gap-1.5 hover:text-cyan transition-colors">
                <Mail size={13} />
                Email
              </Link>
              <Link href="https://github.com/parsaoryani" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-cyan transition-colors">
                <Code2 size={13} />
                GitHub
              </Link>
              <Link href="https://www.linkedin.com/in/parsa-oryani/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-cyan transition-colors">
                <UserCheck size={13} />
                LinkedIn
              </Link>
            </div>

            <div className="animate-in animate-in-delay-4 mt-5 flex items-center gap-6 text-xs text-ash font-mono">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald animate-pulse" />
                Seeking PhD opportunities for Fall 2027
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* News */}
      <Section className="relative py-8 md:py-10" id="news">
        <Container>
          <SectionHeader title="News" accent="cyan" spacing="compact" className="mb-4" />
          <ScrollReveal direction="up" delay={80}>
            <article className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-6">
              <time dateTime="2026-12-03" className="shrink-0 font-mono text-sm text-cyan">
                Dec 3, 2026
              </time>
              <p className="text-base leading-relaxed text-mist">
                I will visit KU Leuven&apos;s COSIC from April 1 to June 30, 2027, to research AI agent security.
              </p>
            </article>
          </ScrollReveal>
        </Container>
      </Section>

      {/* Research Interests */}
      <Section className="relative py-8 md:py-10" id="research-interests">
        <Container>
          <ScrollReveal>
            <SectionHeader
              title="Research Interests"
              accent="cyan"
              spacing="compact"
              className="mb-4"
            />
          </ScrollReveal>
          <div className="grid gap-6 sm:grid-cols-3">
            {researchInterests.map((item, i) => (
              <ScrollReveal key={item.label} direction="up" delay={i * 80} rootMargin="0px">
                <div className="h-full flex items-start gap-3 p-4 rounded-xl border border-slate-700/50 bg-gradient-to-br from-slate-900/80 to-slate-800/30 backdrop-blur-sm hover:border-cyan/20 transition-all duration-300">
                  <item.icon size={18} className={`${item.color} shrink-0 mt-0.5`} />
                  <div>
                    <p className={`text-xs font-mono uppercase tracking-wider mb-1 ${item.color}`}>{item.label}</p>
                    <p className="text-sm text-mist leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Current Research */}
      {researchDirections.length > 0 && (
        <Section className="relative py-8 md:py-10" id="current-research">
          <div className="absolute inset-0 bg-gradient-to-b from-void via-cyan/[0.01] to-void pointer-events-none" />
          <Container className="relative">
            <SectionHeader
              title="Current Research"
              accent="cyan"
              description="Selected research directions and ongoing projects"
              spacing="compact"
              className="mb-4"
            />
            <div className="grid gap-6 md:grid-cols-2">
              {researchDirections.map((direction, i) => (
                <ScrollReveal key={direction.title} direction="up" delay={i * 100} className="h-full">
                  <article className="h-full p-6 rounded-2xl border border-slate-700/50 bg-gradient-to-br from-slate-900/80 to-slate-800/30 backdrop-blur-sm hover:border-cyan/20 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-500">
                    <h3 className="text-lg font-semibold leading-snug mb-2">{direction.title}</h3>
                    <p className="text-sm text-mist mb-4 leading-relaxed">{direction.description}</p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {direction.tags.map((tag) => (
                        <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-ash font-mono">{tag}</span>
                      ))}
                    </div>
                    {direction.href && (
                      <Link href={direction.href} className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan hover:text-cyan-deep transition-colors">
                        {direction.linkLabel || "Learn more"} <ArrowUpRight size={12} />
                      </Link>
                    )}
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Academic Collaborations & Mentorship */}
      <AcademicCollaborators />

      {/* Technical Foundations */}
      <Section className="relative py-8 md:py-10">
        <Container>
          <ScrollReveal>
            <SectionHeader
              title="Technical Foundations"
              accent="cyan"
              description="Methods, systems, and tools that support my research and engineering work."
              spacing="compact"
              className="mb-4"
            />
          </ScrollReveal>

          <TechnicalFoundations />
        </Container>
      </Section>

      {/* About Preview */}
      <Section className="relative py-8 md:py-10" id="about-preview">
        <div className="absolute inset-0 bg-gradient-to-b from-void via-cyan/[0.01] to-void pointer-events-none" />
        <Container className="relative">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 p-8 rounded-2xl border border-slate-700/50 bg-gradient-to-br from-slate-900/80 to-slate-800/30 backdrop-blur-sm hover:border-cyan/20 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-500">
              <div className="flex-1">
                <h2 className="font-serif text-2xl font-semibold mb-2">
                  <span className="text-gradient">Parsa Oryani</span>
                </h2>
                <p className="text-sm text-mist leading-relaxed max-w-xl">
                  M.Sc. Computer Engineering student at Sharif University of Technology, in Secure Computing. Researching
                  the security of LLM agent systems, with a continuing interest in blockchain security
                  and decentralized systems.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Link href="/about">
                  <Button variant="secondary" size="default" className="font-mono text-xs gap-2">
                    Learn more <ChevronRight size={14} />
                  </Button>
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </Section>

      {/* Contact CTA */}
      <Section className="relative py-8 md:py-10" id="contact-cta">
        <Container>
          <ScrollReveal>
            <div className="text-center py-8">
              <h2 className="font-serif text-2xl md:text-3xl font-semibold mb-4">
                <span className="text-gradient">Get in Touch</span>
              </h2>
              <p className="text-mist text-sm mb-6 max-w-lg mx-auto">
                Seeking PhD opportunities for Fall 2027 in AI agent security, systems security, and applied cryptography.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link href="mailto:parsa.oryani82@sharif.edu">
                  <Button variant="default" size="lg" className="font-mono text-xs gap-2">
                    <Mail size={14} /> Email me
                  </Button>
                </Link>
                <Link href="https://github.com/parsaoryani" target="_blank" rel="noopener noreferrer">
                  <Button variant="secondary" size="default" className="font-mono text-xs gap-2">
                    <Code2 size={14} /> GitHub
                  </Button>
                </Link>
                <Link href="https://www.linkedin.com/in/parsa-oryani/" target="_blank" rel="noopener noreferrer">
                  <Button variant="secondary" size="default" className="font-mono text-xs gap-2">
                    <UserCheck size={14} /> LinkedIn
                  </Button>
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </Section>
    </>
  )
}
