export function possessionFromEvents(homeEvents, awayEvents) {
  const total = homeEvents + awayEvents;
  if (total === 0) return { home: 50, away: 50 };
  const home = Math.round((homeEvents / total) * 1000) / 10;
  return { home, away: Math.round((100 - home) * 10) / 10 };
}

export function connectionLabel(state) {
  return { live: "Live data", demo: "Demo stream", paused: "Paused", connecting: "Connecting…", error: "Offline" }[state] ?? "Offline";
}
