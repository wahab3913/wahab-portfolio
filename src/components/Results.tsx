import type { Job, Project } from "@/data/profile";
import { ArrowIcon, CardIcon, LayersIcon, SparkIcon } from "./Icons";
import { slug, tileColors } from "./KnowledgePanel";
import Reveal from "./Reveal";

const TAG_ICON = { AI: SparkIcon, SaaS: LayersIcon, Fintech: CardIcon };

function Favicon({ tag, index }: { tag: Project["tag"]; index: number }) {
  const Icon = TAG_ICON[tag];
  return (
    <span className="fav grid h-8 w-8 shrink-0 place-items-center rounded-full text-white shadow-sm" style={{ background: tileColors[index % tileColors.length] }}>
      <Icon className="h-4 w-4" />
    </span>
  );
}

function host(url?: string) {
  return url ? url.replace(/^https?:\/\//, "").replace(/\/$/, "") : undefined;
}

export function ProjectResult({ p, index, delay }: { p: Project; index: number; delay: number }) {
  const h = host(p.url);
  return (
    <Reveal as="article" id={`project-${slug(p.name)}`} delay={delay} className={`spot group/card lift -mx-4 scroll-mt-40 rounded-2xl p-4 ${p.featured ? "bg-[var(--surface)] ring-1 ring-amber-400/40" : ""}`}>
      <div className="flex items-center gap-3">
        <Favicon tag={p.tag} index={index} />
        <div className="min-w-0 leading-tight">
          <div className="text-sm font-medium">{p.name}</div>
          <div className="truncate text-xs text-[var(--crumb)]">
            {h ? `https://${h}` : `portfolio › projects › ${slug(p.name)}`}
          </div>
        </div>
        <span className="ml-auto flex items-center gap-1.5">
          {p.featured && (
            <span className="rounded-full bg-gradient-to-r from-amber-400 to-pink-500 px-2.5 py-0.5 text-[0.7rem] font-semibold text-white shadow-sm">
              Featured
            </span>
          )}
          <span className="rounded-full bg-[var(--surface-2)] px-2.5 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wide text-[var(--muted)]">
            {p.tag}
          </span>
        </span>
      </div>
      <h3 className="mt-2 text-xl leading-snug">
        {p.url ? (
          <a href={p.url} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1 text-[var(--link)] hover:underline">
            {p.name} — {p.subtitle}
            <ArrowIcon className="h-4 w-4 -translate-x-1 opacity-0 transition group-hover/card:translate-x-0 group-hover/card:opacity-100" />
          </a>
        ) : (
          <span className="text-[var(--link)]">
            {p.name} — {p.subtitle}
          </span>
        )}
      </h3>
      <ul className="mt-1.5 space-y-1 text-[0.95rem] leading-relaxed text-[var(--muted)]">
        {p.points.map((pt) => (
          <li key={pt}>{pt}</li>
        ))}
      </ul>
      <div className="tagrow mt-2.5 flex flex-wrap gap-1.5">
        {p.stack.map((s, i) => (
          <span key={s} style={{ "--i": i } as React.CSSProperties} className="rounded-md border border-[var(--border)] px-2 py-0.5 text-xs text-[var(--muted)]">
            {s}
          </span>
        ))}
      </div>
    </Reveal>
  );
}

export function CareerResult({ jobs, delay }: { jobs: Job[]; delay: number }) {
  return (
    <section id="experience" className="scroll-mt-40">
      <Reveal delay={delay}>
        <h2 className="text-xl font-semibold tracking-tight">Career</h2>
      </Reveal>
      <Reveal delay={delay} className="relative mt-4">
      <span aria-hidden className="timeline-line absolute bottom-0 left-0 top-0 w-px bg-gradient-to-b from-indigo-500 via-fuchsia-500 to-[var(--border)]" />
      <ol className="relative space-y-6 pl-6">
        {jobs.map((j, i) => (
          <Reveal as="li" key={j.company + j.start} delay={i * 90} className="relative">
            <span
              className={`absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-[var(--bg)] ${
                i === 0 ? "pulse bg-gradient-to-br from-indigo-500 to-fuchsia-500" : "bg-[var(--border)]"
              }`}
            />
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <h3 className="text-[1.05rem] font-semibold">
                {j.role} <span className="font-normal text-[var(--muted)]">· {j.company}</span>
              </h3>
              <span className="text-sm tabular-nums text-[var(--muted)]">
                {j.start} – {j.end}
              </span>
            </div>
            <div className="text-xs text-[var(--crumb)]">{j.place}</div>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-[0.93rem] leading-relaxed text-[var(--muted)] marker:text-[var(--border)]">
              {j.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>
      </Reveal>
    </section>
  );
}
