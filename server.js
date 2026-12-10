// Production server: wraps the SvelteKit adapter-node handler.
//
// The redirect has to happen here rather than in src/hooks.server.ts, because the
// adapter serves prerendered pages (every content page) before hooks run.
// Environment variables (PORT, ADDRESS_HEADER, PROTOCOL_HEADER, ...) are read by
// the adapter's handler as usual.
import http from 'node:http';
import process from 'node:process';
import { handler } from './build/handler.js';

const CANONICAL_HOST = process.env.CANONICAL_HOST || 'american-research-capital.com';
const host = process.env.HOST || '0.0.0.0';
const port = Number(process.env.PORT || 3000);

const server = http.createServer((req, res) => {
	// www.american-research-capital.com/... -> https://american-research-capital.com/...
	const requestHost = (req.headers.host || '').toLowerCase().split(':')[0];
	if (requestHost === `www.${CANONICAL_HOST}`) {
		res.writeHead(301, { location: `https://${CANONICAL_HOST}${req.url || '/'}` });
		res.end();
		return;
	}

	handler(req, res, () => {
		res.statusCode = 404;
		res.end();
	});
});

server.listen(port, host, () => {
	console.log(`Listening on http://${host}:${port}`);
});

// Graceful shutdown (Fly sends SIGINT/SIGTERM on deploys and restarts).
function shutdown() {
	server.closeIdleConnections();
	server.close(() => process.exit(0));
	setTimeout(() => process.exit(0), 10_000).unref();
}
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
