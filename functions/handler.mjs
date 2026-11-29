export function parseDemoFields(body) {
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  const hotel = typeof body?.hotel === 'string' ? body.hotel.trim() : '';
  const message = typeof body?.message === 'string' ? body.message.trim() : '';
  if (!name || name.length > 120 || !hotel || hotel.length > 120 || /[\r\n\x00]/.test(name + hotel) || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length > 1000 || body?.consent !== true || body?.website) return null;
  return { name, email, hotel, message };
}

const allowedOrigins = new Set(['https://get.revenuemaster.io', 'https://revenuemaster-marketing.web.app', 'https://revenuemaster-marketing.firebaseapp.com']);

export async function handleDemoRequest(req, res, { send, limit }) {
  res.set('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).set('Allow', 'POST').json({ error: 'Method not allowed' });
  if (!allowedOrigins.has(req.get('origin'))) return res.status(403).json({ error: 'Invalid origin' });
  if (!req.is('application/json')) return res.status(415).json({ error: 'Please use JSON' });
  if (!req.rawBody || req.rawBody.length > 4096) return res.status(413).json({ error: 'Request too large' });
  const fields = parseDemoFields(req.body);
  if (!fields) return res.status(400).json({ error: 'Please check the form fields' });
  try {
    if (!await limit(req.ip || 'unknown')) return res.status(429).set('Retry-After', '900').json({ error: 'Please try again later' });
    const id = await send(fields);
    return res.status(200).json({ id, status: 'sent' });
  } catch {
    return res.status(503).json({ error: 'Could not send the request. Please try again later or email info@revenuemaster.io.' });
  }
}
