import { Link } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  BookOpen,
  Cpu,
  Menu,
  Network,
  Orbit,
} from "lucide-react";

import neuraLogo from "@/assets/neura-logo.png.asset.json";
import { Button } from "@/components/ui/button";
import { courseCatalogue, sitePages, type SitePageDefinition } from "@/lib/site-content";

type RoutePath =
  | "/"
  | "/about"
  | "/platform"
  | "/solutions"
  | "/programs"
  | "/innovation"
  | "/projects"
  | "/research"
  | "/resources"
  | "/academic-hub"
  | "/contact"
  | "/courses";

const navigation: { label: string; to: RoutePath }[] = [
  { label: "Platform", to: "/platform" },
  { label: "Solutions", to: "/solutions" },
  { label: "Programs", to: "/programs" },
  { label: "Innovation", to: "/innovation" },
  { label: "Research", to: "/research" },
  { label: "About", to: "/about" },
];

const footerLinks: { label: string; to: RoutePath }[] = [
  { label: "About NEURA", to: "/about" },
  { label: "Platform", to: "/platform" },
  { label: "Solutions", to: "/solutions" },
  { label: "Programs", to: "/programs" },
  { label: "Innovation", to: "/innovation" },
  { label: "Projects", to: "/projects" },
  { label: "Research", to: "/research" },
  { label: "Resources", to: "/resources" },
  { label: "Academic Hub", to: "/academic-hub" },
  { label: "Contact", to: "/contact" },
  { label: "Student Portal", to: "/courses" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-container site-header__inner">
        <Link to="/" className="site-brand" aria-label="NEURA home">
          <img className="site-brand__logo" src={neuraLogo.url} alt="NEURA — Startup for AI" />
        </Link>
        <nav className="site-navigation" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.to} to={item.to} className="site-navigation__link">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="site-header__actions">
          <Button asChild size="sm" className="site-header__cta">
            <Link to="/courses">
              Student Portal <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <details className="site-mobile-menu">
            <summary aria-label="Open navigation menu">
              <Menu aria-hidden="true" />
            </summary>
            <nav className="site-mobile-menu__panel" aria-label="Mobile navigation">
              <Link to="/" className="site-mobile-menu__link">Home</Link>
              {navigation.map((item) => (
                <Link key={item.to} to={item.to} className="site-mobile-menu__link">
                  {item.label}
                </Link>
              ))}
              <Link to="/projects" className="site-mobile-menu__link">Projects</Link>
              <Link to="/resources" className="site-mobile-menu__link">Resources</Link>
              <Link to="/academic-hub" className="site-mobile-menu__link">Academic Hub</Link>
              <Link to="/contact" className="site-mobile-menu__link">Contact</Link>
              <Link to="/courses" className="site-mobile-menu__link">Student Portal</Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="site-footer__main">
          <div className="site-footer__brand-block">
            <Link to="/" className="site-brand" aria-label="NEURA home">
              <img className="site-brand__logo site-brand__logo--footer" src={neuraLogo.url} alt="NEURA — Startup for AI" />
            </Link>
            <p>Everything you need to turn curiosity into capability.</p>
          </div>
          <div className="site-footer__links" aria-label="More from NEURA">
            {footerLinks.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>NEURA AI · Centre of Excellence</span>
          <span>© {new Date().getFullYear()} NEURA</span>
        </div>
      </div>
    </footer>
  );
}

function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}

function OrbitScene() {
  return (
    <div className="site-orbit" aria-label="NEURA technology fields: AI, data, machine learning, edge and IoT">
      <div className="site-orbit__track site-orbit__track--outer">
        <span className="site-orbit__satellite site-orbit__satellite--edge"><span>EDGE</span></span>
        <span className="site-orbit__satellite site-orbit__satellite--iot"><span>IOT</span></span>
      </div>
      <div className="site-orbit__track site-orbit__track--middle">
        <span className="site-orbit__satellite site-orbit__satellite--data"><span>DATA</span></span>
        <span className="site-orbit__satellite site-orbit__satellite--ml"><span>ML</span></span>
      </div>
      <div className="site-orbit__track site-orbit__track--inner">
        <span className="site-orbit__satellite site-orbit__satellite--ai"><span>AI</span></span>
      </div>
      <div className="site-orbit__center">
        <div className="site-orbit__core"><Cpu aria-hidden="true" /></div>
        <span>NEURA</span>
        <small>INTELLIGENCE IN MOTION</small>
      </div>
      <div className="site-orbit__caption"><Orbit aria-hidden="true" /><span>Ideas in motion</span></div>
    </div>
  );
}

