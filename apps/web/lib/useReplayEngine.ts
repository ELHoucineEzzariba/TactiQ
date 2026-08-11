"use client";

import { useEffect, useMemo, useState } from "react";
import { positionsAt, simulationEvents } from "@/lib/matchData";

const LIVE_SECOND=78*60+3;
export function useReplayEngine(){
  const [playhead,setPlayhead]=useState(LIVE_SECOND);
  const [playing,setPlaying]=useState(true);
  const [speed,setSpeed]=useState<1|2|4>(1);
  useEffect(()=>{if(!playing)return;const timer=setInterval(()=>setPlayhead(value=>value>=90*60?0:value+speed),1000);return()=>clearInterval(timer)},[playing,speed]);
  const frameSecond=playhead%120;
  const positions=useMemo(()=>positionsAt(frameSecond),[frameSecond]);
  const visibleEvents=useMemo(()=>simulationEvents.filter(event=>event.minute*60+event.second<=playhead),[playhead]);
  const activeEvent=visibleEvents.at(-1);
  return {playhead,minute:Math.floor(playhead/60),second:playhead%60,playing,setPlaying,speed,setSpeed,setPlayhead,positions,visibleEvents,activeEvent,jumpLive:()=>setPlayhead(LIVE_SECOND)};
}
