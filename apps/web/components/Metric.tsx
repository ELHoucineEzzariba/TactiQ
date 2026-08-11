export function Metric({label,home,away,suffix=""}:{label:string;home:string|number;away:string|number;suffix?:string}) {
  const homeValue=Number(home), awayValue=Number(away), percentage=Math.max(10,Math.min(90,(homeValue/Math.max(homeValue+awayValue,1))*100));
  return <div className="metric" aria-label={`${label}: Raja ${home}${suffix}, Wydad ${away}${suffix}`}><span className="metric-label">{label}</span><div className="metric-values"><strong>{home}{suffix}</strong><span>{away}{suffix}</span></div><div className="metric-track" aria-hidden="true"><i style={{width:`${percentage}%`}}/></div></div>;
}
