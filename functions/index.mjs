import { onRequest } from 'firebase-functions/v2/https';
import { defineSecret } from 'firebase-functions/params';
import { initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { createHash } from 'node:crypto';
import { handleDemoRequest } from './handler.mjs';
import { sendDemoEmail } from './demo-email.mjs';
import { consumeDemoQuota } from './limits.mjs';

initializeApp();
const apiKey = defineSecret('MARKETING_RESEND_API_KEY');
const fromEmail = defineSecret('MARKETING_RESEND_FROM_EMAIL');
const db = getFirestore();

async function limit(ip) {
  const ipKey = createHash('sha256').update(`${apiKey.value()}:${ip}`).digest('hex');
  return consumeDemoQuota(db, ipKey);
}

export const marketingDemoRequest = onRequest({
  region: 'europe-west1', memory: '256MiB', cpu: 'gcf_gen1', concurrency: 1, maxInstances: 2, timeoutSeconds: 30,
  invoker: 'public', secrets: [apiKey, fromEmail],
}, (req, res) => handleDemoRequest(req, res, {
  limit,
  send: fields => sendDemoEmail(fields, { resendApiKey: apiKey.value(), resendFromEmail: fromEmail.value() }),
}));
