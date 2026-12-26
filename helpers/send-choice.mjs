// The API lets this site call only this route. Previews and local work send nothing.
const CHOICES_URL = 'https://api.revenuemaster.io/api/cookie-choices';
const SITE_HOST = 'get.revenuemaster.io';

/** Puts a cookie choice on our server. keepalive, because declining can reload the page at once. */
export async function sendChoice(choice, { hostname = globalThis.location?.hostname, fetch = globalThis.fetch } = {}) {
  if (hostname !== SITE_HOST) return false;
  const response = await fetch(CHOICES_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'omit',
    keepalive: true,
    body: JSON.stringify({ ...choice, site: 'website' }),
  });
  return response.ok;
}
