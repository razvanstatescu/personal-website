"use client";

import { useState } from "react";
import { Section } from "@/components/section";
import { useInView } from "@/hooks/use-in-view";

const journey = [
  {
    year: "2017",
    title: "CS Degree",
    desc: "University of Bucharest",
    detail:
      "Bachelor\u2019s in Mathematics & Computer Science from University of Bucharest. 4x hackathon winner during university.",
  },
  {
    year: "2016",
    title: "Freelance Dev",
    desc: "Clients across EU & US",
    detail:
      "6+ years delivering web & software projects for clients like STOICA.CO, Modex, and JustRocket. Full ownership of scope, timelines, and delivery.",
  },
  {
    year: "2020",
    title: "Co-Founded Brunch",
    desc: "CTO \u2014 website feedback tool",
    detail:
      "Co-founded as CTO \u2014 built the initial platform, then led the technical team. A visual feedback tool where you point at what needs to change, no more long calls or screenshots.",
  },
  {
    year: "2021",
    title: "Giants Labs",
    desc: "Web3 studio \u2014 technical lead",
    detail:
      "Co-founded a Web3 studio as the technical lead \u2014 owned all architecture and engineering decisions across our own products (Inkray, CoinDrip) and client projects. Also ran 10 developer bootcamps, co-organised hackathons, and created open-source tools and technical content.",
  },
  {
    year: "Now",
    title: "Product Engineer",
    desc: "Freelance + my own apps",
    active: true,
    detail:
      "Freelance product engineering for clients, plus my own apps: Preplo, Just Add and Duskwatch. 4× first-place hackathon winner in the past year.",
  },
];

/* SVG path and node x-positions in viewBox coords (0 0 1000 200) */
const PATH_D =
  "M 60 100 C 160 100, 175 40, 275 40 S 400 100, 500 100 S 625 40, 725 40 S 840 100, 940 100";
const NODE_X = [60, 275, 500, 725, 940];
const NODE_Y = [100, 40, 100, 40, 100];

/* Mobile vertical S-curve: viewBox 0 0 200 900, nodes evenly spaced at y = 100, 280, 460, 640, 820 */
const MOBILE_PATH_D =
  "M 100 100 C 100 160, 40 160, 40 280 S 100 400, 100 460 S 160 520, 160 640 S 100 760, 100 820";
const MOBILE_NODE_X = [100, 40, 100, 160, 100];
const MOBILE_NODE_Y = [100, 280, 460, 640, 820];

