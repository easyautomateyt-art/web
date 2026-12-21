// Servidor de la web pública de OneReserve (onereserve.es y onereserve.cat).
// Sirve las páginas generadas por build.mjs y recibe los formularios en /api/contact,
// que envía el correo por SMTP con las mismas variables de entorno que la web anterior
// (SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, FROM_EMAIL, TO_EMAIL).
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import 'dotenv/config';
import express from 'express';
import rateLimit from 'express-rate-limit';
import compression from 'compression';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'dist');
const ES = path.join(ROOT, 'onereserve.es');
const CAT = path.join(ROOT, 'onereserve.cat');
const CAT_LIVE = fs.existsSync(path.join(CAT, 'index.html'));
const port = process.env.PORT || 80;
const DEV_CAT_PORT = process.env.CAT_PORT; // solo en local: segundo puerto que hace de onereserve.cat

const app = express();
app.set('trust proxy', 1);
app.use(compression());
app.get('/healthz', (req, res) => res.status(200).send('OK'));
app.use(express.json({ limit: '256kb' }));

// ---------- formularios ----------
const contactLimiter = rateLimit({
  windowMs: process.env.CONTACT_RATE_WINDOW_MS ? Number(process.env.CONTACT_RATE_WINDOW_MS) : 60 * 60 * 1000,
  max: process.env.CONTACT_RATE_MAX ? Number(process.env.CONTACT_RATE_MAX) : 5,
  standardHeaders: true, legacyHeaders: false, message: { ok: false, error: 'rate_limited' },
});
const isValidEmail = (e) => typeof e === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
let transporter = null;
const getTransporter = async () => {
  if (transporter) return transporter;
  const nodemailer = (await import('nodemailer')).default;
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : undefined,
    secure: process.env.SMTP_SECURE === 'true',
    auth: process.env.SMTP_USER && process.env.SMTP_PASS ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });
  return transporter;
};

