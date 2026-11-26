import { useEffect, useRef, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Cpu, Send, Sparkles } from "lucide-react";

import neuraLogo from "@/assets/neura-logo.png.asset.json";
import platformHeroImage from "@/assets/platform-hero.jpg";
import { SectionNav } from "@/components/site/section-nav";
import { SiteHeader } from "@/components/site/site-frame";
import { Button } from "@/components/ui/button";
import { platformFooterLinks } from "@/lib/platform-content";
import {
  analyticsPreview,
  tutorPreviewMessages,
  type ShowcaseAction,
  type ShowcasePageDefinition,
  type ShowcaseSection,
  type ShowcaseTitle,
  type ShowcaseVisual,
} from "@/lib/showcase-content";

function useScrollReveal() {
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const items = page.querySelectorAll<HTMLElement>("[data-platform-reveal]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    page.classList.add("platform-motion-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -48px 0px", threshold: 0.12 },
    );
    items.forEach((item) => observer.observe(item));
    return () => {
      observer.disconnect();
      page.classList.remove("platform-motion-ready");
    };
  }, []);

  return pageRef;
}

function Title({ title }: { title: ShowcaseTitle }) {
  return <>{title[0]} <span>{title[1]}</span></>;
}

function Actions({ actions }: { actions: readonly [ShowcaseAction, ShowcaseAction] }) {
  return (
    <>
      <Button asChild size="sm" className="platform-button platform-button--solid">
        <Link to={actions[0].to}>{actions[0].label} <ArrowRight aria-hidden="true" /></Link>
      </Button>
      <Button asChild size="sm" variant="outline" className="platform-button platform-button--outline">
        <Link to={actions[1].to}>{actions[1].label}</Link>
      </Button>
    </>
  );
}

function HeroVisual({ visual }: { visual: ShowcaseVisual }) {
  if (visual.kind === "image") return null;

  if (visual.kind === "stack") {
    return (
      <ol className="showcase-stack" aria-label="Program levels">
        {visual.layers.map(({ label, icon: Icon }, index) => (
          <li key={label} style={{ "--layer": index } as CSSProperties}>
            <Icon aria-hidden="true" />
            <span>{label}</span>
          </li>
        ))}
      </ol>
    );
  }

  const step = 360 / visual.nodes.length;
  return (
    <div className="showcase-orbit" aria-hidden="true">
      <span className="platform-hero__orbit platform-hero__orbit--one" />
      <span className="platform-hero__orbit platform-hero__orbit--two" />
      <span className="platform-hero__orbit platform-hero__orbit--three" />
      {visual.nodes.map(({ label, icon: Icon }, index) => (
        <span
          key={label}
          className="showcase-orbit__node"
          style={{ "--start": `${Math.round(index * step - 90)}deg` } as CSSProperties}
        >
          <Icon />
          {label}
        </span>
      ))}
      <span className="showcase-orbit__core">
        <Cpu />
        {visual.center}
      </span>
    </div>
  );
}

