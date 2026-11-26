import type { ReactNode } from "react";

import { SiteFooter, SiteHeader } from "@/components/site/site-frame";

export function LearnFrame({ children }: { children: ReactNode }) {
  return (
    <div className="site-shell learn-shell">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}

export function ProgressBar({ percent, label }: { percent: number; label: string }) {
  return (
    <div className="learn-progress">
      <div className="learn-progress__track" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
        <span style={{ width: `${percent}%` }} />
      </div>
      <span className="learn-progress__value">{percent}%</span>
    </div>
  );
}
