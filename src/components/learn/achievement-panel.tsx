import { useSuspenseQuery } from "@tanstack/react-query";
import { Award, ChevronLeft, ChevronRight, Code2, Flame, Lightbulb, Trophy } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { achievementBadges, learningStreak, monthlyDays, utcDay, XP } from "@/lib/achievements";
import { learningActivityQueryOptions } from "@/lib/achievements.functions";
import "./achievements.css";

const badgeIcons = [Code2, Award, Trophy, Lightbulb];

export function AchievementPanel({ completedLessons, certificates }: { completedLessons: number; certificates: number }) {
  const { data } = useSuspenseQuery(learningActivityQueryOptions);
  const today = utcDay(new Date());
  const [month, setMonth] = useState(today.slice(0, 7));
  const streak = learningStreak(data.days, today);
  const xp = completedLessons * XP.lesson + data.studyDays * XP.studyDay + data.milestones.reduce((sum, event) => sum + event.xp, 0);
  const badges = achievementBadges(data.milestones, certificates);
  const calendar = monthlyDays(month);
  const active = new Set(data.days);
  const label = new Date(`${month}-01T00:00:00Z`).toLocaleDateString("en", { month: "long", year: "numeric", timeZone: "UTC" });
  function moveMonth(direction: number) {
    const date = new Date(`${month}-01T00:00:00Z`);
    date.setUTCMonth(date.getUTCMonth() + direction);
    setMonth(utcDay(date).slice(0, 7));
  }
  return <section className="learn-section achievement-section" aria-labelledby="achievements-title">
    <div className="site-container">
      <div className="achievement-heading"><Flame aria-hidden="true" /><h2 id="achievements-title" className="site-display learn-heading">Your learning momentum</h2></div>
      <dl className="achievement-stats">
        <div><dt>Current streak</dt><dd>{streak.current} <small>days</small></dd></div>
        <div><dt>Total XP</dt><dd>{xp.toLocaleString()}</dd></div>
        <div><dt>Achievements</dt><dd>{badges.filter((badge) => badge.earned).length}<small> / 4</small></dd></div>
      </dl>
      <div className="achievement-layout">
        <div><h3>Achievements</h3><div className="achievement-badges">
          {badges.map((badge, index) => {
            const Icon = badgeIcons[index] ?? Award;
            return <article key={badge.id} className={`achievement-badge${badge.earned ? " is-earned" : ""}`}>
              <Icon aria-hidden="true" /><h4>{badge.name}</h4><p>{badge.detail}</p>
              <progress value={badge.progress} max={badge.target} aria-label={`${badge.name} progress`} />
              <small>{badge.earned ? "Earned" : `${badge.progress} / ${badge.target}`}</small>
            </article>;
          })}
        </div></div>
        <div><h3>Activity · UTC</h3><div className="activity-month">
          <Button variant="ghost" size="icon" aria-label="Previous month" disabled={month <= today.slice(0, 4) + "-" + today.slice(5, 7) && new Date(`${month}-01`).getTime() < Date.now() - 335 * 86_400_000} onClick={() => moveMonth(-1)}><ChevronLeft /></Button>
          <strong>{label}</strong><Button variant="ghost" size="icon" aria-label="Next month" disabled={month >= today.slice(0, 7)} onClick={() => moveMonth(1)}><ChevronRight /></Button>
        </div><div className="activity-grid" aria-label={`${label} learning activity`}>
          {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => <span key={index} aria-hidden="true">{day}</span>)}
          {Array.from({ length: calendar.offset }, (_, index) => <span key={`blank-${index}`} />)}
          {calendar.days.map((day) => <div key={day} className={`activity-day${active.has(day) ? " is-active" : ""}${day === today ? " is-today" : ""}`} title={`${day}: ${active.has(day) ? "Studied" : "No recorded activity"}`} aria-label={`${day}: ${active.has(day) ? "Studied" : "No recorded activity"}`}>{Number(day.slice(-2))}</div>)}
        </div><p className="activity-legend"><span /> Learning day · {data.days.filter((day) => day.startsWith(month)).length} this month</p></div>
      </div>
    </div>
  </section>;
}