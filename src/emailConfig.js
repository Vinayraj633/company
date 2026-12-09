// ---------------------------------------------------------------------------
// EmailJS settings  (https://www.emailjs.com)  -> paste YOUR three values here.
// These are public identifiers, it is normal for them to be visible in the website code.
// Dashboard:  Email Services -> Service ID | Email Templates -> Template ID | Account -> Public Key
// ---------------------------------------------------------------------------
export const EMAILJS = {
  serviceId:  import.meta.env.VITE_EMAILJS_SERVICE_ID  || 'service_h41gin4',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_9yemvzn',
  publicKey:  import.meta.env.VITE_EMAILJS_PUBLIC_KEY  || '61DSjIdHHOd_FI9mr',
};

export const emailJsReady = () =>
  Object.values(EMAILJS).every((v) => v && !String(v).startsWith('YOUR_'));
