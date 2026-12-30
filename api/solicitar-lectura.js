const nodemailer = require('nodemailer');

// Pedido de una lectura de eneagrama:
// 1) a Vero le llega un mail con la solicitud,
// 2) a Vero le llega un WhatsApp (si está configurado CALLMEBOT_APIKEY),
// 3) a la persona le llega por mail el cuestionario de la lectura profunda,
// 4) queda una fila en la planilla (si está SHEETS_WEBHOOK_URL).

const MAIL_VERO = 'mverogil@gmail.com';
const WA_VERO = process.env.VERO_WA_PHONE || '5491149169532';

const SERIF = "'Playfair Display',Georgia,serif", SANS = "'Red Hat Display',Helvetica,Arial,sans-serif";
const P = 'margin:0 0 14px;font-size:15px;color:#2A0912;line-height:1.7;font-family:' + SANS;
const BOTON = 'display:inline-block;padding:14px 26px;background:#470F23;color:#F6EEE3;text-decoration:none;border-radius:999px;font-weight:bold;font-size:15px;font-family:' + SANS;
const BOTON_ALT = 'display:inline-block;padding:12px 24px;border:2px solid #470F23;color:#470F23;text-decoration:none;border-radius:999px;font-weight:bold;font-size:14px;font-family:' + SANS;

function esc(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/\n/g, '<br>');
}
function limpiar(s, max) { return String(s || '').trim().slice(0, max || 500); }

function envolver(contenido) {
  return '<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=Red+Hat+Display:wght@400;600&display=swap" rel="stylesheet"></head>' +
    '<body style="margin:0;padding:24px 10px;background:#F6EEE3">' +
    '<div style="max-width:600px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #E6D6C8">' +
    '<div style="background:#470F23;padding:26px 30px;text-align:center"><a href="https://bioeneagrama.com" style="text-decoration:none"><img src="https://bioeneagrama.com/assets/img/logo-horiz-claro.png" alt="Bioeneagrama · Verónica Gil" width="240" style="display:inline-block;width:240px;max-width:80%;height:auto;border:0"></a></div>' +
    '<div style="padding:30px">' + contenido + '</div>' +
    '<div style="padding:20px 30px 26px;text-align:center;border-top:1px solid #F0E6DA"><p style="margin:0;font-size:12px;color:#6E5B45;font-family:' + SANS + '">Bioeneagrama · Verónica Gil · <a href="https://bioeneagrama.com" style="color:#470F23">bioeneagrama.com</a></p></div>' +
    '</div></body></html>';
}

function mailPersona(d, base) {
  const nombre = d.nombre.split(' ')[0] || d.nombre;
  const cues = base + '/cuestionario.html?email=' + encodeURIComponent(d.email) + (d.whatsapp ? '&tel=' + encodeURIComponent(d.whatsapp) : '');
  const sinTest = d.test !== 'si';
  const pasoTest = sinTest
    ? '<p style="' + P + '"><strong style="color:#470F23">Antes del cuestionario, hacé el test.</strong> Es gratuito y lleva entre 15 y 20 minutos. Usá este mismo mail, así puedo vincular tus resultados con tu cuestionario.</p>' +
      '<p style="margin:0 0 26px"><a href="' + base + '/test.html" style="' + BOTON_ALT + '">Hacer el test</a></p>'
    : '';
  return envolver(
    '<p style="margin:0 0 6px;font-size:11px;letter-spacing:2px;text-transform:uppercase;font-weight:bold;color:#B83E1A;font-family:' + SANS + '">Lectura de Bioeneagrama</p>' +
    '<h1 style="margin:0 0 16px;font-size:30px;line-height:1.15;font-weight:normal;color:#2A0912;font-family:' + SERIF + '">Hola ' + esc(nombre) + ', <em style="color:#B83E1A">recibí tu solicitud.</em></h1>' +
    '<p style="' + P + '">Gracias por elegir dar este paso. Para preparar tu lectura profunda necesito conocerte un poco más.</p>' +
    pasoTest +
    '<p style="' + P + '"><strong style="color:#470F23">' + (sinTest ? 'Después' : 'Ahora') + ', completá el cuestionario de la lectura.</strong> Son 15 preguntas breves sobre tu historia y tu momento actual. Respondé de manera sintética y honesta, a tu ritmo.</p>' +
    '<p style="margin:0 0 26px"><a href="' + cues + '" style="' + BOTON + '">Completar el cuestionario</a></p>' +
    '<div style="background:#F6EEE3;border-radius:12px;padding:18px 20px;margin:0 0 8px">' +
    '<p style="margin:0;font-size:14px;color:#470F23;line-height:1.6;font-family:' + SANS + '">Al finalizar el cuestionario, el siguiente paso es enviar los resultados y solicitar un turno para la consulta.</p></div>' +
    '<p style="margin:22px 0 0;font-size:14px;color:#6E5B45;line-height:1.6;font-family:' + SANS + '">Si tenés alguna duda, respondé este mail o escribime por WhatsApp al +54 9 11 4916-9532.<br>Verónica Gil</p>'
  );
}

