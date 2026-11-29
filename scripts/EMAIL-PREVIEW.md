# Demo request email

The local demo form sends to **info@revenuemaster.io** through the existing Resend account. Replies go to the visitor's work email. It shows success only after Resend accepts the message; this does not confirm inbox delivery.

Private settings belong in the ignored `.env.local` file, using the names in `.env.local.example`. `npm run dev -- --host 127.0.0.1 --port 4173` loads them. Use Node 20.12 or newer. Never put sending credentials in public runtime configuration or the tracked `.env` file.

`node scripts/test-demo-requests.mjs` checks the running preview's invalid-input handling and uses a fake sender for delivery and failure tests. It does not send real emails.

The public website submits to `/api/demo-requests`. Firebase Hosting forwards this path to `marketingDemoRequest` in `europe-west1`. The function uses Secret Manager values `MARKETING_RESEND_API_KEY` and `MARKETING_RESEND_FROM_EMAIL`; credentials never enter the generated website.

The function rejects other origins, invalid fields, oversized bodies and the hidden spam trap. Firestore transactions enforce five submissions per visitor in 15 minutes and 40 overall per hour, including failed delivery attempts. Only a salted hash of the visitor's IP is stored, with automatic expiry. No lead details are stored there.

Run `npm test` inside `functions` for delivery, validation and quota checks. Deploy only this website's function codebase with `firebase deploy --only functions:marketing --project revenue-master-21fea`, then publish the generated website with `firebase deploy --only hosting --project revenue-master-21fea`. This does not deploy the Revenue Master application.
