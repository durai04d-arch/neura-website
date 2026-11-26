import { useEffect, useRef, useState, type CSSProperties } from "react";

type NavSection = { label: string; element: HTMLElement };

/** Index of the last section whose top edge has passed the probe line. */
export function activeSectionIndex(tops: number[], probe: number) {
  let active = 0;
  tops.forEach((top, index) => {
    if (top <= probe) active = index;
  });
  return active;
}

/**
 * Sticky bar listing the page's sections. It reads every `section[data-nav-label]`
 * in the surrounding page, keeps the section in view centred in the bar and
 * lets visitors jump to any section.
 */
export function SectionNav() {
  const navRef = useRef<HTMLElement>(null);
  const [sections, setSections] = useState<NavSection[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const nav = navRef.current;
    const page = nav?.parentElement;
    if (!nav || !page) return;

    const found = Array.from(page.querySelectorAll<HTMLElement>("section[data-nav-label]")).map((element) => ({
      label: element.dataset["navLabel"] ?? "",
      element,
    }));
    setSections(found);

    const header = document.querySelector<HTMLElement>(".site-header");
    const syncOffset = () => {
      page.style.setProperty("--site-header-h", `${header?.offsetHeight ?? 0}px`);
    };
    syncOffset();

    let frame = 0;
    const update = () => {
      frame = 0;
      const probe = (header?.offsetHeight ?? 0) + nav.offsetHeight + 24;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActive(
        atBottom
          ? Math.max(found.length - 1, 0)
          : activeSectionIndex(found.map(({ element }) => element.getBoundingClientRect().top), probe),
      );
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const onResize = () => {
      syncOffset();
      onScroll();
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav ref={navRef} className="section-nav" aria-label="Sections on this page">
      <div className="section-nav__window">
        <ul className="section-nav__track" style={{ "--section-active": active } as CSSProperties}>
          {sections.map(({ label, element }, index) => (
            <li key={label}>
              <button
                type="button"
                className={index === active ? "is-active" : undefined}
                aria-current={index === active ? "true" : undefined}
                onClick={() => element.scrollIntoView({ block: "start" })}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
        <span className="section-nav__bar" aria-hidden="true" />
      </div>
    </nav>
  );
}
