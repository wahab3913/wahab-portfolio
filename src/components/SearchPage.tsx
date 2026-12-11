"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { experience, highlights, profile, projects, skills } from "@/data/profile";
import KnowledgePanel from "./KnowledgePanel";
import PeopleAlsoAsk from "./PeopleAlsoAsk";
import { CareerResult, ProjectResult } from "./Results";
import ThemeToggle from "./ThemeToggle";
import WikiArticle from "./WikiArticle";
import { BookIcon, CloseIcon, MailIcon, SearchIcon, SparkIcon } from "./Icons";
import Avatar from "./Avatar";
import CountUp from "./CountUp";
import Reveal from "./Reveal";
import ScrollProgress from "./ScrollProgress";
import WikiMark from "./WikiMark";

type Tab = "all" | "projects" | "experience" | "skills" | "about";
const TABS: { id: Tab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
];

const DEFAULT_QUERY = profile.name;
const SUGGESTIONS = ["AI", "Next.js", "Stripe", "LangChain", "MongoDB", "AWS"];

function matches(text: string, terms: string[]) {
  const t = text.toLowerCase();
  return terms.some((term) => t.includes(term));
}

export default function SearchPage() {
  const [tab, setTab] = useState<Tab>("all");
  const [typed, setTyped] = useState("");
  const [query, setQuery] = useState(DEFAULT_QUERY);
  const [draft, setDraft] = useState(DEFAULT_QUERY);
  const [typing, setTyping] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [bar, setBar] = useState({ left: 0, width: 0 });

  // Sliding underline under the active tab
  useEffect(() => {
    const place = () => {
      const el = tabRefs.current[tab];
      if (el) setBar({ left: el.offsetLeft + 8, width: el.offsetWidth - 16 });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [tab]);


  // Typewriter intro in the search box
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i++;
      setTyped(DEFAULT_QUERY.slice(0, i));
      if (i >= DEFAULT_QUERY.length) {
        clearInterval(id);
        setTimeout(() => setTyping(false), 250);
      }
    }, 70);
    return () => clearInterval(id);
  }, []);

  // Cursor spotlight on cards (mouse only)
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const onMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest?.(".spot") as HTMLElement | null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  // Open a tab from the URL hash (e.g. /#about)
  useEffect(() => {
    const h = window.location.hash.replace("#", "") as Tab;
    if (TABS.some((t) => t.id === h)) setTab(h);
  }, []);

  const terms = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || ["wahab", "noor", "wahab noor"].includes(q)) return null;
    return q.split(/\s+/).filter((w) => w.length > 1 && !["wahab", "noor"].includes(w));
  }, [query]);

  const filteredProjects = terms
    ? projects.filter((p) => matches([p.name, p.subtitle, p.tag, ...p.stack, ...p.points].join(" "), terms))
    : projects;
  const filteredJobs = terms
    ? experience.filter((j) => matches([j.role, j.company, j.place, ...j.points].join(" "), terms))
    : experience;
  const filteredSkills = terms
    ? skills.map((s) => ({ ...s, items: s.items.filter((i) => matches(i + " " + s.group, terms)) })).filter((s) => s.items.length)
    : skills;
  const total = filteredProjects.length + filteredJobs.length + filteredSkills.reduce((n, s) => n + s.items.length, 0);

  const go = (t: Tab) => {
    setTab(t);
    try {
      history.replaceState(null, "", t === "all" ? window.location.pathname : `#${t}`);
    } catch {}
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submit = (q: string) => {
    setDraft(q);
    setQuery(q);
    if (tab === "about") setTab("all");
  };

  const show = (t: Tab) => tab === "all" || tab === t;

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Soft moving colour behind the page */}
      <div aria-hidden className="dots pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px]" />
      <div aria-hidden className="aurora pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <span style={{ width: 520, height: 520, left: "-8%", top: "-12%", background: "#6d83ff" }} />
        <span style={{ width: 460, height: 460, right: "-6%", top: "8%", background: "#c084fc", animationDelay: "-6s" }} />
        <span style={{ width: 420, height: 420, left: "35%", bottom: "-18%", background: "#f472b6", animationDelay: "-12s" }} />
      </div>

      {/* ── Header ───────────────────────────── */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--bg)_78%,transparent)] backdrop-blur-xl">
        <ScrollProgress />
        <div className="mx-auto flex max-w-[1240px] items-center gap-4 px-4 pt-4 sm:gap-8 sm:px-6">
          <button onClick={() => { submit(DEFAULT_QUERY); go("all"); }} className="brand-gradient shrink-0 text-[1.65rem] font-bold tracking-tight" aria-label="Home">
            wahab<span className="hidden sm:inline">.noor</span>
          </button>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit(draft);
              inputRef.current?.blur();
            }}
            className="group flex min-w-0 flex-1 items-center gap-3 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 shadow-[0_1px_6px_rgba(32,33,36,0.08)] transition focus-within:shadow-[0_2px_12px_rgba(60,80,200,0.18)] hover:shadow-[0_2px_10px_rgba(32,33,36,0.14)] sm:max-w-[640px]"
          >
            {typing ? (
              <span className="flex-1 truncate text-[1rem]">
                {typed}
                <span className="caret ml-px inline-block h-5 w-[2px] translate-y-1 bg-[var(--link)]" />
              </span>
            ) : (
              <input
                ref={inputRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                aria-label="Search this portfolio"
                placeholder="Search projects, skills, experience…"
                className="min-w-0 flex-1 bg-transparent text-[1rem] outline-none placeholder:text-[var(--muted)]"
              />
            )}
            {!typing && draft && (
              <button type="button" onClick={() => { setDraft(""); inputRef.current?.focus(); }} aria-label="Clear search" className="text-[var(--muted)] hover:text-[var(--text)]">
                <CloseIcon className="h-5 w-5" />
              </button>
            )}
            <span className="h-6 w-px bg-[var(--border)]" />
            <button type="submit" aria-label="Search" className="text-[var(--link)]">
              <SearchIcon className="h-5 w-5" />
            </button>
          </form>

          <div className="ml-auto flex items-center gap-1">
            <ThemeToggle />
            <a
              href={`mailto:${profile.email}`}
              className="shine press hidden items-center gap-2 rounded-full bg-[var(--link)] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:brightness-110 dark:text-[#0d0f14] hover:shadow-[0_6px_20px_-6px_var(--link)] md:inline-flex"
            >
              <MailIcon className="h-4 w-4" /> Contact
            </a>
          </div>
        </div>

        <nav className="no-scrollbar relative mx-auto flex max-w-[1240px] gap-1 overflow-x-auto px-4 sm:px-6 lg:pl-[13rem]">
          <span
            aria-hidden
            className="absolute bottom-0 h-[3px] rounded-t-full bg-[var(--link)] transition-all duration-300 ease-out"
            style={{ left: bar.left, width: bar.width }}
          />
          {TABS.map((t) => (
            <button
              key={t.id}
              ref={(el) => {
                tabRefs.current[t.id] = el;
              }}
              onClick={() => go(t.id)}
              className={`relative shrink-0 px-3 pb-3 pt-3 text-sm font-medium transition ${
                tab === t.id ? "text-[var(--link)]" : "text-[var(--muted)] hover:text-[var(--text)]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      {/* ── Body ─────────────────────────────── */}
      <main className="mx-auto max-w-[1240px] px-4 pb-20 sm:px-6 lg:pl-[13rem]">
        {tab === "about" ? (
          <div className="tab-in pt-6" key="about">
            <WikiArticle />
          </div>
        ) : (
          <div key={tab + query} className="tab-in">
            <p className="pt-4 text-sm text-[var(--muted)]">
              {terms ? (
                <>
                  About {total} results for <span className="font-semibold text-[var(--text)]">“{query}”</span> in this portfolio
                </>
              ) : (
                <>
                  About {profile.experienceYears} years of results ({profile.projectsBuilt} projects · {experience.length} roles)
                </>
              )}
            </p>

            <div className="mt-5 grid gap-10 lg:grid-cols-[minmax(0,652px)_minmax(0,370px)] lg:gap-14">
              {/* Left column: results */}
              <div className="min-w-0 space-y-10">
                {terms && total === 0 && (
                  <div className="rise rounded-2xl border border-dashed border-[var(--border)] p-6">
                    <p>
                      Your search — <strong>{query}</strong> — did not match anything in this portfolio.
                    </p>
                    <p className="mt-3 text-sm text-[var(--muted)]">Try one of these:</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {SUGGESTIONS.map((s) => (
                        <button key={s} onClick={() => submit(s)} className="rounded-full border border-[var(--border)] px-3 py-1 text-sm hover:border-[var(--link)] hover:text-[var(--link)]">
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {tab === "all" && !terms && (
                  <>
                    {/* Featured snippet */}
                    <section className="rise glow-border rounded-2xl bg-[var(--surface)] p-6" style={{ animationDelay: "40ms" }}>
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                        <SparkIcon className="h-4 w-4 text-fuchsia-500" /> Overview
                      </div>
                      <h1 className="mt-3 text-[1.7rem] font-semibold leading-tight tracking-tight sm:text-[2rem]">
                        {"Hi, I'm".split(" ").map((w, i) => (
                          <span key={w} className="word mr-[0.25em]" style={{ "--i": i } as React.CSSProperties}>
                            {w}
                          </span>
                        ))}
                        <span className="word brand-gradient mr-[0.25em]" style={{ "--i": 2 } as React.CSSProperties}>
                          Wahab
                        </span>
                        <span className="word" style={{ "--i": 3 } as React.CSSProperties}>
                          <span className="wave" aria-hidden>
                            👋
                          </span>
                        </span>
                      </h1>
                      <p className="mt-3 text-[1.05rem] leading-relaxed">{profile.summary}</p>
                      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {highlights.map((h, i) => (
                          <div key={h.label} className="pop rounded-xl bg-[var(--surface-2)] p-3 transition duration-300 hover:-translate-y-1 hover:shadow-[0_10px_24px_-12px_rgba(79,107,255,0.45)]" style={{ "--i": i } as React.CSSProperties}>
                            <div className="text-2xl font-semibold tracking-tight">
                              <CountUp value={h.value} />
                            </div>
                            <div className="mt-0.5 text-xs leading-snug text-[var(--muted)]">{h.label}</div>
                          </div>
                        ))}
                      </div>
                      <button onClick={() => go("about")} className="press group/wiki mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--link)] hover:underline">
                        <BookIcon className="h-4 w-4 transition-transform duration-300 group-hover/wiki:-rotate-6 group-hover/wiki:scale-110" /> Read the full Wiki article
                        <span className="transition-transform duration-300 group-hover/wiki:translate-x-1" aria-hidden>→</span>
                      </button>
                    </section>
                  </>
                )}


                {tab === "all" && !terms && (
                  <Reveal delay={60} className="spot group/card lift -mx-4 rounded-2xl p-4">
                    <div className="flex items-center gap-3">
                      <WikiMark className="h-8 w-8 text-base" />
                      <div className="leading-tight">
                        <div className="text-sm font-medium">Wiki</div>
                        <div className="text-xs text-[var(--crumb)]">wiki › Wahab_Noor</div>
                      </div>
                    </div>
                    <div className="mt-2 flex gap-4">
                      <div className="min-w-0 flex-1">
                        <h3 className="text-xl leading-snug">
                          <button onClick={() => go("about")} className="text-left text-[var(--link)] hover:underline">
                            {profile.name} – Wiki
                          </button>
                        </h3>
                        <p className="mt-1 text-[0.95rem] leading-relaxed text-[var(--muted)]">
                          <span className="font-medium text-[var(--text)]">{profile.name}</span> is a full stack software engineer based in{" "}
                          {profile.location}. Working professionally since {profile.careerStart}, he builds web and AI products with React,
                          Next.js, Node.js and TypeScript…
                        </p>
                        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                          <span>
                            <span className="text-[var(--muted)]">Education:</span> GCUF (BSCS, {profile.education.year})
                          </span>
                          <span>
                            <span className="text-[var(--muted)]">Years active:</span> 2021–present
                          </span>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-x-4 text-sm">
                          {["Career", "Notable projects", "Technical skills"].map((l) => (
                            <button key={l} onClick={() => go("about")} className="text-[var(--link)] hover:underline">
                              {l}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="hidden shrink-0 sm:block">
                        <div className="h-[92px] w-[92px] overflow-hidden rounded-xl border border-[var(--border)]">
                          {profile.photo ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={profile.photo} alt="" className="h-full w-full object-cover transition duration-500 group-hover/card:scale-110" />
                          ) : (
                            <Avatar size={92} spin={false} />
                          )}
                        </div>
                      </div>
                    </div>
                  </Reveal>
                )}

                {show("projects") && filteredProjects.length > 0 && (
                  <section id="projects" className="space-y-8">
                    {!terms && (
                      <Reveal className="flex flex-wrap items-baseline justify-between gap-x-3">
                        <h2 className="text-xl font-semibold tracking-tight">Selected projects</h2>
                        <span className="text-sm text-[var(--muted)]">
                          Top {projects.length} of {profile.projectsBuilt} projects
                        </span>
                      </Reveal>
                    )}
                    {terms && tab !== "all" && <h2 className="text-xl font-semibold tracking-tight">Projects</h2>}
                    {filteredProjects.map((p, i) => (
                      <ProjectResult key={p.name} p={p} index={projects.indexOf(p)} delay={i < 2 ? 120 + i * 90 : 0} />
                    ))}
                  </section>
                )}

                {tab === "all" && !terms && <PeopleAlsoAsk delay={420} />}

                {show("experience") && filteredJobs.length > 0 && <CareerResult jobs={filteredJobs} delay={tab === "all" ? 480 : 60} />}

                {show("skills") && filteredSkills.length > 0 && (
                  <Reveal as="section" id="skills">
                    <h2 className="text-xl font-semibold tracking-tight">Skills</h2>
                    <div className="mt-4 space-y-4">
                      {filteredSkills.map((s) => (
                        <div key={s.group}>
                          <div className="text-sm font-semibold">{s.group}</div>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {s.items.map((i, n) => (
                              <button
                                key={i}
                                onClick={() => submit(i)}
                                style={{ "--i": n } as React.CSSProperties}
                                className="chip press rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-sm hover:border-[var(--link)] hover:bg-[color-mix(in_srgb,var(--link)_8%,var(--surface))] hover:text-[var(--link)]"
                              >
                                {i}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </Reveal>
                )}

              </div>

              {/* Right column: knowledge panel */}
              <div className="lg:sticky lg:top-36 lg:self-start">
                <KnowledgePanel onOpenAbout={() => go("about")} />
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-[var(--border)] bg-[var(--surface-2)]">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-2 px-4 py-5 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>{profile.location}</span>
          <span>
            © {new Date().getFullYear()} {profile.name} · Built with Next.js · Hosted on Vercel
          </span>
        </div>
      </footer>
    </div>
  );
}
