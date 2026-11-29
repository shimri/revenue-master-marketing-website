export async function sendDemoEmail(fields, config, request = fetch) {
  if (!config.resendApiKey || !config.resendFromEmail) throw new Error('Email delivery is not configured');
  const response = await request('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${config.resendApiKey}`, 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(20000),
    body: JSON.stringify({
      from: `Revenue Master website <${config.resendFromEmail}>`,
      to: ['info@revenuemaster.io'],
      reply_to: fields.email,
      subject: `Demo request — ${fields.hotel}`,
      text: `New demo request from the Revenue Master website\n\nName: ${fields.name}\nEmail: ${fields.email}\nHotel: ${fields.hotel}\n\n${fields.message || 'No message provided.'}\n\nThe visitor agreed to be contacted about this request.`,
    }),
  });
  if (!response.ok) throw new Error('Email submission failed');
  const result = await response.json();
  if (typeof result.id !== 'string' || !result.id) throw new Error('Email submission failed');
  return result.id;
}
