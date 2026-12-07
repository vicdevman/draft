# Email module

Everything that sends email goes through `sendEmail()` in `index.ts`. Only the worker sends email.

| `EMAIL_PROVIDER` | Needs |
|---|---|
| `smtp` (default) | `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` |
| `resend` | `RESEND_API_KEY` |
| `console` | nothing; local development only, refused in production |

All providers need `EMAIL_FROM`; `EMAIL_REPLY_TO` is optional.

## Adding a provider (e.g. Padimail)

If the service offers SMTP, you need no code: set `EMAIL_PROVIDER=smtp` and its host and credentials.

For an HTTP API, copy `providers/resend.ts` to `providers/padimail.ts`, change the URL, headers and
body to match the service's documentation, then add `padimail: padimailProvider` to the `providers`
map in `index.ts`. The contract is the `EmailProvider` interface in `types.ts`:

- `verify()` throws if the configuration is unusable.
- `send()` throws on failure. The worker retries with backoff.
- Pass `headers` through, so one-click unsubscribe keeps working.

Check it with `pnpm email:test you@example.com`.
