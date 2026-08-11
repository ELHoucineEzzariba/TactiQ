"use client";

import { Activity, ArrowRight, Download, FileText, Shield, Users } from "lucide-react";
import { Events } from "@/components/Events";
import { Momentum } from "@/components/Momentum";
import { Pitch } from "@/components/Pitch";
import { PassingNetwork } from "@/components/PassingNetwork";
import { TacticsBoard } from "@/components/TacticsBoard";
import { SeasonOverview } from "@/components/SeasonOverview";
import type { MatchId, MatchStats, UserRole, ViewId } from "@/lib/types";

const players = [
  { number: 11, name: "I. Chair", role: "RW", rating: 8.2, passes: 48, duels: 7 },
  { number: 9, name: "B. Benhalib", role: "ST", rating: 7.9, passes: 31, duels: 10 },
  { number: 8, name: "Z. Dahdouh", role: "CM", rating: 7.6, passes: 64, duels: 8 },
  { number: 21, name: "A. Hafidi", role: "CM", rating: 7.4, passes: 57, duels: 5 },
];

const viewCopy: Record<Exclude<ViewId, "live" | "players" | "analytics" | "heatmaps" | "network" | "events" | "compare" | "reports">, { eyebrow: string; title: string; body: string; icon: typeof Shield }> = {
  overview: { eyebrow: "MATCH OVERVIEW", title: "One match, one decision surface", body: "Review the live state, tactical pressure and player output without switching tools.", icon: Activity },
  squad: { eyebrow: "SQUAD", title: "Matchday availability", body: "Track player readiness, roles and current performance before changing shape.", icon: Users },
  tactics: { eyebrow: "TACTICS", title: "4–3–3 high press", body: "The current setup overloads the right half-space while protecting central transitions.", icon: Shield },
  training: { eyebrow: "TRAINING", title: "Next-session priorities", body: "Turn match signals into focused drills for pressing recovery and weak-side coverage.", icon: Activity },
};

export function AnalysisView({ view, stats, onNavigate, onMatchSelect, role }: { view: Exclude<ViewId, "live">; stats: MatchStats; onNavigate: (view: ViewId) => void; onMatchSelect:(id:MatchId)=>void; role:UserRole }) {
  if (view === "overview") return <PageFrame eyebrow="SEASON CONTROL" title="One season, one decision surface" description="Move from fixture trends to match-level evidence without changing tools."><SeasonOverview onSelect={onMatchSelect}/></PageFrame>;
  if (view === "players") return <PlayersView />;
  if (view === "analytics") return <AnalyticsView stats={stats} />;
  if (view === "heatmaps") return <HeatmapView />;
  if (view === "network") return <PageFrame eyebrow="PASSING NETWORK" title="The structure behind possession" description="Filter the match to see how relationships change over time."><PassingNetwork /></PageFrame>;
  if (view === "events") return <PageFrame eyebrow="EVENT LOG" title="Every decisive match action"><Events /></PageFrame>;
  if (view === "compare") return <CompareView />;
  if (view === "reports") return <ReportsView role={role} />;
  if (view === "tactics") return <PageFrame eyebrow="TACTICS LAB" title="Shape the next phase" description="Drag players, tune pressing parameters and export the game plan."><TacticsBoard /></PageFrame>;
  const copy = viewCopy[view];
  const Icon = copy.icon;
  return <PageFrame eyebrow={copy.eyebrow} title={copy.title} description={copy.body}><div className="feature-panel"><Icon size={30} aria-hidden="true" /><div><h2>Actionable summary</h2><p>{view === "training" ? "6 recovery runs, 4 compactness drills and a 12-minute counter-press block are recommended." : "Raja controls possession, but pressure on the left defensive channel requires an adjustment before the final phase."}</p></div><button type="button" className="primary-action" onClick={() => onNavigate("live")}>Open live match <ArrowRight size={16} aria-hidden="true" /></button></div></PageFrame>;
}