function SectionBody({ section }: { section: ShowcaseSection }) {
  switch (section.kind) {
    case "cards":
      return (
        <div className="showcase-grid" style={{ "--cols": section.columns } as CSSProperties}>
          {section.items.map(({ icon: Icon, title, description, tags, points }) => (
            <article className="showcase-card" key={title} data-platform-reveal>
              <span className="showcase-icon"><Icon aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
              {points && (
                <ul className="showcase-points">
                  {points.map((point) => <li key={point}><Check aria-hidden="true" />{point}</li>)}
                </ul>
              )}
              {tags && <ul className="showcase-tags">{tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>}
            </article>
          ))}
        </div>
      );

    case "steps":
      return (
        <ol className="showcase-steps" style={{ "--cols": section.items.length } as CSSProperties}>
          {section.items.map(({ icon: Icon, title, description }, index) => (
            <li key={title} data-platform-reveal>
              <span className="showcase-steps__marker"><Icon aria-hidden="true" /></span>
              <span className="showcase-steps__number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      );

    case "media":
      return (
        <div className="showcase-grid" style={{ "--cols": section.columns } as CSSProperties}>
          {section.items.map(({ image, alt, title, description, badge, meta, tags }) => (
            <Link className="showcase-media" key={title} to={section.to} data-platform-reveal>
              <span className="showcase-media__frame">
                <img src={image} alt={alt} loading="lazy" />
                {badge && <span className="showcase-media__badge">{badge}</span>}
              </span>
              <span className="showcase-media__body">
                {tags && <span className="showcase-tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</span>}
                <strong>{title}</strong>
                {description && <span className="showcase-media__text">{description}</span>}
                {meta && <span className="showcase-media__meta">{meta.map((item) => <span key={item}>{item}</span>)}</span>}
              </span>
            </Link>
          ))}
        </div>
      );

    case "stats":
      return (
        <dl className="showcase-stats">
          {section.items.map(({ icon: Icon, value, label }) => (
            <div key={label} data-platform-reveal>
              <Icon aria-hidden="true" />
              <dd>{value}</dd>
              <dt>{label}</dt>
            </div>
          ))}
        </dl>
      );

    case "chips":
      return (
        <ul className="showcase-chips">
          {section.items.map(({ icon: Icon, label }) => (
            <li key={label} data-platform-reveal><Icon aria-hidden="true" />{label}</li>
          ))}
        </ul>
      );

    case "tutor":
      return (
        <div className="showcase-split">
          <ul className="showcase-points showcase-points--large" data-platform-reveal>
            {section.points.map((point) => <li key={point}><Check aria-hidden="true" />{point}</li>)}
          </ul>
          <div className="showcase-chat" data-platform-reveal aria-label="AI Tutor conversation preview">
            <header><Sparkles aria-hidden="true" /> NEURA AI Tutor <span>Preview</span></header>
            <div className="showcase-chat__messages">
              {tutorPreviewMessages.map(({ from, text }) => (
                <p key={text} className={`showcase-chat__bubble showcase-chat__bubble--${from}`}>{text}</p>
              ))}
            </div>
            <footer><span>Ask about this lesson…</span><Send aria-hidden="true" /></footer>
          </div>
        </div>
      );

    case "analytics":
      return (
        <div className="showcase-dashboard" data-platform-reveal aria-label="Sample learning dashboard">
          <p className="showcase-dashboard__note">Sample view</p>
          <dl className="showcase-dashboard__tiles">
            {analyticsPreview.tiles.map(({ label, value }) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <div className="showcase-dashboard__panels">
            <div>
              <h3>Weekly activity</h3>
              <div className="showcase-bars">
                {analyticsPreview.week.map(({ day, value }) => (
                  <span key={day} style={{ "--value": `${value}%` } as CSSProperties}><i />{day}</span>
                ))}
              </div>
            </div>
            <div>
              <h3>Course progress</h3>
              <ul className="showcase-progress">
                {analyticsPreview.courses.map(({ title, progress }) => (
                  <li key={title}>
                    <span>{title}<b>{progress}%</b></span>
                    <i style={{ "--value": `${progress}%` } as CSSProperties} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      );

    case "architecture":
      return (
        <ol className="showcase-tiers">
          {section.tiers.map(({ label, items }) => (
            <li key={label} data-platform-reveal>
              <strong>{label}</strong>
              <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </li>
          ))}
        </ol>
      );
  }
}

const toneClass = {
  dark: "platform-dark-section",
  raised: "platform-dark-section showcase-raised",
  light: "platform-light-section",
} as const;

export function ShowcasePage({ page }: { page: ShowcasePageDefinition }) {
  const pageRef = useScrollReveal();
  const { hero, sections, closing } = page;
  const heroImage = hero.visual.kind === "image" ? hero.visual.image : null;

  return (
    <div className="site-shell">
      <SiteHeader />
      <main ref={pageRef} className="platform-page showcase-page">
        <SectionNav />
        <section data-nav-label="Overview" className={`showcase-hero platform-dark-section${heroImage ? " showcase-hero--image" : ""}`}>
          {heroImage && (
            <>
              <img className="platform-hero__image" src={heroImage} alt="" />
              <div className="platform-hero__shade" aria-hidden="true" />
            </>
          )}
          <div className="platform-container showcase-hero__grid">
            <div data-platform-reveal>
              <p className="platform-kicker"><span /> {hero.kicker}</p>
              <h1 className="showcase-hero__title"><Title title={hero.title} /></h1>
              <p className="showcase-hero__description">{hero.description}</p>
              {hero.bullets && (
                <ul className="showcase-points">
                  {hero.bullets.map((bullet) => <li key={bullet}><Check aria-hidden="true" />{bullet}</li>)}
                </ul>
              )}
              <div className="platform-hero__actions"><Actions actions={hero.actions} /></div>
            </div>
            <HeroVisual visual={hero.visual} />
          </div>
        </section>

        {sections.map((section) => (
          <section key={section.kicker} data-nav-label={section.kicker.replace(/^\d+\s*\/\s*/, "")} className={`showcase-section ${toneClass[section.tone]}`}>
            <div className="platform-container">
              <header className="platform-section-intro" data-platform-reveal>
                <div>
                  <p className="platform-kicker">{section.kicker}</p>
                  <h2><Title title={section.title} /></h2>
                </div>
                <div className="showcase-section__aside">
                  {section.summary && <p className="platform-section-summary">{section.summary}</p>}
                  {section.kind === "media" && section.link && (
                    <Link className="platform-text-link" to={section.link.to}>
                      {section.link.label} <ArrowRight aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </header>
              <SectionBody section={section} />
            </div>
          </section>
        ))}

        <section data-nav-label={closing.kicker} className="platform-next platform-dark-section">
          <img className="platform-next__image" src={platformHeroImage} alt="" />
          <div className="platform-next__shade" aria-hidden="true" />
          <div className="platform-container platform-next__inner">
            <div data-platform-reveal>
              <p className="platform-kicker">{closing.kicker}</p>
              <h2>{closing.title}</h2>
              <p>{closing.description}</p>
            </div>
            <div className="platform-next__actions" data-platform-reveal><Actions actions={closing.actions} /></div>
          </div>
        </section>

        <footer className="platform-footer">
          <div className="platform-container platform-footer__inner">
            <Link to="/" className="platform-footer__brand" aria-label="NEURA home">
              <img src={neuraLogo.url} alt="NEURA — Startup for AI" />
            </Link>
            <nav className="platform-footer__links" aria-label="NEURA pages">
              {platformFooterLinks.map(({ label, to }) => <Link key={label} to={to}>{label}</Link>)}
            </nav>
            <p>© {new Date().getFullYear()} NEURA AI. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
