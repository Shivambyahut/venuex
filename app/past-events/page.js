import { site } from '../../data/site';
import { EventGrid, Cta, PageHead } from '../../components/Blocks';
export const metadata = { title: 'Past Events' };
export default function Past() {
  return (<><PageHead title="Past events" text="Some of the events we have delivered." /><section><div className="wrap"><EventGrid list={site.events} /></div></section><Cta /></>);
}
