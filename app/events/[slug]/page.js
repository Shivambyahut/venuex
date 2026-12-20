import { notFound } from 'next/navigation';
import { site } from '../../../data/site';
import { EventGrid, Cta, PageHead } from '../../../components/Blocks';
export const generateStaticParams = () => site.services.map(s => ({ slug: s.slug }));
export const generateMetadata = ({ params }) => ({ title: site.services.find(s => s.slug === params.slug)?.name });
export default function Service({ params }) {
  const s = site.services.find(x => x.slug === params.slug);
  if (!s) notFound();
  return (<>
    <PageHead title={s.name} text={s.long} />
    <section><div className="wrap"><img className="hero-img" src={s.img} alt="" style={{ maxWidth: 560 }} /></div></section>
    <section><div className="wrap"><h2>What is included</h2><ul className="list">{s.items.map(i => <li key={i}>{i}</li>)}</ul></div></section>
    <section><div className="wrap"><h2>Related work</h2><p className="lead">&nbsp;</p><EventGrid list={site.events.slice(0, 3)} /></div></section>
    <Cta />
  </>);
}
