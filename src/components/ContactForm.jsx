import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { services, contact } from '../data/siteData';
import { EMAILJS, emailJsReady } from '../emailConfig';

const mailHint = String(contact.email).includes('@') ? ` Please email us at ${contact.email}.` : '';

export default function ContactForm() {
  const [status, setStatus] = useState({ ok: true, text: '' });
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    const d = new FormData(form);
    if (d.get('website')) return;                       // hidden spam-trap field: bots fill it, people don't

    if (!emailJsReady()) {
      setStatus({ ok: false, text: `The enquiry form is not configured yet.${mailHint}` });
      return;
    }
    const service = String(d.get('service') || 'General enquiry');
    const params = {
      from_name: d.get('name'),
      reply_to: d.get('email'),
      phone: d.get('phone') || 'Not provided',
      service,
      subject: `Website enquiry: ${service}`,
      message: d.get('message'),
      sent_at: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
    };

    setBusy(true); setStatus({ ok: true, text: '' });
    try {
      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ service_id: EMAILJS.serviceId, template_id: EMAILJS.templateId, user_id: EMAILJS.publicKey, template_params: params })
      });
      if (!res.ok) throw new Error((await res.text().catch(() => '')) || 'send failed');
      setStatus({ ok: true, text: 'Thank you! Your enquiry was sent successfully. We will get back to you soon.' });
      form.reset();
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus({ ok: false, text: `Sorry, your enquiry could not be sent. Please try again later.${mailHint}` });
    } finally { setBusy(false); }
  }

  return (
    <form onSubmit={submit} className="contact-form glass">
      <h3>Send Us an Enquiry</h3>
      <div className="form-two">
        <label><small>FULL NAME *</small><input name="name" required maxLength={120} placeholder="Your name" /></label>
        <label><small>EMAIL ADDRESS *</small><input type="email" name="email" required maxLength={180} placeholder="you@example.com" /></label>
        <label><small>PHONE NUMBER</small><input type="tel" name="phone" maxLength={30} placeholder="Your phone number" /></label>
        <label><small>SERVICE REQUIRED</small>
          <select name="service" defaultValue="General enquiry">
            <option>General enquiry</option>
            {services.map(s => <option key={s.slug}>{s.name}</option>)}
          </select>
        </label>
      </div>
      <label><small>MESSAGE *</small><textarea name="message" required maxLength={5000} rows={5} placeholder="Tell us about your project..." /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, width: 0 }} />
      <button disabled={busy} className="btn" type="submit">{busy ? 'Sending...' : 'Submit Enquiry'} <ArrowRight size={17} /></button>
      <p role="status" aria-live="polite" className={status.ok ? 'form-ok' : 'form-err'}>{status.text}</p>
    </form>
  );
}
