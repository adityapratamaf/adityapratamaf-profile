import {
  ArrowUpRight,
  Briefcase,
  Cloud,
  Code2,
  ExternalLink,
  Mail,
  Server,
  Workflow,
} from "lucide-react";
import {
  about,
  experiences,
  profile,
  projects,
  skills,
  type SkillGroup,
} from "@/data/profile";
import { Reveal } from "./reveal";
import { Section } from "./section";
import { GithubIcon, LinkedinIcon } from "./social-icons";

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
      {children}
    </span>
  );
}

export function About() {
  return (
    <Section id="about" index="01." title="About Me">
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-5 text-lg leading-8 text-muted">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
        <Reveal delay={0.1} className="grid grid-cols-3 gap-4 md:grid-cols-1">
          {about.stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-border bg-surface p-5">
              <div className="text-3xl font-bold text-primary">{s.value}</div>
              <div className="mt-1 text-sm text-muted">{s.label}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}

const skillIcons: Record<SkillGroup["icon"], React.ComponentType<{ size?: number }>> = {
  code: Code2,
  server: Server,
  cloud: Cloud,
  workflow: Workflow,
};

export function Skills() {
  return (
    <Section id="skills" index="02." title="Skills">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((group, i) => {
          const Icon = skillIcons[group.icon];
          return (
            <Reveal key={group.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-border bg-surface p-6 transition hover:-translate-y-1 hover:border-primary/50">
                <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3 text-primary">
                  <Icon size={22} />
                </div>
                <h3 className="font-semibold">{group.title}</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-muted">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" index="03." title="Experience">
      <ol className="relative space-y-10 border-l border-border pl-8">
        {experiences.map((exp, i) => (
          <li key={`${exp.role}-${exp.period}`} className="relative">
            <span className="absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center rounded-full border border-primary bg-background text-primary">
              <Briefcase size={10} />
            </span>
            <Reveal delay={i * 0.08}>
              <p className="font-mono text-sm text-primary">{exp.period}</p>
              <h3 className="mt-1 text-xl font-semibold">
                {exp.role} <span className="text-muted">· {exp.company}</span>
              </h3>
              <p className="mt-3 max-w-2xl leading-7 text-muted">{exp.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {exp.tech.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projects" index="04." title="Projects">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 0.08}>
            <article className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5">
              <div className="flex items-start justify-between">
                <h3 className="text-lg font-semibold transition group-hover:text-primary">
                  {project.title}
                </h3>
                <div className="flex gap-2 text-muted">
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} source code`}
                      className="hover:text-primary"
                    >
                      <GithubIcon size={18} />
                    </a>
                  )}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live demo`}
                      className="hover:text-primary"
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>
              <p className="mt-3 flex-1 leading-7 text-muted">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Contact() {
  return (
    <Section id="contact" index="05." title="Get In Touch">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-border bg-surface px-6 py-16 text-center sm:px-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
          />
          <h3 className="relative text-2xl font-bold sm:text-3xl">
            Let&apos;s build something great together.
          </h3>
          <p className="relative mx-auto mt-4 max-w-lg leading-7 text-muted">
            Have a project in mind, a role to discuss, or just want to say hi? My inbox is
            always open.
          </p>
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 font-medium text-white transition hover:opacity-90"
            >
              <Mail size={18} /> Say hello <ArrowUpRight size={18} />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-border px-6 font-medium transition hover:border-primary hover:text-primary"
            >
              <LinkedinIcon size={18} /> LinkedIn
            </a>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted sm:flex-row">
        <p>
          © {profile.year} {profile.name}. Built with Next.js &amp; Tailwind CSS.
        </p>
        <div className="flex items-center gap-4">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-primary"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-primary"
          >
            <LinkedinIcon size={18} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-primary">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
