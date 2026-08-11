import { AlertTriangle, ArrowRightLeft, Gauge } from "lucide-react";
import { insights } from "@/lib/mock";
const icons=[AlertTriangle,AlertTriangle,Gauge,ArrowRightLeft];
export function Insights(){return <section className="panel"><div className="section-title"><div><small>COACH INTELLIGENCE</small><h2>Live insights</h2></div><span className="badge">Rules engine</span></div><div className="insight-list" role="list">{insights.map((item,index)=>{const Icon=icons[index];return <article className={`insight ${item.tone}`} key={item.title} role="listitem"><div className="insight-icon"><Icon size={17} aria-hidden="true"/></div><div><strong>{item.title}</strong><p>{item.text}</p></div><time dateTime={`PT${index+2}M`}>{index+2}m</time></article>})}</div></section>}
