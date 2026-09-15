"use client";

import { Section } from "@/components/section";
import { primaryStack, techStack } from "@/lib/data";
import { useInView } from "@/hooks/use-in-view";
import { ArrowUpRight } from "@/components/social-icons";

export function TechStack() {
  const { ref, isInView } = useInView();

  return (
    <Section id="stack" surface>
      <div ref={ref}>
        <p className="font-mono text-sm text-accent">// stack</p>
        <h2 className="mt-4 text-3xl font-bold text-text">How I build today</h2>
        <p className="mt-3 max-w-xl text-text-secondary">
          An AI-native toolkit — the tools I actually open every day to design,
          ship, and watch products in production.
        </p>

        {/* Primary, AI-native stack */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {primaryStack.map((tool, i) => (
            <a
              key={tool.name}
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              style={
                {
                  "--brand": tool.color,
                  transitionDelay: `${i * 60}ms`,
                } as React.CSSProperties
              }
              className={`group relative flex items-center gap-3 overflow-hidden rounded-xl border border-border bg-bg/40 p-4 transition-all duration-500 ease-out hover:border-[color-mix(in_oklab,var(--brand)_45%,transparent)] hover:bg-surface-hover ${
                isInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              {/* Brand glow on hover */}
              <span
                aria-hidden
                className="pointer-events-none absolute -left-8 -top-10 h-24 w-24 rounded-full bg-[var(--brand)] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-20"
              />

              <svg
                viewBox="0 0 24 24"
                aria-hidden
                className="relative h-7 w-7 shrink-0 fill-text-secondary transition-colors duration-300 group-hover:fill-[var(--brand)]"
              >
                <path d={tool.path} />
              </svg>

              <span className="relative min-w-0">
                <span className="block truncate text-sm font-semibold text-text">
                  {tool.name}
                </span>
                <span className="block truncate font-mono text-xs text-text-muted">
                  {tool.role}
                </span>
              </span>

              <ArrowUpRight className="relative ml-auto h-4 w-4 shrink-0 text-text-muted opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
            </a>
          ))}
        </div>

        {/* Everything underneath */}
        <div className="mt-12 border-t border-border pt-8">
          <h3 className="font-mono text-xs uppercase tracking-widest text-text-muted">
            Under the hood
          </h3>
          <div className="mt-4 flex flex-wrap gap-x-3 gap-y-2">
            {techStack.map((tech, i) => (
              <span
                key={tech}
                className={`font-mono text-xs text-text-muted transition-all duration-500 ease-out hover:text-accent ${
                  isInView
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: `${400 + i * 40}ms` }}
              >
                #{tech.toLowerCase().replace(/[\s/]+/g, "")}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
