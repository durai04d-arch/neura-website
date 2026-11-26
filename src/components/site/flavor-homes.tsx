import { Link } from "@tanstack/react-router";
import { useState } from "react";

import { courses } from "@/lib/courses";
import { activityYears } from "@/lib/activities-content";
import {
  platformActivities,
  platformCollaborators,
  platformExcellenceCards,
  platformLeadership,
  platformProjects,
  platformTechnologyCards,
} from "@/lib/platform-content";
import { ActivityArchive } from "./activity-archive";

const allActivities = activityYears.flatMap((y) => y.activities.map((a) => ({ ...a, year: y.year })));
const totalLessons = courses.reduce((n, c) => n + c.lessons.length, 0);
const workshops = allActivities.filter((a) => /workshop/i.test(a.type)).length;

/* ---------------- Palo Alto: engineer-first command console ---------------- */
export function PaloAltoHome() {
  const [tab, setTab] = useState(0);
  const tech = platformTechnologyCards[tab] ?? platformTechnologyCards[0]!;
  return (
    <main className="pa">
      <section className="pa-hero" data-nav-label="Overview">
        <div className="pa-wrap pa-hero__grid">
          <div>
            <p className="pa-tag">[ LIVE ] NeuraAI Centre of Excellence // Since 17.02.2022</p>
            <h1>Precision AI. <span>Deployed at the edge.</span></h1>
            <p className="pa-lead">{platformLeadership.vision}</p>
            <div className="pa-actions">
              <Link to="/courses" className="pa-btn pa-btn--solid">Start learning →</Link>
              <Link to="/research" className="pa-btn">View architecture</Link>
            </div>
          </div>
          <pre className="pa-terminal" aria-label="System status">
{`$ neura status --all
> centre ........ ONLINE
> courses ....... ${courses.length} active
> lessons ....... ${totalLessons} modules
> programmes .... ${allActivities.length} delivered
> hardware ...... Jetson Nano / ESP8266 / UNO
> status ........ [SECURE] ready`}
          </pre>
        </div>
        <div className="pa-wrap pa-metrics">
          {[["Courses", courses.length], ["Lessons", totalLessons], ["Programmes", allActivities.length], ["Workshops", workshops]].map(([k, v]) => (
            <div key={k}><b>{String(v).padStart(2, "0")}</b><span>{k}</span></div>
          ))}
        </div>
      </section>

      <section className="pa-section" data-nav-label="Stack">
        <div className="pa-wrap">
          <p className="pa-tag">01 // Technology stack</p>
          <h2>Select a layer.</h2>
          <div className="pa-stack">
            <div role="tablist" className="pa-stack__tabs">
              {platformTechnologyCards.map((t, i) => (
                <button key={t.title} role="tab" aria-selected={i === tab} onClick={() => setTab(i)}>
                  <span>0{i + 1}</span> {t.title}
                </button>
              ))}
            </div>
            <div className="pa-stack__panel">
              <tech.icon aria-hidden className="pa-stack__icon" />
              <h3>{tech.title}</h3>
              <p>{tech.description}</p>
              <ul>
                {courses.slice(0, 3).map((c) => <li key={c.id}>› {c.title} — {c.duration}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="pa-section pa-section--line" data-nav-label="Operations log">
        <div className="pa-wrap">
          <p className="pa-tag">02 // Operations log</p>
          <h2>Every programme, on record.</h2>
          <div className="pa-table-wrap">
            <table className="pa-table">
              <thead><tr><th>Year</th><th>Type</th><th>Programme</th><th>Date</th></tr></thead>
              <tbody>
                {allActivities.map((a) => (
                  <tr key={a.title + a.date}><td>{a.year}</td><td>{a.type}</td><td>{a.title}</td><td>{a.date}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="pa-section" data-nav-label="Field units">
        <div className="pa-wrap pa-grid3">
          {platformProjects.map((p) => (
            <figure key={p.label} className="pa-card">
              <img src={p.image} alt={p.alt} loading="lazy" />
              <figcaption><span>UNIT-{p.number}</span>{p.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="pa-cta" data-nav-label="Contact">
        <div className="pa-wrap">
          <h2>Talk to an engineer.</h2>
          <Link to="/contact" className="pa-btn pa-btn--solid">Request a technical briefing →</Link>
        </div>
      </section>
    </main>
  );
}

/* ---------------- Salesforce: persona-driven enterprise cloud ---------------- */
const personas = [
  { id: "Students", title: "Build skills employers hire for.", points: ["Five guided courses with video lessons", "Coding playground in the browser", "Capstone project and verified certificate"], to: "/courses" as const, cta: "Explore courses" },
  { id: "Faculty", title: "Bring industry AI into your classroom.", points: ["Faculty development programmes", "Ready lab exercises on Jetson & Arduino", "Mentorship from industry experts"], to: "/programs" as const, cta: "See programmes" },
  { id: "Industry", title: "Partner on real-world AI products.", points: ["Sponsored internships and hiring", "Co-developed prototypes", "Workshops with your engineers"], to: "/contact" as const, cta: "Contact partnerships" },
];

export function SalesforceHome() {
  const [p, setP] = useState(0);
  const persona = personas[p] ?? personas[0]!;
  return (
    <main className="sf">
      <section className="sf-hero" data-nav-label="Welcome">
        <div className="sf-wrap sf-hero__grid">
          <div>
            <span className="sf-badge">☁ NeuraAI Learning Cloud</span>
            <h1>The AI learning platform built for everyone.</h1>
            <p>{platformLeadership.vision}</p>
            <div className="sf-actions">
              <Link to="/auth" className="sf-btn sf-btn--solid">Start for free</Link>
              <Link to="/contact" className="sf-btn">Request a demo</Link>
            </div>
          </div>
          <div className="sf-hero__art">
            <img src={platformActivities[0]!.image} alt={platformActivities[0]!.alt} />
            <div className="sf-float sf-float--a"><b>{courses.length}</b> courses</div>
            <div className="sf-float sf-float--b"><b>{totalLessons}</b> lessons</div>
          </div>
        </div>
      </section>

      <section className="sf-logos" aria-label="Collaborators" data-nav-label="Trusted by">
        <p>Trusted by leaders from</p>
        <div className="sf-marquee"><div>
          {[...platformCollaborators, ...platformCollaborators].map((c, i) => <span key={i}>{c.organization}</span>)}
        </div></div>
      </section>

      <section className="sf-section" data-nav-label="By role">
        <div className="sf-wrap">
          <h2 className="sf-center">What brings you to NeuraAI?</h2>
          <div className="sf-tabs" role="tablist">
            {personas.map((x, i) => (
              <button key={x.id} role="tab" aria-selected={i === p} onClick={() => setP(i)}>{x.id}</button>
            ))}
          </div>
          <div className="sf-persona">
            <div>
              <h3>{persona.title}</h3>
              <ul>{persona.points.map((pt) => <li key={pt}>✓ {pt}</li>)}</ul>
              <Link to={persona.to} className="sf-btn sf-btn--solid">{persona.cta}</Link>
            </div>
            <img src={platformProjects[p]?.image} alt={platformProjects[p]?.alt ?? ""} />
          </div>
        </div>
      </section>

      <section className="sf-section sf-section--tint" data-nav-label="Products">
        <div className="sf-wrap">
          <h2 className="sf-center">One platform. Every capability.</h2>
          <div className="sf-cards">
            {platformExcellenceCards.map((c) => (
              <article key={c.title} className="sf-card"><c.icon aria-hidden /><h3>{c.title}</h3><p>{c.description}</p></article>
            ))}
          </div>
        </div>
      </section>

      <ActivityArchive />

      <section className="sf-cta" data-nav-label="Get started">
        <div className="sf-wrap sf-center">
          <h2>Ready to see NeuraAI in action?</h2>
          <div className="sf-actions sf-actions--center">
            <Link to="/auth" className="sf-btn sf-btn--light">Start learning</Link>
            <Link to="/contact" className="sf-btn sf-btn--ghost">Contact sales</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ---------------- Bangalore Tech: cohort & accelerator launchpad ---------------- */
export function BangaloreHome() {
  const upcoming = courses.slice(0, 4);
  return (
    <main className="bt">
      <section className="bt-hero" data-nav-label="Launchpad">
        <div className="bt-wrap">
          <span className="bt-pill">● Next cohort open · Applications live</span>
          <h1>Build. Ship. <em>Get hired.</em></h1>
          <p>The NeuraAI launchpad turns students into AI & IoT makers through cohorts, hackathons and real hardware.</p>
          <div className="bt-actions">
            <Link to="/auth" className="bt-btn bt-btn--solid">Apply to cohort →</Link>
            <Link to="/contact" className="bt-btn">Book a lab tour</Link>
          </div>
          <div className="bt-counters">
            {[[allActivities.length + "+", "Programmes run"], [workshops + "+", "Workshops"], [platformCollaborators.length + "", "Industry mentors"], ["4", "Years of impact"]].map(([v, k]) => (
              <div key={k}><b>{v}</b><span>{k}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="bt-section" data-nav-label="Cohorts">
        <div className="bt-wrap">
          <h2>Upcoming cohorts</h2>
          <div className="bt-cohorts">
            {upcoming.map((c, i) => (
              <article key={c.id} className="bt-cohort">
                <span className="bt-cohort__no">Cohort {String(i + 1).padStart(2, "0")}</span>
                <h3>{c.title}</h3>
                <p>{c.description}</p>
                <div className="bt-cohort__meta"><span>{c.duration}</span><span>{c.lessons.length} lessons</span></div>
                <div className="bt-meter" aria-label="Seats filled"><i style={{ width: `${55 + i * 10}%` }} /></div>
                <Link to="/courses/$courseId" params={{ courseId: c.id }} className="bt-link">Reserve seat →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bt-section bt-section--dark" data-nav-label="Journey">
        <div className="bt-wrap">
          <h2>Our journey so far</h2>
          <ol className="bt-journey">
            {platformActivities.map((a) => (
              <li key={a.year}><img src={a.image} alt={a.alt} loading="lazy" /><b>{a.year}</b><p>{a.description}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bt-section" data-nav-label="Mentors">
        <div className="bt-wrap">
          <h2>Meet the mentors</h2>
          <div className="bt-mentors">
            <article className="bt-mentor bt-mentor--lead">
              <img src={platformLeadership.photo} alt={platformLeadership.name} />
              <div><h3>{platformLeadership.name}</h3><p>{platformLeadership.role}</p></div>
            </article>
            {platformCollaborators.map((c) => (
              <article key={c.name} className="bt-mentor">
                <span className="bt-avatar">{c.name.replace(/^(Dr|Mr)\.\s*/, "").slice(0, 1)}</span>
                <div><h3>{c.name}</h3><p>{c.organization}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ActivityArchive />

      <section className="bt-cta" data-nav-label="Apply">
        <div className="bt-wrap">
          <h2>Your build starts this semester.</h2>
          <Link to="/auth" className="bt-btn bt-btn--solid">Apply now →</Link>
        </div>
      </section>
    </main>
  );
}