function PageFrame({ eyebrow, title, description, children }: { eyebrow: string; title: string; description?: string; children: React.ReactNode }) {
  return <div className="analysis-page"><header className="page-heading"><small>{eyebrow}</small><h1>{title}</h1>{description && <p>{description}</p>}</header>{children}</div>;
}

function PlayersView() { return <PageFrame eyebrow="PLAYER ANALYSIS" title="Impact beyond the scoreline" description="Live contribution scores combine progression, control and defensive work."><div className="data-table" role="region" aria-label="Player performance table" tabIndex={0}><table><thead><tr><th>Player</th><th>Role</th><th>Passes</th><th>Duels</th><th>Rating</th></tr></thead><tbody>{players.map((player)=><tr key={player.number}><td><span className="number-pill">{player.number}</span><strong>{player.name}</strong></td><td>{player.role}</td><td>{player.passes}</td><td>{player.duels}</td><td><b>{player.rating}</b></td></tr>)}</tbody></table></div></PageFrame>; }

function AnalyticsView({ stats }: { stats: MatchStats }) { const cards = [["Possession edge",`${stats.possessionHome-stats.possessionAway}%`,`Raja sustain longer attacking sequences.`],["Expected goals",stats.xgHome.toFixed(2),"Quality chances exceed the opponent baseline."],["Pass volume",stats.passesHome,"Central midfield drives circulation."],["Accuracy",`${stats.accuracyHome}%`,"Retention remains stable under pressure."]]; return <PageFrame eyebrow="PERFORMANCE ANALYTICS" title="Signals that shape the next decision"><div className="analysis-card-grid">{cards.map(([label,value,detail])=><article className="analysis-card" key={label}><small>{label}</small><strong>{value}</strong><p>{detail}</p></article>)}</div><Momentum /></PageFrame>; }

function HeatmapView() { return <PageFrame eyebrow="SPATIAL ANALYSIS" title="Where the match is opening up" description="Attacking density is strongest in the right half-space; defensive pressure concentrates on Raja’s left."><div className="visual-panel heatmap-panel"><Pitch /><div className="heat-spot heat-a"/><div className="heat-spot heat-b"/><div className="heat-spot heat-c"/><div className="visual-legend"><span><i className="low"/>Low activity</span><span><i className="high"/>High activity</span></div></div></PageFrame>; }

function CompareView() { return <PageFrame eyebrow="TEAM COMPARISON" title="Control versus transition threat"><div className="compare-grid"><section><h2>Raja Casablanca</h2>{[["Possession",62],["Field tilt",58],["Pressing",71]].map(([label,value])=><div className="compare-stat" key={label}><span>{label}</span><strong>{value}%</strong><i style={{width:`${value}%`}}/></div>)}</section><section className="away-compare"><h2>Wydad AC</h2>{[["Possession",38],["Field tilt",42],["Pressing",55]].map(([label,value])=><div className="compare-stat" key={label}><span>{label}</span><strong>{value}%</strong><i style={{width:`${value}%`}}/></div>)}</section></div></PageFrame>; }

function ReportsView({role}:{role:UserRole}) { const allowed=role!=="scout";return <PageFrame eyebrow="REPORTS" title="Turn the match into a coaching brief" description={`Active role: ${role}. ${allowed?"Reports are ready to export.":"Scout access is read-only."}`}><div className="report-list">{[["Match summary","Updated 2 min ago"],["Player performance","11 players analysed"],["Tactical recommendations","4 priority actions"]].map(([title,meta])=><article key={title}><FileText aria-hidden="true"/><div><h2>{title}</h2><p>{meta}</p></div><button type="button" aria-label={`Export ${title}`} disabled={!allowed} onClick={()=>window.print()}><Download size={17} aria-hidden="true"/> {allowed?"Export PDF":"Read only"}</button></article>)}</div></PageFrame>; }
