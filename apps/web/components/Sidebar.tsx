"use client";

import {
  Activity,
  BarChart3,
  CircleDot,
  FileText,
  Flame,
  GitBranch,
  LayoutDashboard,
  Menu,
  Network,
  Radio,
  Shield,
  Target,
  Users,
  X,
} from "lucide-react";
import type { ViewId } from "@/lib/types";

const primaryItems = [
  ["live", Radio, "Live match"],
  ["overview", LayoutDashboard, "Overview"],
  ["players", Users, "Players"],
  ["analytics", BarChart3, "Analytics"],
  ["heatmaps", Flame, "Heatmaps"],
  ["network", Network, "Passing network"],
  ["events", Activity, "Events"],
  ["compare", GitBranch, "Compare"],
  ["reports", FileText, "Reports"],
] as const;

const teamItems = [
  ["squad", Users, "Squad"],
  ["tactics", Shield, "Tactics"],
  ["training", CircleDot, "Training"],
] as const;

type SidebarProps = {
  activeView: ViewId;
  open: boolean;
  onClose: () => void;
  onNavigate: (view: ViewId) => void;
};

function NavItems({ items, activeView, onNavigate }: Pick<SidebarProps, "activeView" | "onNavigate"> & { items: readonly (readonly [ViewId, typeof Radio, string])[] }) {
  return (
    <nav aria-label="Dashboard sections">
      {items.map(([id, Icon, label]) => (
        <button
          key={id}
          type="button"
          className={activeView === id ? "nav-item active" : "nav-item"}
          aria-current={activeView === id ? "page" : undefined}
          onClick={() => onNavigate(id)}
        >
          <Icon size={17} aria-hidden="true" />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}

export function MobileMenuButton({ onClick }: { onClick: () => void }) {
  return <button type="button" className="icon-btn mobile-menu" aria-label="Open navigation" onClick={onClick}><Menu size={20} aria-hidden="true" /></button>;
}

export function Sidebar({ activeView, open, onClose, onNavigate }: SidebarProps) {
  const navigate = (view: ViewId) => { onNavigate(view); onClose(); };
  return (
    <>
      <button type="button" className={open ? "sidebar-backdrop visible" : "sidebar-backdrop"} aria-label="Close navigation" onClick={onClose} />
      <aside className={open ? "sidebar open" : "sidebar"} aria-label="Main navigation">
        <div className="brand">
          <div className="brand-mark"><Target size={22} aria-hidden="true" /></div>
          <div><strong>TACTIQ</strong><small>MATCH INTELLIGENCE</small></div>
          <button type="button" className="icon-btn sidebar-close" aria-label="Close navigation" onClick={onClose}><X size={19} aria-hidden="true" /></button>
        </div>
        <NavItems items={primaryItems} activeView={activeView} onNavigate={navigate} />
        <div className="side-section">TEAM</div>
        <NavItems items={teamItems} activeView={activeView} onNavigate={navigate} />
        <div className="profile"><div className="avatar">EL</div><div><strong>El Houcine</strong><small>Head coach</small></div></div>
      </aside>
    </>
  );
}