function HomePage() {
  const homePillars = [
    { icon: BookOpen, title: "Learn with structure", detail: "Clear lessons, thoughtfully sequenced." },
    { icon: Network, title: "Get unstuck", detail: "Guidance for the questions along the way." },
    { icon: Cpu, title: "Build by doing", detail: "Practice that connects ideas to action." },
  ];

  return (
    <SiteFrame>
      <section className="site-hero">
        <div className="site-container site-hero__grid">
          <div className="site-hero__copy">
            <p className="site-kicker"><span /> NEURA AI · CENTRE OF EXCELLENCE</p>
            <h1 className="site-display site-hero__title">Intelligence <span>in motion.</span></h1>
            <p className="site-hero__description">
              We help students, educators and industry partners turn AI, ML and IoT ideas into intelligent solutions that work in the real world.
            </p>
            <div className="site-hero__actions">
              <Button asChild size="lg">
                <Link to="/about">Discover NEURA <ArrowRight aria-hidden="true" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="site-button--quiet">
                <Link to="/contact">Partner with us <ArrowDownRight aria-hidden="true" /></Link>
              </Button>
            </div>
            <div className="site-hero__note"><span>01</span><span>Curiosity, made practical.</span></div>
          </div>
          <div className="site-hero__visual"><OrbitScene /></div>
        </div>
      </section>

      <section className="site-pillars" aria-labelledby="pillars-title">
        <div className="site-container">
          <div className="site-section-heading">
            <p className="site-kicker">LEARN · PRACTICE · CREATE</p>
            <h2 id="pillars-title" className="site-display">A learning ecosystem for the real world.</h2>
            <p>Move from a first question to a skill you can put to work.</p>
          </div>
          <div className="site-pillar-grid">
            {homePillars.map(({ icon: Icon, title, detail }, index) => (
              <article className="site-pillar" key={title}>
                <span className="site-pillar__index">0{index + 1}</span>
                <Icon aria-hidden="true" className="site-pillar__icon" />
                <h3>{title}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-journey">
        <div className="site-container site-journey__grid">
          <div>
            <p className="site-kicker">A CLEAR WAY FORWARD</p>
            <h2 className="site-display">From first steps to confident practice.</h2>
          </div>
          <ol className="site-journey__steps">
            {["Discover", "Learn", "Practice", "Assess", "Achieve"].map((step, index) => (
              <li key={step}><span>0{index + 1}</span>{step}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="site-final-cta">
        <div className="site-container site-final-cta__inner">
          <div>
            <p className="site-kicker">YOUR NEXT IDEA STARTS HERE</p>
            <h2 className="site-display">Make curiosity your starting point.</h2>
          </div>
          <Button asChild size="lg" variant="secondary">
            <Link to="/courses">Explore learning paths <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>
    </SiteFrame>
  );
}

export function PublicHome() {
  return <HomePage />;
}

export function PublicPage({ page }: { page: SitePageDefinition }) {
  return (
    <SiteFrame>
      <section className="site-page-intro">
        <div className="site-container site-page-intro__inner">
          <p className="site-kicker"><span /> {page.eyebrow}</p>
          <h1 className="site-display">{page.title}</h1>
          <p className="site-page-intro__description">{page.description}</p>
          <Button asChild size="lg">
            <Link to="/courses">Explore learning paths <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>
      <section className="site-content-section">
        <div className="site-container">
          <div className="site-content-heading">
            <p className="site-kicker">BUILT AROUND PRACTICE</p>
            <h2 className="site-display">Ideas that move learning forward.</h2>
          </div>
          <div className="site-info-grid">
            {page.highlights.map(({ icon: Icon, title, description }, index) => (
              <article className="site-info-item" key={title}>
                <span className="site-info-item__number">0{index + 1}</span>
                <Icon aria-hidden="true" className="site-info-item__icon" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="site-page-close">
        <div className="site-container site-page-close__inner">
          <div>
            <p className="site-kicker">KEEP EXPLORING</p>
            <h2 className="site-display">{page.closingTitle}</h2>
            <p>{page.closingDescription}</p>
          </div>
          <Button asChild size="lg">
            <Link to="/programs">Explore programs <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>
    </SiteFrame>
  );
}

export function CourseCataloguePage() {
  return (
    <SiteFrame>
      <section className="site-page-intro site-page-intro--compact">
        <div className="site-container site-page-intro__inner">
          <p className="site-kicker"><span /> THE LEARNING CATALOGUE</p>
          <h1 className="site-display">Choose a direction. Build a skill.</h1>
          <p className="site-page-intro__description">Explore the subjects currently represented in the NEURA learning catalogue.</p>
        </div>
      </section>
      <section className="site-content-section site-courses-section">
        <div className="site-container">
          <div className="site-course-grid">
            {courseCatalogue.map((course, index) => (
              <article className="site-course" key={course.title}>
                <div className="site-course__topline"><span>0{index + 1}</span><span>{course.category}</span></div>
                <h2>{course.title}</h2>
                <div className="site-course__meta">
                  <span>{course.difficulty}</span><span>{course.duration}</span><span>{course.lessons} lessons</span>
                </div>
                <div className="site-course__mark"><BookOpen aria-hidden="true" /><span>NEURA learning path</span></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="site-page-close">
        <div className="site-container site-page-close__inner">
          <div>
            <p className="site-kicker">LEARN WITH PURPOSE</p>
            <h2 className="site-display">The next step is yours.</h2>
            <p>Explore NEURA’s approach to guided, practical learning.</p>
          </div>
          <Button asChild size="lg"><Link to="/platform">Discover the platform <ArrowRight aria-hidden="true" /></Link></Button>
        </div>
      </section>
    </SiteFrame>
  );
}

export const publicPageDefinitions = sitePages;