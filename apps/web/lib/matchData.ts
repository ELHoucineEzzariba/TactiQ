import type { MatchOption, PlayerPosition, SimulationEvent } from "@/lib/types";

export const matches: MatchOption[] = [
  { id:"match_001", competition:"Botola Pro", matchday:"Matchday 24", home:"Raja Casablanca", away:"Wydad AC", homeCode:"RCA", awayCode:"WAC", score:[2,1], minute:78, status:"live" },
  { id:"match_002", competition:"Botola Pro", matchday:"Matchday 23", home:"FAR Rabat", away:"Raja Casablanca", homeCode:"FAR", awayCode:"RCA", score:[1,1], minute:90, status:"finished" },
  { id:"match_003", competition:"Botola Pro", matchday:"Matchday 25", home:"Raja Casablanca", away:"RS Berkane", homeCode:"RCA", awayCode:"RSB", score:[0,0], minute:0, status:"scheduled" },
];

const baseHome: PlayerPosition[] = [[1,18,50],[4,31,28],[5,31,67],[15,43,18],[24,43,82],[8,51,42],[21,53,62],[27,62,25],[17,63,78],[11,72,42],[9,75,61]].map(([id,x,y])=>({id,team:"home",x,y})) as PlayerPosition[];
const baseAway: PlayerPosition[] = [[22,84,50],[4,74,23],[5,76,75],[6,68,35],[16,68,65],[10,59,47],[23,58,70],[30,49,24],[34,47,57],[11,70,51],[19,63,86]].map(([id,x,y])=>({id,team:"away",x,y})) as PlayerPosition[];
export const basePositions=[...baseHome,...baseAway];

const eventSeeds: Omit<SimulationEvent,"id">[] = [
  {minute:7,second:12,type:"pass",team:"home",player:4,target:8,x:31,y:28,x2:51,y2:42,success:true},
  {minute:13,second:44,type:"turnover",team:"away",player:10,x:59,y:47,success:false},
  {minute:21,second:8,type:"press",team:"home",player:21,x:55,y:62,success:true},
  {minute:31,second:27,type:"shot",team:"home",player:9,x:83,y:58,success:true,xg:.31},
  {minute:42,second:2,type:"pass",team:"away",player:30,target:10,x:49,y:24,x2:61,y2:46,success:true},
  {minute:52,second:41,type:"recovery",team:"home",player:8,x:53,y:44,success:true},
  {minute:61,second:19,type:"shot",team:"away",player:11,x:76,y:50,success:false,xg:.14},
  {minute:68,second:33,type:"pass",team:"home",player:8,target:11,x:52,y:42,x2:73,y2:41,success:true},
  {minute:72,second:14,type:"shot",team:"home",player:11,x:84,y:43,success:true,xg:.42},
  {minute:74,second:56,type:"press",team:"away",player:16,x:67,y:65,success:true},
  {minute:76,second:20,type:"turnover",team:"home",player:17,x:65,y:78,success:false},
  {minute:78,second:3,type:"pass",team:"home",player:21,target:9,x:58,y:62,x2:76,y2:59,success:true},
];
export const simulationEvents: SimulationEvent[]=eventSeeds.map((event,index)=>({...event,id:`evt_${index+1}`}));

export function positionsAt(second:number):PlayerPosition[]{
  return basePositions.map((player,index)=>{
    const phase=second/7+index*1.7;
    const active=player.team==="home"?1:-1;
    return {...player,x:Math.max(5,Math.min(95,player.x+Math.sin(phase)*2.8+active*Math.sin(second/19))),y:Math.max(6,Math.min(94,player.y+Math.cos(phase*.83)*3.2))};
  });
}

export const commentary=[
  {minute:78,text:"Raja are pinning Wydad into a narrow block. The next switch can expose the far side."},
  {minute:76,text:"The counter-press is losing intensity after the first action. Protect the left channel."},
  {minute:72,text:"Chance created: #8 breaks the second line and releases #11 into the box."},
  {minute:68,text:"Raja’s central triangle now controls 64% of progressive possessions."},
];
