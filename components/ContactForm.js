'use client';
import { useState } from 'react';
import { site } from '../data/site';
export default function ContactForm() {
  const [state, setState] = useState('idle');
  async function submit(e) {
    e.preventDefault();
    if (!site.formEndpoint) return setState('done'); // demo mode until formEndpoint is set
    setState('sending');
    try {
      const r = await fetch(site.formEndpoint, { method: 'POST', body: new FormData(e.target), headers: { Accept: 'application/json' } });
      setState(r.ok ? 'done' : 'error');
    } catch { setState('error'); }
  }
  if (state === 'done') return <p>Thanks. We will be in touch soon.</p>;
  return (
    <form onSubmit={submit}>
      <input name="name" required placeholder="Your name" aria-label="Your name" />
      <input name="email" type="email" required placeholder="Email" aria-label="Email" />
      <select name="type" aria-label="Event type"><option>Event type</option>{site.services.map(s => <option key={s.slug}>{s.name}</option>)}</select>
      <textarea name="details" rows="4" placeholder="What are you planning?" aria-label="Details" />
      <button className="btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending...' : 'Send enquiry'}</button>
      {state === 'error' && <p>Something went wrong. Please email us instead.</p>}
    </form>
  );
}
