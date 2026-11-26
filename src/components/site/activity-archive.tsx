import { useState } from "react";
import { activityYears } from "@/lib/activities-content";

export function ActivityArchive() {
  const [year, setYear] = useState(activityYears[0]?.year ?? "");
  const current = activityYears.find((y) => y.year === year) ?? activityYears[0];
  return (
    <section data-nav-label="All activities" className="activity-archive">
      <div className="platform-container">
        <p className="platform-kicker">FULL ACTIVITY ARCHIVE</p>
        <h2 className="activity-archive__title">Every programme, year by year.</h2>
        <div className="activity-archive__tabs" role="tablist" aria-label="Academic year">
          {activityYears.map((y) => (
            <button
              key={y.year}
              type="button"
              role="tab"
              aria-selected={y.year === year}
              className="activity-archive__tab"
              onClick={() => setYear(y.year)}
            >
              {y.year}
            </button>
          ))}
        </div>
        <div className="activity-archive__list">
          {current?.activities.map((a) => (
            <article key={a.title} className="activity-card">
              <div className="activity-card__meta">
                <span className="activity-card__type">{a.type}</span>
                <span>{a.date}</span>
              </div>
              <h3>{a.title}</h3>
              <ul className="activity-card__people">
                {a.people.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <ul className="activity-card__outcomes">
                {a.outcomes.map((o) => <li key={o}>{o}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
