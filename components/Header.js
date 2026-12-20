'use client';
import Link from 'next/link';
import { useState } from 'react';
import { site } from '../data/site';
export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header><div className="wrap"><nav>
      <Link className="logo" href="/" onClick={close}>{site.brand}</Link>
      <button id="burger" onClick={() => setOpen(!open)} aria-label="Menu">Menu</button>
      <ul className={open ? 'open' : ''}>
        <li><Link href="/about/" onClick={close}>About</Link></li>
        <li><Link href="/events/" onClick={close}>Events</Link>
          <div className="sub">{site.services.map(s => <Link key={s.slug} href={`/events/${s.slug}/`} onClick={close}>{s.name}</Link>)}</div></li>
        <li><Link href="/past-events/" onClick={close}>Past Events</Link></li>
        <li><Link href="/contact/" onClick={close}>Contact</Link></li>
      </ul>
    </nav></div></header>
  );
}
