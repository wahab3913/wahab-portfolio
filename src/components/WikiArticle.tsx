import { experience, profile, projects, skills } from "@/data/profile";
import Avatar from "./Avatar";
import WikiMark from "./WikiMark";

const sections = [
  { id: "education", title: "Education" },
  { id: "career", title: "Career", subs: ["Early career (2021–2023)", "Coliseum Soft (2023)", "Sparkix Technologies (2023–2026)"] },
  { id: "notable-projects", title: "Notable projects" },
  { id: "technical-skills", title: "Technical skills" },
  { id: "approach", title: "Approach to work" },
  { id: "external-links", title: "External links" },
];

const refs = projects.filter((p) => p.url);
const refNo = (name: string) => refs.findIndex((r) => r.name === name) + 1;

function Ref({ name }: { name: string }) {
  const n = refNo(name);
  if (!n) return null;
  return (
    <sup>
      <a href={`#ref-${n}`}>[{n}]</a>
    </sup>
  );
}

export default function WikiArticle() {
  const [sparkix, coliseum, bloctech, techsol] = experience;

  return (
    <article id="about" className="rise wiki mx-auto max-w-5xl scroll-mt-40">
      <div className="flex items-center gap-3 border-b border-[var(--border)] pb-3">
        <WikiMark className="h-10 w-10 text-xl" />
        <div className="leading-tight">
          <div className="font-serif text-xl">Wiki</div>
          <div className="text-xs text-[var(--muted)]">The portfolio encyclopedia</div>
        </div>
      </div>
      <div className="mt-3 flex items-end justify-between border-b border-[var(--border)] text-sm">
        <div className="flex gap-4">
          <span className="border-b-2 border-[var(--text)] pb-2 font-medium">Article</span>
        </div>
        <div className="flex gap-4 text-[var(--muted)]">
          <span className="border-b-2 border-[var(--text)] pb-2 font-medium text-[var(--text)]">Read</span>
        </div>
      </div>
      <header className="border-b border-[var(--border)] pb-2 pt-4">
        <h1 className="font-serif text-[2.4rem] leading-tight">{profile.name}</h1>
        <p className="mt-1 text-sm text-[var(--muted)]">From Wiki, the portfolio encyclopedia</p>
      </header>

      <div className="mt-4 flex flex-col-reverse gap-6 lg:flex-row lg:items-start">
        <div className="min-w-0 flex-1 text-[1rem]">
          <p>
            <strong>{profile.name}</strong> is a full stack software engineer based in {profile.location}. Working professionally since{" "}
            {profile.careerStart}, he builds web and AI products with React, Next.js, Node.js and TypeScript, covering the frontend, APIs,
            data model, billing and cloud deployment. His recent work centres on AI products built with the OpenAI API, LangChain and
            LangGraph, including an AI voice receptionist<Ref name="Grace AI" /> and an AI research and capital intelligence platform
            <Ref name="Noair Lab" />, delivered for clients in Australia, Peru and beyond. He also built the backend of Monetiza
            <Ref name="Monetiza" />, a Peruvian fintech app with nearly 10,000 users.
          </p>

          {/* Contents */}
          <nav className="my-6 inline-block rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-5 py-4 text-sm">
            <div className="mb-2 text-center font-semibold">Contents</div>
            <ol className="space-y-1">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>
                    <span className="mr-2 text-[var(--muted)]">{i + 1}</span>
                    {s.title}
                  </a>
                  {s.subs && (
                    <ol className="ml-5 mt-1 space-y-1">
                      {s.subs.map((sub, j) => (
                        <li key={sub} className="text-[var(--muted)]">
                          <span className="mr-2">
                            {i + 1}.{j + 1}
                          </span>
                          {sub}
                        </li>
                      ))}
                    </ol>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <h2 id="education">Education</h2>
          <p>
            Noor earned a {profile.education.degree} from {profile.education.school} in {profile.education.year}. He began working as a
            MERN stack developer in {profile.careerStart}.
          </p>

          <h2 id="career">Career</h2>
          <h3>Early career (2021–2023)</h3>
          <p>
            Noor started at {techsol.company} as a {techsol.role} ({techsol.start} – {techsol.end}), where he built more than ten React
            dashboards and data visualization components for internal reporting and created reusable Node.js and Express.js modules that
            reduced redundant code by 40%.
          </p>
          <p>
            He then joined {bloctech.company} as a {bloctech.role} ({bloctech.start} – {bloctech.end}), contributing more than twelve
            MERN stack features to an e-commerce platform supporting over 10,000 monthly transactions. There he fixed backend performance
            issues, reducing server downtime by 25%, ran code reviews with ESLint and Prettier, and wrote Jest unit and integration tests
            that reached 75% coverage on core service modules.
          </p>
          <h3>Coliseum Soft (2023)</h3>
          <p>
            As a {coliseum.role} at {coliseum.company}, Noor delivered eight e-commerce features, including filtering, carts and order
            tracking, for a platform serving more than 5,000 active users. He resolved over twenty backend issues, improving uptime from 94%
            to 99.5% and reducing customer-reported errors by 60%.
          </p>
          <h3>Sparkix Technologies (2023–2026)</h3>
          <p>
            From {sparkix.start} to {sparkix.end}, Noor worked remotely as a {sparkix.role} at {sparkix.company}, building AI features
            with LangChain, LangGraph and the OpenAI API for client SaaS products including Grace AI<Ref name="Grace AI" />, Noair Lab
            <Ref name="Noair Lab" /> and Balosys<Ref name="Balosys" />. His React and Next.js interfaces increased user engagement by 20%
            and reduced average page load time by 35%. He built Stripe subscription flows with plan changes, cancellations and plan-based
            usage limits, introduced Redis caching that cut database query load by 30%, and deployed Dockerized applications to AWS EC2
            through GitHub Actions, cutting deployment time by 40%.
          </p>

          <h2 id="notable-projects">Notable projects</h2>
          <ul className="list-disc space-y-1.5 pl-6 leading-relaxed">
            {projects.map((p) => (
              <li key={p.name}>
                <strong>{p.name}</strong>
                <Ref name={p.name} /> — {p.subtitle.charAt(0).toLowerCase() + p.subtitle.slice(1)}. {p.points.join(" ")}
              </li>
            ))}
          </ul>

          <h2 id="technical-skills">Technical skills</h2>
          <table className="w-full border-collapse text-sm">
            <tbody>
              {skills.map((s) => (
                <tr key={s.group} className="border-b border-[var(--border)]">
                  <th className="w-40 py-2 pr-4 text-left align-top font-semibold">{s.group}</th>
                  <td className="py-2 text-[var(--muted)]">{s.items.join(" · ")}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2 id="approach">Approach to work</h2>
          <p>
            Noor describes himself as working best in small, senior teams, where he turns a product goal into architecture and ships it end
            to end while keeping clients informed. He works remotely and asynchronously with clients across time zones, and communicates in
            professional English.
          </p>

          <h2 id="external-links">External links</h2>
          <ul className="list-disc space-y-1 pl-6">
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                {profile.name} on LinkedIn
              </a>
            </li>
            {profile.github && (
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  {profile.name} on GitHub
                </a>
              </li>
            )}
          </ul>

          <h2 id="references">References</h2>
          <ol className="list-decimal space-y-1 pl-6 text-sm">
            {refs.map((r, i) => (
              <li key={r.name} id={`ref-${i + 1}`}>
                <a href={r.url} target="_blank" rel="noreferrer">
                  {r.name}
                </a>{" "}
                — {r.subtitle}. {r.url?.replace(/^https?:\/\//, "")}
              </li>
            ))}
          </ol>
        </div>

        {/* Infobox */}
        <aside className="w-full shrink-0 self-start rounded-lg border border-[var(--border)] bg-[var(--surface-2)] p-3 text-sm lg:w-[300px]">
          <div className="bg-[var(--surface)] py-2 text-center text-lg font-semibold">{profile.name}</div>
          <div className="flex justify-center py-4">
            <Avatar size={150} spin={false} />
          </div>
          <p className="pb-3 text-center text-xs text-[var(--muted)]">{profile.title}</p>
          <table className="w-full border-collapse">
            <tbody>
              {(
                [
                  ["Based in", profile.location],
                  ["Education", `${profile.education.school} (BSCS, ${profile.education.year})`],
                  ["Occupation", "Software engineer"],
                  ["Years active", "2021–present"],
                  ["Known for", "Monetiza, Grace AI, Vyral AI, Noair Lab"],
                  ["Languages", "English"],
                ] as const
              ).map(([k, v]) => (
                <tr key={k} className="border-t border-[var(--border)]">
                  <th className="w-[38%] py-1.5 pr-2 text-left align-top font-semibold">{k}</th>
                  <td className="py-1.5 align-top">{v}</td>
                </tr>
              ))}
              <tr className="border-t border-[var(--border)]">
                <th className="py-1.5 pr-2 text-left align-top font-semibold">Contact</th>
                <td className="py-1.5">
                  <a href={`mailto:${profile.email}`} className="break-all">
                    {profile.email}
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </aside>
      </div>
    </article>
  );
}
