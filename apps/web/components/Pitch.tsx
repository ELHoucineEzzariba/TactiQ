import type { PlayerPosition, SimulationEvent } from "@/lib/types";
import { basePositions } from "@/lib/matchData";

export function Pitch({ positions=basePositions, activeEvent, tactical=false, onMove }: { positions?:PlayerPosition[]; activeEvent?:SimulationEvent; tactical?:boolean; onMove?:(id:number,x:number,y:number)=>void }) {
  const move=(event:React.PointerEvent<HTMLButtonElement>,id:number)=>{
    if(!tactical||!onMove)return;
    const pitch=event.currentTarget.parentElement?.getBoundingClientRect();if(!pitch)return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const update=(pointer:PointerEvent)=>onMove(id,Math.max(3,Math.min(97,(pointer.clientX-pitch.left)/pitch.width*100)),Math.max(4,Math.min(96,(pointer.clientY-pitch.top)/pitch.height*100)));
    const end=()=>{window.removeEventListener("pointermove",update);window.removeEventListener("pointerup",end)};
    window.addEventListener("pointermove",update);window.addEventListener("pointerup",end);
  };
  return <div className={`pitch ${tactical?"tactical-pitch":""}`} role="img" aria-label={tactical?"Interactive tactical board. Drag players to adjust the formation.":"Animated player positions. Raja in green, Wydad in red."}>
    <div className="halfway" aria-hidden="true"/><div className="center-circle" aria-hidden="true"/><div className="box left-box" aria-hidden="true"/><div className="box right-box" aria-hidden="true"/>
    {activeEvent?.target&&<svg className="event-vector" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1={activeEvent.x} y1={activeEvent.y} x2={activeEvent.x2} y2={activeEvent.y2}/></svg>}
    {positions.map(player=>tactical?<button type="button" key={`${player.team}-${player.id}`} className={`player ${player.team} draggable`} style={{left:`${player.x}%`,top:`${player.y}%`}} aria-label={`Move player ${player.id}`} onPointerDown={event=>move(event,player.id)}>{player.id}</button>:<span key={`${player.team}-${player.id}`} className={`player ${player.team}`} style={{left:`${player.x}%`,top:`${player.y}%`}} aria-hidden="true">{player.id}</span>)}
    <span className="ball animated-ball" style={{left:`${activeEvent?.x2??61}%`,top:`${activeEvent?.y2??52}%`}} aria-hidden="true"/>
  </div>;
}
