import Link from 'next/link';
import { site } from '../data/site';
import Counter from '../components/Counter';
import { Cta, ServiceGrid, EventGrid, Testimonials } from '../components/Blocks';
export default function Home() {
  return (<>
    <section className="hero"><div className="wrap hero-grid">
      <div><h1>{site.hero.title}</h1><p>{site.hero.text}</p>
        <Link className="btn" href="/contact/">Tell us about your event</Link><Link className="btn ghost" href="/past-events/">See past events</Link>
        <div className="stats">{site.stats.map(s => <div key={s.l} className="stat"><Counter to={s.n} /><span>{s.l}</span></div>)}</div></div>
      <img className="hero-img" src={site.hero.img} alt="" />
    </div></section>
    <section><div className="wrap"><h2>Trusted by teams you know</h2><div className="logos">{site.logos.map(l => <div key={l}>{l}</div>)}</div></div></section>
    <section><div className="wrap"><h2>What we can help you with</h2><p className="lead">Pick the format. We handle the venue, vendors, budget and the day itself.</p><ServiceGrid /></div></section>
    <section><div className="wrap"><h2>Not just another event. Your event.</h2><p className="lead">A few recent ones.</p><EventGrid list={site.events.slice(0, 3)} /><p style={{ marginTop: 24 }}><Link className="btn ghost" style={{ margin: 0 }} href="/past-events/">All past events</Link></p></div></section>
    <section className="quote"><div className="wrap"><blockquote>{site.quote.text}</blockquote><cite>{site.quote.by}</cite></div></section>
    <section><div className="wrap"><h2>What clients say</h2><p className="lead">&nbsp;</p><Testimonials /></div></section>
    <Cta />
  </>);
}
