"use client";

import { Metric } from "@/components/Metric";
import { Pitch } from "@/components/Pitch";
import { CoachIntelligence } from "@/components/CoachIntelligence";
import { Momentum } from "@/components/Momentum";
import { Events } from "@/components/Events";
import { ReplayControls } from "@/components/ReplayControls";
import { LiveCommentary } from "@/components/LiveCommentary";
import { useReplayEngine } from "@/lib/useReplayEngine";
import type { ConnectionState, MatchOption, MatchStats } from "@/lib/types";

export function LiveView({ stats, connection, match }: { stats: MatchStats; connection: ConnectionState; match: MatchOption }) {
  const replay=useReplayEngine();
  const isScheduled=match.status==="scheduled";
  return <div className="content-grid">
    <div className="main-column">
      <h1 className="sr-only">{match.home} versus {match.away} match intelligence</h1>
      {connection==="demo"&&<div className="demo-banner" role="status"><strong>Demo stream active.</strong> Start the FastAPI service to switch automatically to real WebSocket updates.</div>}
      {isScheduled&&<div className="demo-banner" role="status"><strong>Pre-match mode.</strong> Showing the projected formation and season baselines.</div>}
      <section className="panel scoreboard" aria-label="Match score"><div className="team"><div className="club-badge" aria-hidden="true">{match.homeCode}</div><div><small>HOME</small><strong>{match.home}</strong></div></div><div className="score"><span>{match.score[0]}</span><i aria-hidden="true">—</i><span>{match.score[1]}</span><small>{match.status.toUpperCase()}</small></div><div className="team team-away"><div><small>AWAY</small><strong>{match.away}</strong></div><div className="club-badge red" aria-hidden="true">{match.awayCode}</div></div></section>
      <section className="panel live-panel" aria-labelledby="pitch-title"><div className="metric-strip"><Metric label="POSSESSION" home={stats.possessionHome} away={stats.possessionAway} suffix="%"/><Metric label="xG" home={stats.xgHome} away={stats.xgAway}/><Metric label="SHOTS" home={stats.shotsHome} away={stats.shotsAway}/><Metric label="PASSES" home={stats.passesHome} away={stats.passesAway}/><Metric label="PASS ACCURACY" home={stats.accuracyHome} away={stats.accuracyAway} suffix="%"/></div><div className="pitch-header"><div><small>LIVE / REPLAY</small><h2 id="pitch-title">Event-driven pitch</h2></div><span>Last event: {replay.activeEvent?.type??"kick-off"}</span></div><Pitch positions={replay.positions} activeEvent={replay.activeEvent}/><ReplayControls playhead={replay.playhead} playing={replay.playing} speed={replay.speed} onPlay={()=>replay.setPlaying(value=>!value)} onSpeed={replay.setSpeed} onSeek={replay.setPlayhead} onLive={replay.jumpLive}/></section>
      <div className="lower-grid"><section className="panel"><div className="section-title"><div><small>ZONE ANALYSIS</small><h2>Attacking zones</h2></div></div><div className="zone-bars">{[["Left",21],["Center",41],["Right",38]].map(([label,value])=><div key={label}><span>{label}</span><strong>{value}%</strong><i className={label==="Right"?"danger-bar":""} style={{width:`${value}%`}} aria-hidden="true"/></div>)}</div></section><section className="panel"><div className="section-title"><div><small>PERFORMANCE</small><h2>Top players</h2></div></div>{[["11","I. Chair","8.2"],["9","B. Benhalib","7.9"],["8","Z. Dahdouh","7.6"]].map(player=><div className="player-row" key={player[0]}><span>#{player[0]}</span><strong>{player[1]}</strong><b>{player[2]}</b></div>)}</section></div>
    </div>
    <aside className="right-column" aria-label="Live match analysis"><CoachIntelligence/><LiveCommentary/><Momentum/><Events/></aside>
  </div>;
}
