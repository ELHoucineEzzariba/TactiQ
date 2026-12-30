"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { initialStats } from "@/lib/mock";
import type { ConnectionState, MatchStats } from "@/lib/types";

// Ohne konfigurierte Adresse gibt es kein Backend, dann läuft sofort der Demo-Datenstrom.
// Lokal reicht der Entwicklungsserver, dort gilt weiter Port 8000.
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? (process.env.NODE_ENV === "development" ? "http://localhost:8000" : "");
const WS_URL = process.env.NEXT_PUBLIC_WS_URL ?? API_URL.replace(/^http/, "ws");

export function useLiveMatch(matchId = "match_001") {
  const [stats, setStats] = useState<MatchStats>(initialStats);
  const [connection, setConnection] = useState<ConnectionState>("connecting");
  const [running, setRunning] = useState(true);
  const retryRef = useRef(0);

  const applyPayload = useCallback((payload: { clock?: { minute: number; second: number }; passes?: { home: number; away: number }; possession?: { home: number; away: number }; shots?: { home: number; away: number }; xg?: { home: number; away: number } }) => {
    setStats((current) => ({
      ...current,
      minute: payload.clock?.minute ?? current.minute,
      second: payload.clock?.second ?? current.second,
      passesHome: payload.passes?.home ?? current.passesHome,
      passesAway: payload.passes?.away ?? current.passesAway,
      possessionHome: payload.possession?.home ?? current.possessionHome,
      possessionAway: payload.possession?.away ?? current.possessionAway,
      shotsHome: payload.shots?.home ?? current.shotsHome,
      shotsAway: payload.shots?.away ?? current.shotsAway,
      xgHome: payload.xg?.home ?? current.xgHome,
      xgAway: payload.xg?.away ?? current.xgAway,
    }));
  }, []);

  useEffect(() => {
    if (!running) { setConnection("paused"); return; }
    let socket: WebSocket | undefined;
    let retryTimer: ReturnType<typeof setTimeout> | undefined;
    let demoTimer: ReturnType<typeof setInterval> | undefined;
    let cancelled = false;

    const startDemo = () => {
      if (cancelled || demoTimer) return;
      setConnection("demo");
      demoTimer = setInterval(() => setStats((current) => {
        const nextSecond = current.second + 1;
        return { ...current, minute: current.minute + (nextSecond >= 60 ? 1 : 0), second: nextSecond % 60, passesHome: current.passesHome + (Math.random() > .55 ? 1 : 0), passesAway: current.passesAway + (Math.random() > .68 ? 1 : 0) };
      }), 1000);
    };

    const connect = async () => {
      setConnection("connecting");
      try {
        const response = await fetch(`${API_URL}/matches/${matchId}/stats`, { signal: AbortSignal.timeout(2500) });
        if (response.ok) {
          const data = await response.json();
          applyPayload({ possession: data.possession, xg: data.xg, shots: data.shots, passes: data.passes });
        }
      } catch { /* The WebSocket may still be available; continue connecting. */ }
      socket = new WebSocket(`${WS_URL}/matches/${matchId}/live`);
      socket.onopen = () => { retryRef.current = 0; setConnection("live"); };
      socket.onmessage = (event) => applyPayload(JSON.parse(event.data));
      socket.onerror = () => socket?.close();
      socket.onclose = () => {
        if (cancelled) return;
        retryRef.current += 1;
        if (retryRef.current >= 3) startDemo();
        else retryTimer = setTimeout(connect, 700 * 2 ** retryRef.current);
      };
    };
    if (API_URL) connect();
    else startDemo();
    return () => { cancelled = true; socket?.close(); if (retryTimer) clearTimeout(retryTimer); if (demoTimer) clearInterval(demoTimer); };
  }, [applyPayload, matchId, running]);

  return { stats, connection, running, setRunning };
}
