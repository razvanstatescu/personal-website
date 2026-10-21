"use client";

import Image from "next/image";
import { Section } from "@/components/section";
import { awards, type Award } from "@/lib/data";
import { ArrowUpRight, TrophyIcon } from "@/components/social-icons";
import { useInView } from "@/hooks/use-in-view";

const stats = [
  { value: "4×", label: "First-place finishes" },
  { value: "11 mo", label: "Dec 2025 → Oct 2026" },
  { value: "3,985", label: "Projects in the biggest field" },
];

function AwardCard({ award }: { award: Award }) {
  const { project } = award;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:border-border-hover sm:p-8">
      {/* Accent hairline on hover */}
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="flex items-center justify-between gap-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-muted px-3 py-1 font-mono text-xs text-accent">
          <TrophyIcon className="h-3.5 w-3.5" />
          1st place
        </span>
        <span className="font-mono text-xs text-text-muted">{award.date}</span>
      </div>

      <h3 className="mt-5 text-xl font-semibold text-text">{award.event}</h3>
      <p className="mt-1 text-sm text-text-secondary">
        {award.organizer} · {award.track}
      </p>
      <p className="mt-2 font-mono text-xs text-text-muted">{award.field}</p>

      <div className="mt-6 flex items-center gap-4 border-t border-border pt-6">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border ${project.iconBg}`}
        >
          <Image
            src={project.icon}
            alt={`${project.name} logo`}
            width={48}
            height={48}
            className={project.iconClassName ?? "h-full w-full object-cover"}
          />
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-text">{project.name}</p>
          <p className="text-sm text-text-secondary">{project.tagline}</p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-text-muted">
        {project.description}
      </p>

      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6 text-sm">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link inline-flex items-center gap-1 font-medium text-accent transition-colors duration-200 hover:text-accent-hover"
        >
          Visit {project.name}
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
        </a>
        <a
          href={award.announcementUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-text-muted transition-colors duration-200 hover:text-text"
        >
          Winners announcement
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}

export function Awards() {
  const { ref, isInView } = useInView();

  return (
    <Section id="awards">
      <div ref={ref}>
        <div
          className={`transition-all duration-700 ease-out ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <p className="font-mono text-sm text-accent">// awards</p>
          <h2 className="mt-4 text-3xl font-bold text-text">
            Hackathons &amp; awards
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-text-secondary">
            Four first-place finishes in under a year: two in Web3
            infrastructure, two in consumer apps.
          </p>

          <dl className="mt-10 grid grid-cols-1 divide-y divide-border rounded-2xl border border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col-reverse gap-1 px-6 py-5"
              >
                <dt className="font-mono text-xs text-text-muted">
                  {stat.label}
                </dt>
                <dd className="text-3xl font-bold tracking-tight text-text">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {awards.map((award, i) => (
            <div
              key={award.event}
              className={`transition-all duration-700 ease-out ${
                isInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${(i + 1) * 150}ms` }}
            >
              <AwardCard award={award} />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
