import { defineEnvVars } from '@sveltejs/kit/env';

const optional = (value: string | undefined) => value || undefined;

export const variables = defineEnvVars({
	TURNSTILE_SITE_KEY: {
		public: true,
		static: true,
		// The production site key is public, so it is safe to commit. Override it in .env
		// with Cloudflare's test key (1x00000000000000000000AA) for local development.
		schema: (value) => value || '0x4AAAAAAGpjca5VjmeKLc5w',
		description: 'Cloudflare Turnstile site key (public). Inlined at build time.'
	},
	TURNSTILE_SECRET_KEY: {
		schema: optional,
		description: 'Cloudflare Turnstile secret key. Required to accept contact form submissions.'
	},
	MAILGUN_API_KEY: {
		schema: optional,
		description: 'Mailgun sending API key. Required to send contact form email.'
	},
	MAILGUN_DOMAIN: {
		schema: (value) => value || 'american-research-capital.net',
		description: 'Mailgun sending domain.'
	},
	MAILGUN_API_BASE: {
		schema: (value) => value || 'https://api.mailgun.net',
		description: 'Mailgun API base URL. Use https://api.eu.mailgun.net for EU-region accounts.'
	},
	CONTACT_FROM: {
		schema: (value) => value || 'ARC Website <contact@american-research-capital.net>',
		description: 'From address for contact form email.'
	},
	CONTACT_TO: {
		schema: (value) => value || 'contact@american-research-capital.com',
		description: 'Recipient(s) for contact form email, comma separated.'
	}
});
