import { profile, skills } from "@/data/profile";
import Avatar from "./Avatar";
import WikiMark from "./WikiMark";
import { FileIcon, GitHubIcon, LinkedInIcon, MailIcon, PinIcon } from "./Icons";

export default function KnowledgePanel({ onOpenAbout }: { onOpenAbout: () => void }) {
  const facts: [string, string][] = [
    ["Occupation", profile.title],
    ["Experience", `${profile.experienceYears} years (since ${profile.careerStart})`],
    ["Education", `BSCS, ${profile.education.school.replace(/ \(.*\)/, "")} (${profile.education.year})`],
    ["Based in", profile.location],
    ["Known for", "Monetiza, Grace AI, Vyral AI, Noair Lab"],
    ["Languages", "English (professional)"],
  ];

  const actions = [
    { label: "Email", href: `mailto:${profile.email}`, icon: MailIcon, show: true },
    { label: "LinkedIn", href: profile.linkedin, icon: LinkedInIcon, show: !!profile.linkedin },
    { label: "GitHub", href: profile.github, icon: GitHubIcon, show: !!profile.github },
    { label: "CV", href: profile.cvUrl, icon: FileIcon, show: !!profile.cvUrl },
  ].filter((a) => a.show);

  const core = skills.flatMap((s) => s.items).filter((s) =>
    ["TypeScript", "React", "Next.js", "Node.js", "NestJS", "PostgreSQL", "MongoDB", "LangChain", "OpenAI API", "AWS (EC2, S3)", "Docker", "Stripe"].includes(s),
  );

  return (
    <aside className="rise panel-in overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_40px_-12px_rgba(40,50,90,0.18)]" style={{ animationDelay: "120ms" }}>
      {/* Banner */}
      <div className="relative h-24 bg-[radial-gradient(circle_at_20%_20%,#6d83ff_0%,transparent_55%),radial-gradient(circle_at_80%_0%,#c084fc_0%,transparent_50%),radial-gradient(circle_at_60%_100%,#f472b6_0%,transparent_55%)] opacity-90 dark:opacity-70" />
      <div className="-mt-12 px-6">
        <div className="float inline-block">
          <Avatar size={96} />
        </div>
      </div>

      <div className="px-6 pb-6 pt-3">
        <h2 className="text-[1.7rem] font-semibold leading-tight tracking-tight">{profile.name}</h2>
        <p className="mt-0.5 text-[var(--muted)]">{profile.title}</p>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-[var(--muted)]">
          <PinIcon className="h-4 w-4" /> {profile.location}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {actions.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="shine press inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3.5 py-1.5 text-sm font-medium transition hover:-translate-y-0.5 hover:border-transparent hover:bg-[var(--link)] hover:text-white hover:shadow-[0_6px_18px_-6px_var(--link)]"
            >
              <Icon className="h-4 w-4" /> {label}
            </a>
          ))}
        </div>

        <p className="mt-5 text-[0.95rem] leading-relaxed">
          <strong>{profile.name}</strong> is a full stack software engineer based in Pakistan who builds web and AI products with React,
          Next.js, Node.js and TypeScript, from first commit to paying users.{" "}
          <button onClick={onOpenAbout} className="inline-flex items-center gap-1 text-[var(--link)] hover:underline">
            <WikiMark className="h-4 w-4 text-[10px]" /> Wiki
          </button>
        </p>

        <dl className="mt-5 space-y-2.5 border-t border-[var(--border)] pt-5 text-[0.93rem]">
          {facts.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[110px_1fr] gap-2">
              <dt className="font-semibold">{k}:</dt>
              <dd className="text-[var(--muted)]">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 border-t border-[var(--border)] pt-5">
          <h3 className="text-base font-semibold">Core stack</h3>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {core.map((s) => (
              <span key={s} className="rounded-lg bg-[var(--surface-2)] px-2.5 py-1 text-xs font-medium text-[var(--muted)] transition hover:-translate-y-0.5 hover:text-[var(--text)]">
                {s}
              </span>
            ))}
          </div>
        </div>

      </div>
    </aside>
  );
}

export const tileColors = [
  "linear-gradient(135deg,#4f6bff,#7c3aed)",
  "linear-gradient(135deg,#ec4899,#f97316)",
  "linear-gradient(135deg,#0ea5e9,#10b981)",
  "linear-gradient(135deg,#8b5cf6,#ec4899)",
  "linear-gradient(135deg,#f59e0b,#ef4444)",
  "linear-gradient(135deg,#14b8a6,#3b82f6)",
];

export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
export const initials = (s: string) =>
  s
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