function mailVero(d) {
  const fila = (k, v) => '<tr><td style="padding:8px 12px 8px 0;font-weight:bold;color:#470F23;vertical-align:top;font-family:' + SANS + ';font-size:14px;white-space:nowrap">' + k + '</td><td style="padding:8px 0;color:#2A0912;font-family:' + SANS + ';font-size:14px;line-height:1.6">' + v + '</td></tr>';
  const wa = d.whatsapp ? '<a href="https://wa.me/' + d.whatsapp.replace(/\D/g, '') + '" style="color:#470F23">' + esc(d.whatsapp) + '</a>' : '—';
  return envolver(
    '<p style="margin:0 0 6px;font-size:11px;letter-spacing:2px;text-transform:uppercase;font-weight:bold;color:#B83E1A;font-family:' + SANS + '">Nueva solicitud</p>' +
    '<h1 style="margin:0 0 16px;font-size:28px;line-height:1.15;font-weight:normal;color:#2A0912;font-family:' + SERIF + '">Pidieron una <em style="color:#B83E1A">lectura de eneagrama</em></h1>' +
    '<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 18px">' +
    fila('Nombre', esc(d.nombre)) +
    fila('Mail', '<a href="mailto:' + esc(d.email) + '" style="color:#470F23">' + esc(d.email) + '</a>') +
    fila('WhatsApp', wa) +
    fila('¿Hizo el test?', d.test === 'si' ? 'Sí' : 'Todavía no') +
    fila('Mensaje', d.mensaje ? esc(d.mensaje) : '—') +
    '</table>' +
    '<p style="' + P + '">Ya le llegó automáticamente el cuestionario de la lectura profunda. Cuando lo complete, vas a recibir sus respuestas en otro mail.</p>'
  );
}

async function avisarWhatsApp(d) {
  const key = process.env.CALLMEBOT_APIKEY;
  if (!key) return 'sin-configurar';
  const txt = '🌀 Nueva solicitud de lectura de eneagrama\n' +
    '👤 ' + d.nombre + '\n📧 ' + d.email + (d.whatsapp ? '\n📱 ' + d.whatsapp : '') +
    '\n¿Hizo el test? ' + (d.test === 'si' ? 'Sí' : 'Todavía no') +
    (d.mensaje ? '\n💬 ' + d.mensaje : '') + '\nYa le llegó el cuestionario por mail.';
  const url = 'https://api.callmebot.com/whatsapp.php?phone=' + encodeURIComponent(WA_VERO) + '&text=' + encodeURIComponent(txt) + '&apikey=' + encodeURIComponent(key);
  const r = await fetch(url);
  if (!r.ok) throw new Error('callmebot ' + r.status);
  return 'ok';
}

async function guardarEnSheets(d, now) {
  const url = process.env.SHEETS_WEBHOOK_URL;
  if (!url) return;
  await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ source: 'solicitud-lectura', fecha: now.toISOString().slice(0, 10), hora: now.toISOString().slice(11, 16), timestamp: now.toISOString(), ...d }),
    redirect: 'follow'
  });
}

module.exports = async function (req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const b = req.body || {};
  const d = {
    nombre: limpiar(b.nombre, 120),
    email: limpiar(b.email, 160).toLowerCase(),
    whatsapp: limpiar(b.whatsapp, 40),
    test: b.test === 'si' ? 'si' : 'no',
    mensaje: limpiar(b.mensaje, 1000)
  };
  if (!d.nombre || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return res.status(400).json({ error: 'datos' });
  if (b.website) return res.status(200).json({ ok: true }); // trampa para robots

  const GMAIL_USER = process.env.GMAIL_USER, GMAIL_PASS = process.env.GMAIL_APP_PASSWORD;
  if (!GMAIL_USER || !GMAIL_PASS) return res.status(500).json({ error: 'mail-sin-configurar' });

  const host = String(req.headers['x-forwarded-host'] || req.headers.host || 'bioeneagrama.com');
  const base = /(^|\.)bioeneagrama\.com$|\.vercel\.app$/.test(host) ? 'https://' + host : 'https://bioeneagrama.com';
  const transporter = nodemailer.createTransport({ service: 'gmail', auth: { user: GMAIL_USER, pass: GMAIL_PASS } });
  const now = new Date();

  // El mail del cuestionario a la persona es lo esencial: si falla, se avisa en pantalla
  try {
    await transporter.sendMail({
      from: '"Verónica Gil · Bioeneagrama" <' + GMAIL_USER + '>',
      to: d.email,
      replyTo: MAIL_VERO,
      subject: 'Tu lectura de Bioeneagrama · el cuestionario para prepararla',
      html: mailPersona(d, base)
    });
  } catch (e) {
    console.error('solicitar-lectura mail persona:', e.message);
    return res.status(500).json({ error: 'mail-persona' });
  }

  const extra = await Promise.allSettled([
    transporter.sendMail({
      from: '"Bioeneagrama" <' + GMAIL_USER + '>',
      to: Array.from(new Set([MAIL_VERO, GMAIL_USER])).join(', '),
      replyTo: d.email,
      subject: '🌀 Solicitud de lectura — ' + d.nombre,
      html: mailVero(d)
    }),
    avisarWhatsApp(d),
    guardarEnSheets(d, now)
  ]);
  extra.forEach((r, i) => { if (r.status === 'rejected') console.error('solicitar-lectura paso ' + i + ':', r.reason && r.reason.message); });

  res.status(200).json({
    ok: true,
    mailVero: extra[0].status === 'fulfilled',
    whatsapp: extra[1].status === 'fulfilled' ? extra[1].value : 'error'
  });
};
