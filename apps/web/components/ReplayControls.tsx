import { Pause, Play, Radio, RotateCcw } from "lucide-react";

export function ReplayControls({playhead,playing,speed,onPlay,onSpeed,onSeek,onLive}:{playhead:number;playing:boolean;speed:1|2|4;onPlay:()=>void;onSpeed:(speed:1|2|4)=>void;onSeek:(value:number)=>void;onLive:()=>void}){
  const minute=Math.floor(playhead/60),second=playhead%60;
  return <div className="replay-console" aria-label="Match replay controls">
    <button type="button" className="replay-play" onClick={onPlay} aria-label={playing?"Pause replay":"Play replay"}>{playing?<Pause size={16} aria-hidden="true"/>:<Play size={16} aria-hidden="true"/>}</button>
    <output aria-label="Replay time">{String(minute).padStart(2,"0")}:{String(second).padStart(2,"0")}</output>
    <label className="replay-slider"><span className="sr-only">Replay position</span><input type="range" min="0" max={90*60} step="1" value={playhead} onChange={event=>onSeek(Number(event.target.value))}/></label>
    <div className="speed-control" aria-label="Playback speed">{([1,2,4] as const).map(value=><button type="button" key={value} className={speed===value?"active":""} aria-pressed={speed===value} onClick={()=>onSpeed(value)}>{value}×</button>)}</div>
    <button type="button" className="live-jump" onClick={onLive}><Radio size={14} aria-hidden="true"/> Live</button>
    <button type="button" className="reset-replay" onClick={()=>onSeek(0)} aria-label="Restart replay"><RotateCcw size={15} aria-hidden="true"/></button>
  </div>
}
