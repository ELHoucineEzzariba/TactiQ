export type ViewId = "live" | "overview" | "players" | "analytics" | "heatmaps" | "network" | "events" | "compare" | "reports" | "squad" | "tactics" | "training";

export type MatchStats = {
  minute: number;
  second: number;
  homeScore: number;
  awayScore: number;
  possessionHome: number;
  possessionAway: number;
  xgHome: number;
  xgAway: number;
  shotsHome: number;
  shotsAway: number;
  passesHome: number;
  passesAway: number;
  accuracyHome: number;
  accuracyAway: number;
};

export type ConnectionState = "connecting" | "live" | "demo" | "paused" | "error";

export type UserRole = "coach" | "analyst" | "scout";
export type MatchId = "match_001" | "match_002" | "match_003";
export type TeamId = "home" | "away";
export type EventType = "pass" | "shot" | "recovery" | "turnover" | "press";
export type PlayerPosition = { id: number; team: TeamId; x: number; y: number };
export type SimulationEvent = {
  id: string;
  minute: number;
  second: number;
  type: EventType;
  team: TeamId;
  player: number;
  target?: number;
  x: number;
  y: number;
  x2?: number;
  y2?: number;
  success: boolean;
  xg?: number;
};

export type MatchOption = {
  id: MatchId;
  competition: string;
  matchday: string;
  home: string;
  away: string;
  homeCode: string;
  awayCode: string;
  score: [number, number];
  minute: number;
  status: "live" | "finished" | "scheduled";
};
