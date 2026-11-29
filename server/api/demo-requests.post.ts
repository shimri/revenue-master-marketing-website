import { sendDemoEmail } from '~/functions/demo-email.mjs';
import { parseDemoFields } from '~/functions/handler.mjs';

// Local preview route; Firebase Hosting forwards the public path to the deployed mail function.
const attempts = new Map<string, { count: number; expires: number }>();

export default defineEventHandler(async (event) => {
  if (!import.meta.dev) throw createError({ statusCode: 503, statusMessage: 'Demo delivery is not connected' });
  const hostname = getRequestURL(event).hostname;
  if (!['localhost', '127.0.0.1', '[::1]'].includes(hostname)) throw createError({ statusCode: 403, statusMessage: 'Local preview only' });
  const origin = getHeader(event, 'origin');
  if (origin && origin !== getRequestURL(event).origin) {
    throw createError({ statusCode: 403, statusMessage: 'Invalid origin' });
  }
  if (Number(getHeader(event, 'content-length')) > 4096) {
    throw createError({ statusCode: 413, statusMessage: 'Request too large' });
  }
  const raw = await readRawBody(event, 'utf8');
  if (!raw || Buffer.byteLength(raw) > 4096) throw createError({ statusCode: 400, statusMessage: 'Invalid request' });
  let body;
  try { body = JSON.parse(raw); } catch { throw createError({ statusCode: 400, statusMessage: 'Invalid request' }); }
  const fields = parseDemoFields(body);
  if (!fields) {
    throw createError({ statusCode: 400, statusMessage: 'Please check the form fields' });
  }
  const now = Date.now();
  for (const [key, value] of attempts) if (value.expires <= now) attempts.delete(key);
  const ip = getRequestIP(event) || 'local';
  const attempt = attempts.get(ip) || { count: 0, expires: now + 15 * 60 * 1000 };
  if (attempt.count >= 3) throw createError({ statusCode: 429, statusMessage: 'Please try again later' });
  attempt.count++;
  attempts.set(ip, attempt);
  try {
    const id = await sendDemoEmail(fields, useRuntimeConfig(event));
    return { id, status: 'sent' };
  } catch {
    throw createError({ statusCode: 503, statusMessage: 'Could not send the request' });
  }
});
