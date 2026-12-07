# Deploying Draft

Three pieces: **Firebase** (sign-in and database), **Vercel** (web app) and **your VPS** (research worker).
The web app and worker never call each other. They meet in Firestore, so the VPS needs no open ports.

You also need a **Tavily** API key (search, https://tavily.com), an API key for any OpenAI-compatible
**model** provider (OpenRouter by default), and **SMTP** credentials.

## 1. Firebase

1. Create a project at https://console.firebase.google.com.
2. **Authentication → Sign-in method:** enable *Google* and *Email/Password*.
3. **Firestore Database:** create it in production mode. Pick a region near your users and VPS; it cannot be changed later.
4. **Project settings → General:** add a Web app and copy `apiKey`, `authDomain`, `projectId` and `appId`.
5. **Project settings → Service accounts:** generate a private key, then encode the file:
   - Linux / Git Bash: `base64 -w0 service-account.json`
   - PowerShell: `[Convert]::ToBase64String([IO.File]::ReadAllBytes("service-account.json"))`

   Keep that file out of git.
6. Deploy the rules and indexes (**required**, queries fail without the indexes):

   ```bash
   pnpm dlx firebase-tools login
   pnpm dlx firebase-tools deploy --only firestore --project YOUR_PROJECT_ID
   ```

   Indexes take a few minutes to build.

## 2. Web app on Vercel

1. Push the repository to GitHub and import it in Vercel (framework: Next.js, package manager: pnpm).
2. Add every variable marked *web* or *shared* in [.env.example](.env.example).
   For a closed beta set `SIGNUP_ALLOWLIST`. Put your own email in `ADMIN_EMAILS`.
3. Deploy. Set `NEXT_PUBLIC_SITE_URL` to the final URL and redeploy if it changed.
4. In Firebase **Authentication → Settings → Authorized domains**, add your Vercel domain.

## 3. Worker on the VPS

With Docker installed:

```bash
git clone <your repo> draft && cd draft
cp .env.example .env.worker      # fill in the worker and shared values
docker compose -f docker-compose.worker.yml up -d --build
docker compose -f docker-compose.worker.yml logs -f
curl http://127.0.0.1:8787/health
```

In `.env.worker`, write values **without surrounding quotes**.

Without Docker (Node 22+ and pnpm):

```bash
pnpm install --prod
cp .env.example .env.local       # fill it in
pnpm dlx pm2 start "pnpm worker" --name draft-worker
```

Update later with `git pull` and the same `up -d --build` command.

## 4. Email

Test before inviting anyone:

```bash
docker compose -f docker-compose.worker.yml exec draft-worker node_modules/.bin/tsx worker/email-test.ts you@example.com
```

- Use port 587 or 465. Many VPS hosts block port 25.
- Set SPF, DKIM and DMARC records for your sending domain, or briefs will land in spam.
- A mailbox "app password" (Gmail and similar) works for a small beta but has low daily limits.
- Verification and password-reset emails are sent by Firebase, not by the worker. To send them from
  your domain, configure SMTP in **Authentication → Templates**.
- Swapping provider (Resend, Padimail): see [shared/email/README.md](shared/email/README.md).

## 5. Smoke test

1. Sign up, verify your email, sign in.
2. Create a desk from a preset. The studio shows the run moving from queued to a brief or a skip.
3. Open the brief and check several claims against their sources.
4. Confirm the email arrived and its unsubscribe link works.
5. Open `/admin`: the worker should show *Online*.

## Costs and safety

- Each run makes up to 4 advanced searches and at least 3 model calls. Token use per run is shown in `/admin`.
- `MAX_DESKS_PER_USER` and `MAX_RUNS_PER_USER_PER_DAY` limit each account, not the total.
  Keep `SIGNUP_ALLOWLIST` set and put a spending limit on your search and model accounts.

## Troubleshooting

| Symptom | Likely cause |
|---|---|
| Run stays "Queued" | Worker not running, or using a different Firebase project |
| Run "Failed" | Worker logs show the cause: model name, API key or quota |
| Page error mentioning an index | Step 1.6 not done, or indexes still building |
| Google sign-in popup fails | Domain missing from Authorized domains |
| "Sign-in failed" after Firebase succeeds | `FIREBASE_SERVICE_ACCOUNT_BASE64` wrong or from another project |
| No emails | Worker logs; run the email test; check `/admin` failed emails |
