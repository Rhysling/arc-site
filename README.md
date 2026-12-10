## American Research Capital

Website for American Research Capital, built with SvelteKit (Svelte 5, runes mode) and TypeScript.
Content pages are prerendered; the contact form posts to a server endpoint (`/api/contact`) that
verifies a Cloudflare Turnstile token and sends email through Mailgun. Runs on Node 24 via
`@sveltejs/adapter-node`.

### Develop

```sh
npm install
cp .env.example .env   # Turnstile test keys; leave MAILGUN_API_KEY empty to log mail instead of sending
npm run dev            # http://localhost:5050
npm run check          # type-check
```

### Build and run

```sh
npm run build
node --env-file=.env server.js   # http://localhost:3000 (www.* and americanresearchcapital.com redirect to the canonical domain)
```

### Environment variables

Defined in `src/env.ts`.

| Variable               | Notes                                                                   |
| ---------------------- | ----------------------------------------------------------------------- |
| `TURNSTILE_SITE_KEY`   | Public, inlined at build time. Defaults to the production key.          |
| `TURNSTILE_SECRET_KEY` | Secret. Required to accept contact form submissions.                    |
| `MAILGUN_API_KEY`      | Secret. Required to send email (in dev, mail is logged if unset).       |
| `MAILGUN_DOMAIN`       | Default `american-research-capital.net`.                                |
| `MAILGUN_API_BASE`     | Default `https://api.mailgun.net` (`https://api.eu.mailgun.net` for EU). |
| `CONTACT_FROM`         | Default `ARC Website <contact@american-research-capital.net>`.          |
| `CONTACT_TO`           | Default `contact@american-research-capital.com`.                        |