export function About() {
  const [hoveredNode, setHoveredNode] = useState<number | null>(null);
  const [tappedNode, setTappedNode] = useState<number | null>(null);
  const { ref, isInView } = useInView();
  const { ref: timelineRef, isInView: timelineInView } = useInView(0.05);

  /* Desktop: clip rect x extends to the hovered node's x in viewBox coords */
  const clipX = hoveredNode !== null ? NODE_X[hoveredNode] : 0;
  /* Mobile: clip rect height extends to the tapped node's y */
  const clipY = tappedNode !== null ? MOBILE_NODE_Y[tappedNode] : 0;

  return (
    <Section id="about">
      <div
        ref={ref}
        className={`mx-auto max-w-2xl transition-all duration-700 ease-out ${
          isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <p className="font-mono text-sm text-accent">// about</p>
        <h2 className="mt-4 text-3xl font-bold text-text">A bit about me</h2>

        <div className="mt-6 space-y-4 text-lg leading-relaxed text-text-secondary">
          <p>
            I&apos;m a product engineer with close to a decade of experience
            taking software from idea to App Store. These days I split my time
            between freelance work, helping teams design, build and ship their
            products end to end, and building apps of my own. If you need
            someone to own a product from first commit to launch,{" "}
            <a
              href="#contact"
              className="text-accent underline decoration-accent/30 underline-offset-2 transition-colors hover:decoration-accent"
            >
              let&apos;s talk
            </a>
            .
          </p>
          <p>
            Hackathons are how I test ideas fast. In the past year I took first
            place four times: Storewave and Kraterion in the Walrus and Sui
            ecosystems, and Preplo and Just Add at RevenueCat&apos;s Shipyard and
            Shipaton. Right now I&apos;m building{" "}
            <a
              href="https://duskwatch.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline decoration-accent/30 underline-offset-2 transition-colors hover:decoration-accent"
            >
              Duskwatch
            </a>
            , an iPhone app that tells on-call engineers what broke in their
            DigitalOcean infrastructure and whether it can wait.
          </p>
          <p>
            Before going independent, I co-founded a Web3 studio where I led
            engineering on DeFi protocols and publishing tools, and ran 10+
            developer education programs. I still give back to the developer
            community through hackathon mentoring and technical writing on{" "}
            <a
              href="https://medium.com/@razvanst"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline decoration-accent/30 underline-offset-2 transition-colors hover:decoration-accent"
            >
              Medium
            </a>
            .
          </p>
        </div>
      </div>

      {/* Journey — Desktop: curved SVG path, Mobile: vertical list */}
      <div
        ref={timelineRef}
        className={`mx-auto mt-28 max-w-3xl px-4 transition-all duration-700 ease-out ${
          timelineInView
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-6"
        }`}
      >
        {/* Desktop timeline */}
        <div className="hidden md:block">
          <div className="relative overflow-visible" style={{ height: 200 }}>
            {/* Curved SVG — base path + accent clipped path */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 1000 200"
              preserveAspectRatio="none"
              fill="none"
            >
              <defs>
                {/* Clip rect that reveals the accent path up to the hovered node's x */}
                <clipPath id="timeline-clip">
                  <rect
                    x="0"
                    y="0"
                    width={clipX}
                    height="200"
                    style={{
                      transition: "width 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                    }}
                  />
                </clipPath>
              </defs>

              {/* Base path */}
              <path
                d={PATH_D}
                stroke="var(--color-border)"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
                style={{
                  opacity: timelineInView ? 1 : 0,
                  transition: "opacity 1s ease",
                }}
              />

              {/* Accent path — clipped to reveal only up to hovered node */}
              <path
                d={PATH_D}
                stroke="var(--color-accent)"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
                clipPath="url(#timeline-clip)"
                style={{
                  opacity: hoveredNode !== null ? 0.5 : 0,
                  transition: "opacity 0.3s ease",
                }}
              />
            </svg>

            {/* Nodes + labels (HTML, positioned with matching percentages) */}
            {journey.map((item, i) => {
              const isActive = !!item.active;
              const isPast =
                hoveredNode !== null && i < hoveredNode;
              const isHovered = hoveredNode === i;
              const xPct = (NODE_X[i] / 1000) * 100;
              const yPct = (NODE_Y[i] / 200) * 100;
              const labelsAbove = NODE_Y[i] < 80;

              return (
                <div
                  key={item.year}
                  className={`group/tip absolute z-10 cursor-pointer transition-all ease-out hover:z-50 ${
                    timelineInView ? "opacity-100" : "opacity-0"
                  }`}
                  style={{
                    left: `${xPct}%`,
                    top: `${yPct}%`,
                    transform: "translate(-50%, -50%)",
                    transitionDuration: "600ms",
                    transitionDelay: `${i * 150 + 500}ms`,
                  }}
                  onMouseEnter={() => setHoveredNode(i)}
                  onMouseLeave={() => setHoveredNode(null)}
                >
                  {/* Tooltip — always above, high z-index */}
                  <div
                    className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-4 w-64 -translate-x-1/2 opacity-0 scale-95 transition-all duration-200 ease-out group-hover/tip:opacity-100 group-hover/tip:scale-100 group-hover/tip:pointer-events-auto"
                  >
                    {/* Card */}
                    <div className="relative overflow-hidden rounded-lg border border-border/60 bg-surface/95 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
                      {/* Accent glow at top */}
                      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-accent/30 to-transparent" />
                      <div className="px-4 py-3">
                        <span className="font-mono text-[11px] text-accent">
                          {item.year}
                        </span>
                        <p className="mt-0.5 text-sm font-semibold text-text">
                          {item.title}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-text-muted">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                    {/* Arrow */}
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-2 w-2 rotate-45 border-r border-b border-border/60 bg-surface" />
                  </div>

                  {/* Dot */}
                  <div className="relative flex items-center justify-center">
                    {(isActive || isHovered) && (
                      <span className="absolute h-7 w-7 rounded-full bg-accent/15 animate-pulse-dot" />
                    )}
                    <span
                      className={`relative z-10 block rounded-full border-2 transition-colors duration-300 ${
                        isActive || isHovered
                          ? "h-4 w-4 border-accent bg-accent/30"
                          : isPast
                            ? "h-3 w-3 border-accent/60 bg-accent/15"
                            : "h-3 w-3 border-border-hover bg-surface group-hover/tip:border-accent group-hover/tip:bg-accent/20"
                      }`}
                    />
                  </div>

                  {/* Label */}
                  <div
                    className={`absolute left-1/2 -translate-x-1/2 flex flex-col items-center ${
                      labelsAbove ? "bottom-full mb-5" : "top-full mt-5"
                    }`}
                  >
                    <span className="font-mono text-xs text-accent">
                      {item.year}
                    </span>
                    <span
                      className={`mt-0.5 text-sm font-medium whitespace-nowrap ${
                        isActive ? "text-text" : "text-text-secondary"
                      }`}
                    >
                      {item.title}
                    </span>
                    <span className="text-xs text-text-muted whitespace-nowrap">
                      {item.desc}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile timeline — vertical S-curve */}
        <div className="block md:hidden">
          <div className="relative overflow-visible" style={{ height: 820 }}>
            {/* Vertical curved SVG */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 200 900"
              preserveAspectRatio="none"
              fill="none"
            >
              <defs>
                <clipPath id="mobile-timeline-clip">
                  <rect
                    x="0"
                    y="0"
                    width="200"
                    height={clipY}
                    style={{
                      transition:
                        "height 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                    }}
                  />
                </clipPath>
              </defs>

              {/* Base path */}
              <path
                d={MOBILE_PATH_D}
                stroke="var(--color-border)"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
                style={{
                  opacity: timelineInView ? 1 : 0,
                  transition: "opacity 1s ease",
                }}
              />

              {/* Accent path — clipped to tapped node */}
              <path
                d={MOBILE_PATH_D}
                stroke="var(--color-accent)"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
                clipPath="url(#mobile-timeline-clip)"
                style={{
                  opacity: tappedNode !== null ? 0.5 : 0,
                  transition: "opacity 0.3s ease",
                }}
              />
            </svg>

            {/* Nodes */}
            {journey.map((item, i) => {
              const isActive = !!item.active;
              const isTapped = tappedNode === i;
              const isMobilePast =
                tappedNode !== null && i < tappedNode;
              const mxPct = (MOBILE_NODE_X[i] / 200) * 100;
              const myPct = (MOBILE_NODE_Y[i] / 900) * 100;
              /* Labels go to the right when node is on left side, and vice versa */
              const labelRight = MOBILE_NODE_X[i] <= 100;

              return (
                <div
                  key={`mobile-${item.year}`}
                  className={`absolute transition-all duration-500 ease-out ${
                    isTapped ? "z-40" : "z-10"
                  } ${timelineInView ? "opacity-100" : "opacity-0"}`}
                  style={{
                    left: `${mxPct}%`,
                    top: `${myPct}%`,
                    transform: "translate(-50%, -50%)",
                    transitionDelay: `${i * 120 + 300}ms`,
                  }}
                  onClick={() =>
                    setTappedNode(isTapped ? null : i)
                  }
                >
                  {/* Dot */}
                  <div className="relative flex items-center justify-center">
                    {(isActive || isTapped) && (
                      <span className="absolute h-7 w-7 rounded-full bg-accent/15 animate-pulse-dot" />
                    )}
                    <span
                      className={`relative z-10 block rounded-full border-2 transition-colors duration-300 ${
                        isActive || isTapped
                          ? "h-4 w-4 border-accent bg-accent/30"
                          : isMobilePast
                            ? "h-3 w-3 border-accent/60 bg-accent/15"
                            : "h-3 w-3 border-border-hover bg-surface"
                      }`}
                    />
                  </div>

                  {/* Label — positioned left or right of the dot, anchored at top */}
                  <div
                    className={`absolute top-0 -translate-y-2 ${
                      labelRight ? "left-full ml-4" : "right-full mr-4"
                    }`}
                  >
                    <span className={`font-mono text-xs text-accent ${labelRight ? "" : "block text-right"}`}>
                      {item.year}
                    </span>
                    <p
                      className={`text-sm font-medium whitespace-nowrap ${
                        isActive ? "text-text" : "text-text-secondary"
                      } ${labelRight ? "" : "text-right"}`}
                    >
                      {item.title}
                    </p>
                    <p className={`text-xs text-text-muted whitespace-nowrap ${labelRight ? "" : "text-right"}`}>
                      {item.desc}
                    </p>

                    {/* Expanded detail on tap */}
                    <div
                      className={`overflow-hidden transition-all duration-300 ease-out ${
                        isTapped
                          ? "mt-2 max-h-48 opacity-100"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="rounded-lg border border-border/60 bg-surface/95 backdrop-blur-md p-3">
                        <p className="max-w-52 text-xs leading-relaxed text-text-muted whitespace-normal">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