app.post('/api/contact', contactLimiter, async (req, res) => {
  try {
    const { name, email, message, accept, form, phone, business, type, team, lang, page, source } = req.body || {};
    if (!accept) return res.status(400).json({ ok: false, error: 'privacy_required' });
    if (!email || !message) return res.status(400).json({ ok: false, error: 'missing_fields' });
    if (!isValidEmail(email)) return res.status(400).json({ ok: false, error: 'invalid_email' });
    if (typeof name === 'string' && name.length > 200) return res.status(400).json({ ok: false, error: 'name_too_long' });
    if (typeof message !== 'string' || message.length < 3 || message.length > 5000) return res.status(400).json({ ok: false, error: 'invalid_message_length' });
    const short = (v) => (typeof v === 'string' ? v.slice(0, 300) : '');
    const isDemo = form === 'demo';
    // Los datos de la demo llegan como campos sueltos y también dentro del mensaje: en el correo van en una tabla.
    const rows = [['Nombre', short(name) || '-'], ['Email', email], ['Teléfono', short(phone)], ['Negocio', short(business)], ['Tipo de negocio', short(type)], ['Equipo', short(team)], ['Idioma', short(lang).toUpperCase()], ['Página', short(page)], ['Origen', short(source)]].filter(([, v]) => v);
    if (process.env.CONTACT_DRY_RUN === 'true') { // pruebas en local: no envía nada
      console.log('[contacto de prueba]', JSON.stringify({ isDemo, rows, message }));
      return res.json({ ok: true });
    }
    let t;
    try { t = await getTransporter(); } catch (e) { console.error('nodemailer:', e?.message); return res.status(500).json({ ok: false, error: 'mailer_unavailable' }); }
    const info = await t.sendMail({
      from: process.env.FROM_EMAIL || process.env.SMTP_USER || 'no-reply@onereserve.es',
      to: process.env.TO_EMAIL || 'admin@onereserve.es',
      replyTo: email,
      subject: `${isDemo ? 'Solicitud de demo' : 'Contacto web'} — ${short(business) || short(name) || 'Usuario'}`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join('\n') + `\n\nMensaje:\n${message}`,
      html: `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:15px;border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="color:#4A5C5A">${esc(k)}</td><td><strong>${esc(v)}</strong></td></tr>`).join('')}</table><hr/><p style="font-family:Arial,sans-serif;font-size:15px;white-space:pre-line">${esc(message)}</p>`,
    });
    console.log('Correo de contacto enviado:', info?.messageId || '');
    return res.json({ ok: true });
  } catch (err) {
    console.error('Error en /api/contact:', err);
    return res.status(500).json({ ok: false, error: 'server_error' });
  }
});

// ---------- direcciones de la web anterior ----------
const OLD = {
  '/es': '/', '/es/servicios': '/funciones/', '/es/servicios/peluquerias': '/para/peluquerias/', '/es/servicios/estetica': '/para/estetica/',
  '/es/servicios/restaurantes': '/funciones/', '/es/servicios/carnicerias': '/funciones/', '/es/servicios/panaderias': '/funciones/',
  '/es/sobre': '/nosotros/', '/es/contacto': '/contacto/', '/es/aviso-legal': '/aviso-legal/', '/es/politica-privacidad': '/privacidad/',
  '/ca/serveis': '/ca/funcions/', '/ca/serveis/perruqueries': '/ca/per-a/perruqueries/', '/ca/serveis/estetica': '/ca/per-a/estetica/',
  '/ca/serveis/restaurants': '/ca/funcions/', '/ca/serveis/carnisseries': '/ca/funcions/', '/ca/serveis/forns': '/ca/funcions/',
  '/ca/sobre': '/ca/nosaltres/', '/ca/politica-privacitat': '/ca/privacitat/',
  '/en/services': '/en/features/', '/en/services/hair-salons': '/en/for/hair-salons/', '/en/services/beauty-centres': '/en/for/aesthetics/',
  '/en/services/restaurants': '/en/features/', '/en/services/butcher-shops': '/en/features/', '/en/services/bakeries': '/en/features/',
  '/en/privacy-policy': '/en/privacy/',
};
const isCat = (req) => CAT_LIVE && (/(^|\.)onereserve\.cat$/i.test(req.hostname) || (DEV_CAT_PORT && String(req.socket.localPort) === String(DEV_CAT_PORT)));
const CAT_ORIGIN = DEV_CAT_PORT ? `http://localhost:${DEV_CAT_PORT}` : 'https://onereserve.cat';

app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return next();
  const p = req.path.replace(/\/+$/, '') || '/';
  if (isCat(req)) return next();
  if (/^www\./i.test(req.hostname)) return res.redirect(301, 'https://' + req.hostname.slice(4) + req.originalUrl);
  // Con onereserve.cat conectado, el catalán deja de vivir en onereserve.es/ca/
  if (CAT_LIVE && (p === '/ca' || p.startsWith('/ca/'))) {
    const to = OLD[p] || p;
    return res.redirect(301, CAT_ORIGIN + (to.replace(/^\/ca/, '') || '/'));
  }
  if (OLD[p]) return res.redirect(301, OLD[p]);
  next();
});

// Sin ETag ni Last-Modified: al desplegar, todos los archivos quedan con fecha de 1980, y el ETag de serve-static
// (tamaño + fecha) no cambiaba si una página nueva medía lo mismo que la anterior: el navegador recibía «304, no ha
// cambiado» y seguía con la página vieja. Así cada visita descarga el HTML actual; CSS, JS y logo llevan ?v= propio.
const staticOpts = {
  redirect: true,
  etag: false,
  lastModified: false,
  setHeaders: (res, file) => {
    if (file.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache');
    else res.setHeader('Cache-Control', 'public, max-age=3600');
  },
};
const esStatic = express.static(ES, staticOpts);
const catStatic = CAT_LIVE ? express.static(CAT, staticOpts) : null;
app.use((req, res, next) => (isCat(req) ? catStatic : esStatic)(req, res, next));

// Lo que no existe: página 404 del idioma de la dirección, con su código 404 (los buscadores no la indexan)
app.use((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return res.status(404).json({ ok: false, error: 'not_found' });
  const m = !isCat(req) && req.path.match(/^\/(en|ca)(\/|$)/);
  const file = path.join(isCat(req) ? CAT : ES, m ? m[1] : '', '404.html');
  res.status(404).set('Cache-Control', 'no-cache');
  if (fs.existsSync(file)) return res.sendFile(file);
  res.type('text/plain').send('404');
});

const host = process.env.HOST || '0.0.0.0';
const server = app.listen(port, host, () => console.log(`Web de OneReserve en ${host}:${port} (catalán en ${CAT_LIVE ? 'onereserve.cat' : 'onereserve.es/ca'})`));
if (DEV_CAT_PORT) app.listen(DEV_CAT_PORT, host);
for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => { server.close(); process.exit(0); });
process.on('uncaughtException', (e) => console.error('Excepción no controlada:', e?.stack || e));
process.on('unhandledRejection', (e) => console.error('Promesa rechazada:', e));
