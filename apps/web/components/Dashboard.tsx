"use client";

import { useEffect, useState } from "react";
import { Bell, Maximize2, Settings } from "lucide-react";
import { Sidebar, MobileMenuButton } from "@/components/Sidebar";
import { LiveView } from "@/components/LiveView";
import { AnalysisView } from "@/components/AnalysisViews";
import { useLiveMatch } from "@/lib/useLiveMatch";
import { matches } from "@/lib/matchData";
import type { MatchId, UserRole, ViewId } from "@/lib/types";

const allowedViews = new Set<ViewId>(["live", "overview", "players", "analytics", "heatmaps", "network", "events", "compare", "reports", "squad", "tactics", "training"]);

export function Dashboard() {
  const [activeView, setActiveView] = useState<ViewId>("live");
  const [menuOpen, setMenuOpen] = useState(false);
  const [matchId, setMatchId] = useState<MatchId>("match_001");
  const [role, setRole] = useState<UserRole>("coach");
  const match = matches.find((item) => item.id === matchId) ?? matches[0];
  const { stats, connection, running, setRunning } = useLiveMatch(matchId);

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("view") as ViewId | null;
    if (fromUrl && allowedViews.has(fromUrl)) setActiveView(fromUrl);
  }, []);

  const navigate = (view: ViewId) => {
    setActiveView(view);
    const url = new URL(window.location.href);
    url.searchParams.set("view", view);
    window.history.replaceState({}, "", url);
  };

  const statusLabel = connection === "live" ? "Live data" : connection === "demo" ? "Demo stream" : connection === "paused" ? "Paused" : connection === "error" ? "Offline" : "Connecting…";

  return (
    <>
      <a className="skip-link" href="#dashboard-content">Skip to match dashboard</a>
      <main className="app-shell">
        <Sidebar activeView={activeView} open={menuOpen} onClose={() => setMenuOpen(false)} onNavigate={navigate} />
        <section className="workspace">
          <header className="topbar">
            <div className="competition"><MobileMenuButton onClick={() => setMenuOpen(true)} /><label className="top-select"><span className="sr-only">Select match</span><select value={matchId} onChange={(event)=>setMatchId(event.target.value as MatchId)}>{matches.map(item=><option value={item.id} key={item.id}>{item.homeCode} vs {item.awayCode} · {item.matchday}</option>)}</select></label></div>
            <div className="top-actions">
              <label className="role-select"><span className="sr-only">Active role</span><select value={role} onChange={(event)=>setRole(event.target.value as UserRole)}><option value="coach">Coach</option><option value="analyst">Analyst</option><option value="scout">Scout</option></select></label>
              <button type="button" className={`live-toggle ${connection}`} onClick={() => setRunning((value) => !value)} aria-pressed={!running}>
                <i className={running ? "live-dot" : "paused-dot"} aria-hidden="true" />{statusLabel}
              </button>
              <strong className="match-clock" aria-label={`Match time ${stats.minute} minutes ${stats.second} seconds`}>{String(stats.minute).padStart(2, "0")}:{String(stats.second).padStart(2, "0")}</strong>
              <button type="button" className="icon-btn desktop-action" aria-label="View notifications"><Bell size={18} aria-hidden="true" /></button>
              <button type="button" className="icon-btn desktop-action" aria-label="Open dashboard settings"><Settings size={18} aria-hidden="true" /></button>
              <button type="button" className="icon-btn desktop-action" aria-label="Enter full screen" onClick={() => document.documentElement.requestFullscreen?.()}><Maximize2 size={18} aria-hidden="true" /></button>
            </div>
          </header>
          <div id="dashboard-content" className="dashboard-content" tabIndex={-1}>
            {activeView === "live" ? <LiveView stats={stats} connection={connection} match={match} /> : <AnalysisView view={activeView} stats={stats} onNavigate={navigate} onMatchSelect={(id)=>{setMatchId(id);navigate("live")}} role={role} />}
          </div>
        </section>
      </main>
      <div className="sr-only" aria-live="polite">Connection status: {statusLabel}</div>
    </>
  );
}
