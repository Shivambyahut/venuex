import { site } from '../../data/site';
import ContactForm from '../../components/ContactForm';
import { PageHead } from '../../components/Blocks';
export const metadata = { title: 'Contact' };
export default function Contact() {
  return (<><PageHead title="Tell us about your event" text="Share the date, city and rough headcount. We reply within a day." />
    <section><div className="wrap"><ContactForm />
      <p style={{ marginTop: 24, color: 'var(--muted)' }}>Or write to <a href={`mailto:${site.email}`}>{site.email}</a> or <a href={`https://wa.me/${site.whatsapp}`}>WhatsApp us</a>.</p></div></section></>);
}
