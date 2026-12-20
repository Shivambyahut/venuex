import { site } from '../../data/site';
import { Cta, Testimonials, PageHead } from '../../components/Blocks';
export const metadata = { title: 'About' };
export default function About() {
  return (<>
    <PageHead title={site.about.title} text={site.about.text} />
    <section><div className="wrap"><img className="hero-img" src={site.about.img} alt="Our team" style={{ maxWidth: 560, marginBottom: 24 }} /><ul className="list">{site.about.points.map(p => <li key={p}>{p}</li>)}</ul></div></section>
    <section><div className="wrap"><h2>What clients say</h2><p className="lead">&nbsp;</p><Testimonials /></div></section>
    <Cta />
  </>);
}
