import { ServiceGrid, Cta, PageHead } from '../../components/Blocks';
export const metadata = { title: 'Events' };
export default function Events() {
  return (<><PageHead title="Events we plan" text="Six formats, one team." /><section><div className="wrap"><ServiceGrid /></div></section><Cta /></>);
}
