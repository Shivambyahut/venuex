import { site } from '../data/site';
export default function Footer() {
  return (
    <footer><div className="wrap row">
      <div><b>{site.brand}</b><br /><a href={`mailto:${site.email}`}>{site.email}</a><br /><span className="badge">{site.badge}</span></div>
      <div>{Object.entries(site.social).map(([k, v]) => <a key={k} href={v}>{k}</a>)}<a href={`https://wa.me/${site.whatsapp}`}>WhatsApp</a></div>
    </div></footer>
  );
}
