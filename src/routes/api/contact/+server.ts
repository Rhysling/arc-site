import { json } from '@sveltejs/kit';
import { dev } from '$app/env';
import {
	TURNSTILE_SECRET_KEY,
	MAILGUN_API_KEY,
	MAILGUN_API_BASE,
	MAILGUN_DOMAIN,
	CONTACT_FROM,
	CONTACT_TO
} from '$app/env/private';
import {
	isValidCompany,
	isValidEmail,
	isValidName,
	maxLengths,
	type ContactMessage
} from '#lib/contact.ts';
import type { RequestHandler } from './$types';

export const prerender = false;

const fail = (status: number, message: string) => json({ ok: false, message }, { status });

/** Strip characters that could break out of an email header value. */
const headerSafe = (v: string) => v.replace(/[\r\n<>"]/g, ' ').trim();

export const POST: RequestHandler = async ({ request, getClientAddress, fetch }) => {
	let body: Record<string, unknown>;
	try {
		body = await request.json();
	} catch {
		return fail(400, 'Invalid request.');
	}

	const field = (key: keyof ContactMessage) =>
		typeof body[key] === 'string' ? (body[key] as string).trim().slice(0, maxLengths[key]) : '';

	const msg: ContactMessage = {
		name: field('name'),
		email: field('email'),
		company: field('company'),
		phone: field('phone'),
		message: field('message')
	};
	const token = typeof body.token === 'string' ? body.token : '';

	if (!isValidName(msg.name) || !isValidEmail(msg.email) || !isValidCompany(msg.company)) {
		return fail(400, 'Please make the changes noted above.');
	}

	// 1. Verify the Cloudflare Turnstile token.
	if (!TURNSTILE_SECRET_KEY) {
		console.error('Contact form: TURNSTILE_SECRET_KEY is not set.');
		return fail(500, 'Something went wrong.  Please call or email us directly.');
	}
	if (!token) {
		return fail(400, 'Please complete the verification check.');
	}

	const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
		method: 'POST',
		body: new URLSearchParams({
			secret: TURNSTILE_SECRET_KEY,
			response: token,
			remoteip: getClientAddress()
		})
	});
	const verify = (await verifyRes.json().catch(() => null)) as {
		success?: boolean;
		'error-codes'?: string[];
	} | null;

	if (!verify?.success) {
		console.warn('Contact form: Turnstile verification failed', verify?.['error-codes']);
		return fail(403, 'The system thinks you are a robot.  Please call or email us directly.');
	}

	// 2. Send the email through Mailgun.
	const text = [
		'New inquiry from the American Research Capital website.',
		'',
		`Name:     ${msg.name}`,
		`Email:    ${msg.email}`,
		`Company:  ${msg.company}`,
		`Phone:    ${msg.phone || 'None'}`,
		'',
		'Message:',
		msg.message || 'None'
	].join('\n');

	if (!MAILGUN_API_KEY) {
		if (dev) {
			console.log('Contact form (MAILGUN_API_KEY not set; not sending):\n' + text);
			return json({ ok: true });
		}
		console.error('Contact form: MAILGUN_API_KEY is not set.');
		return fail(500, 'Something went wrong.  Please call or email us directly.');
	}

	const mail = new URLSearchParams({
		from: CONTACT_FROM,
		to: CONTACT_TO,
		subject: `ARC Web Inquiry: ${headerSafe(msg.name)} (${headerSafe(msg.company)})`,
		text,
		'h:Reply-To': `"${headerSafe(msg.name)}" <${headerSafe(msg.email)}>`
	});

	const mailRes = await fetch(`${MAILGUN_API_BASE}/v3/${MAILGUN_DOMAIN}/messages`, {
		method: 'POST',
		headers: {
			Authorization: 'Basic ' + Buffer.from(`api:${MAILGUN_API_KEY}`).toString('base64')
		},
		body: mail
	});

	if (!mailRes.ok) {
		console.error('Contact form: Mailgun error', mailRes.status, await mailRes.text());
		return fail(502, 'Something went wrong.  Please call or email us directly.');
	}

	return json({ ok: true });
};
