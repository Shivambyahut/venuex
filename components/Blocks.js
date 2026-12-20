import Link from 'next/link';
import { site } from '../data/site';
export const Cta = () => (
  <section><div className="wrap"><h2>Planning something?</h2><p className="lead">Share the date, city and rough headcount. We reply within a day.</p><Link className="btn" href="/contact/">Contact us</Link></div></section>
);
export const ServiceGrid = () => (
  <div className="grid">{site.services.map(s => (
    <Link key={s.slug} className="svc" href={`/events/${s.slug}/`}><img src={s.img} alt="" /><h3>{s.name}</h3><p>{s.short}</p></Link>
  ))}</div>
);
export const EventGrid = ({ list }) => (
  <div className="port">{list.map(e => (
    <div key={e.title} className="ev"><div className="ph"><img src={e.img} alt={e.title} /></div><div className="t"><b>{e.title}</b><br /><small>{e.place} · {e.type}</small></div></div>
  ))}</div>
);
export const Testimonials = () => (
  <div className="grid">{site.testimonials.map((t, i) => <div key={i} className="card"><p>{t.text}</p><b>{t.name}</b><span>{t.role}</span></div>)}</div>
);
export const PageHead = ({ title, text }) => (
  <div className="page-head"><div className="wrap"><h1>{title}</h1>{text && <p>{text}</p>}</div></div>
);
