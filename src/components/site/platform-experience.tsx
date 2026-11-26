import { ActivityArchive } from "./activity-archive";
import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Cpu } from "lucide-react";

import neuraLogo from "@/assets/neura-logo.webp";
import platformHeroImage from "@/assets/platform-hero.jpg";
import { SectionNav } from "@/components/site/section-nav";
import { Button } from "@/components/ui/button";
import {
  platformAboutCards,
  platformActivities,
  platformCollaborators,
  platformContactLink,
  platformExcellenceCards,
  platformFooterLinks,
  platformHeroTitle,
  platformInnovationImage,
  platformInnovationLink,
  platformLeadership,
  platformPageIntro,
  platformProjects,
  platformProjectsLink,
  platformStudentLink,
  platformTechnologyCards,
} from "@/lib/platform-content";

export function PlatformExperience() {
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const revealItems = page.querySelectorAll<HTMLElement>("[data-platform-reveal]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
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
      { rootMargin: "0px 0px -48px 0px", threshold: 0.14 },
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => {
      observer.disconnect();
      page.classList.remove("platform-motion-ready");
    };
  }, []);

  return (
    <main ref={pageRef} className="platform-page">
      <SectionNav />
      <section data-nav-label="Overview" className="platform-hero" aria-labelledby="platform-hero-title">
        <img className="platform-hero__image" src={platformHeroImage} alt="" />
        <div className="platform-hero__shade" aria-hidden="true" />
        <div className="platform-hero__orbits" aria-hidden="true">
          <span className="platform-hero__orbit platform-hero__orbit--one" />
          <span className="platform-hero__orbit platform-hero__orbit--two" />
          <span className="platform-hero__orbit platform-hero__orbit--three" />
          <span className="platform-hero__satellite platform-hero__satellite--ai">AI</span>
          <span className="platform-hero__satellite platform-hero__satellite--data">DATA</span>
          <span className="platform-hero__satellite platform-hero__satellite--ml">ML</span>
          <span className="platform-hero__satellite platform-hero__satellite--edge">EDGE</span>
          <span className="platform-hero__satellite platform-hero__satellite--iot">IOT</span>
          <span className="platform-hero__processor"><Cpu /></span>
        </div>
        <div className="platform-container platform-hero__inner">
          <div className="platform-hero__copy" data-platform-reveal>
            <p className="platform-kicker"><span /> NEURAAI / CENTRE OF EXCELLENCE</p>
            <h1 id="platform-hero-title" className="platform-hero__title">
              <span>{platformHeroTitle[0]}</span>
              <span>{platformHeroTitle[1]}</span>
            </h1>
            <p className="platform-hero__description">{platformPageIntro.description}</p>
            <div className="platform-hero__actions">
              <Button asChild size="sm" className="platform-button platform-button--solid">
                <Link to="/about">Discover NEURA <ArrowRight aria-hidden="true" /></Link>
              </Button>
              <Button asChild size="sm" variant="outline" className="platform-button platform-button--outline">
                <Link to={platformContactLink}>Partner with us</Link>
              </Button>
            </div>
            <a className="platform-scroll" href="#platform-about">
              <span>Scroll to explore</span>
              <ArrowDown aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section id="platform-about" data-nav-label="About" className="platform-about platform-dark-section">
        <div className="platform-container">
          <header className="platform-section-intro platform-section-intro--dark" data-platform-reveal>
            <div>
              <p className="platform-kicker">01 / ABOUT NEURA</p>
              <h2>From curiosity<br />to capability.</h2>
            </div>
            <p className="platform-section-summary">
              NeuraAI Solutions Private Limited advances practical skills in Artificial Intelligence,
              Machine Learning and Internet of Things. Our Centre of Excellence connects academic
              learning with industry requirements through training, research, projects, internships
              and workshops.
            </p>
          </header>
          <div className="platform-card-grid platform-card-grid--dark">
            {platformAboutCards.map(({ number, title, description, icon: Icon }) => (
              <article className="platform-info-card" key={title} data-platform-reveal>
                <div className="platform-info-card__top"><span>{number}</span><Icon aria-hidden="true" /></div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section data-nav-label="Technology" className="platform-technology platform-dark-section">
        <div className="platform-technology__stripes" aria-hidden="true" />
        <div className="platform-container platform-technology__inner">
          <header className="platform-section-intro platform-section-intro--dark" data-platform-reveal>
            <div>
              <p className="platform-kicker">02 / TECHNOLOGY PLATFORMS</p>
              <h2>The stack behind<br />the <span>next idea.</span></h2>
            </div>
            <p className="platform-section-summary">
              Explore the systems, devices and disciplines that make intelligent products possible.
            </p>
          </header>
          <div className="platform-card-grid platform-card-grid--technology">
            {platformTechnologyCards.map(({ title, description, icon: Icon }) => (
              <article className="platform-tech-card" key={title} data-platform-reveal>
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section data-nav-label="Excellence" className="platform-excellence platform-light-section">
        <div className="platform-container">
          <header className="platform-section-intro platform-section-intro--light" data-platform-reveal>
            <div>
              <p className="platform-kicker">03 / CENTRE OF EXCELLENCE</p>
              <h2>A place to make<br />the future tangible.</h2>
            </div>
            <p className="platform-section-summary">
              Industry experts, exclusive laboratories, faculty development programmes, global
              certifications and academic projects come together to create a richer learning environment.
            </p>
          </header>
          <div className="platform-card-grid platform-card-grid--light">
            {platformExcellenceCards.map(({ title, description, icon: Icon }) => (
              <article className="platform-excellence-card" key={title} data-platform-reveal>
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
                <ArrowRight className="platform-excellence-card__arrow" aria-hidden="true" />
              </article>
            ))}
          </div>
          <div className="platform-leadership" data-platform-reveal>
            <figure className="platform-leadership__person">
              <img src={platformLeadership.photo} alt={`Portrait of ${platformLeadership.name}`} />
              <figcaption>
                <strong>{platformLeadership.name}</strong>
                <span>{platformLeadership.role}</span>
              </figcaption>
            </figure>
            <div className="platform-leadership__copy">
              <h3>Vision</h3>
              <p>{platformLeadership.vision}</p>
              <h3>Mission</h3>
              <ol>
                {platformLeadership.mission.map((item) => <li key={item}>{item}</li>)}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section data-nav-label="Innovation" className="platform-innovation platform-dark-section">
        <div className="platform-container platform-innovation__inner">
          <div className="platform-innovation__copy" data-platform-reveal>
            <p className="platform-kicker">04 / AI &amp; INNOVATION</p>
            <h2>Build what<br />has not been built.</h2>
            <p>
              Students are motivated to identify real-world problems, prototype intelligent devices
              and explore AI applications that support human lives.
            </p>
            <Link className="platform-text-link" to={platformInnovationLink}>
              Explore innovation <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <img
            className="platform-innovation__image"
            src={platformInnovationImage}
            alt="Students building an Arduino circuit with a display"
            data-platform-reveal
          />
        </div>
      </section>

      <section data-nav-label="Industry" className="platform-collaboration platform-dark-section">
        <div className="platform-container platform-collaboration__inner">
          <div className="platform-collaboration__copy" data-platform-reveal>
            <p className="platform-kicker">05 / INDUSTRY COLLABORATION</p>
            <h2>Learning gets stronger<br />when ideas travel.</h2>
            <p>Resource persons and industry partners help students understand expectations beyond the classroom.</p>
          </div>
          <ul className="platform-collaborator-list">
            {platformCollaborators.map(({ name, organization }) => (
              <li key={name} data-platform-reveal>
                <strong>{name}</strong>
                <span>{organization}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-nav-label="Events" className="platform-timeline platform-light-section">
        <div className="platform-container">
          <header className="platform-timeline__heading" data-platform-reveal>
            <p className="platform-kicker">06 / ACTIVITIES &amp; EVENTS</p>
            <h2>A timeline of making.</h2>
          </header>
          <ol className="platform-timeline__list">
            {platformActivities.map(({ year, description, image, alt }) => (
              <li key={year} data-platform-reveal>
                <span className="platform-timeline__dot" aria-hidden="true" />
                <img className="platform-timeline__photo" src={image} alt={alt} loading="lazy" />
                <h3>{year}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ActivityArchive />

      <section data-nav-label="Gallery" className="platform-gallery platform-dark-section">
        <div className="platform-container">
          <header className="platform-gallery__heading" data-platform-reveal>
            <div>
              <p className="platform-kicker">07 / GALLERY</p>
              <h2>Work that leaves the lab.</h2>
            </div>
            <Link className="platform-text-link" to={platformProjectsLink}>
              View projects <ArrowRight aria-hidden="true" />
            </Link>
          </header>
          <div className="platform-gallery__grid">
            {platformProjects.map(({ image, alt, label, number, className }) => (
              <Link
                key={number}
                className={`platform-gallery__item ${className}`}
                to={platformProjectsLink}
                aria-label={`${label}, project ${number}`}
                data-platform-reveal
              >
                <img src={image} alt={alt} />
                <span className="platform-gallery__caption">{label} / {number}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section data-nav-label="Get started" className="platform-next platform-dark-section">
        <img className="platform-next__image" src={platformHeroImage} alt="" />
        <div className="platform-next__shade" aria-hidden="true" />
        <div className="platform-container platform-next__inner">
          <div data-platform-reveal>
            <p className="platform-kicker">08 / KEEP MOVING</p>
            <h2>{platformPageIntro.closingTitle}</h2>
            <p>{platformPageIntro.closingDescription}</p>
          </div>
          <div className="platform-next__actions" data-platform-reveal>
            <Button asChild size="sm" className="platform-button platform-button--solid">
              <Link to={platformStudentLink}>Open Student Portal <ArrowRight aria-hidden="true" /></Link>
            </Button>
            <Button asChild size="sm" variant="outline" className="platform-button platform-button--outline">
              <Link to={platformContactLink}>Build with us</Link>
            </Button>
          </div>
        </div>
      </section>

      <footer className="platform-footer">
        <div className="platform-container platform-footer__inner">
          <Link to="/" className="platform-footer__brand" aria-label="NEURA home">
            <img src={neuraLogo} alt="NEURA — Startup for AI" />
          </Link>
          <nav className="platform-footer__links" aria-label="NEURA pages">
            {platformFooterLinks.map(({ label, to }) => (
              <Link key={label} to={to}>{label}</Link>
            ))}
          </nav>
          <p>© {new Date().getFullYear()} NEURA AI. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}