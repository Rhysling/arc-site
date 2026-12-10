import type { Handle } from '@sveltejs/kit/hooks';

/**
 * Unknown pages redirect to the home page (as the original site did) instead of
 * showing a 404. Only browser page requests are redirected; missing assets and
 * API calls still get a normal 404.
 */
export const handle: Handle = async ({ event, resolve }) => {
	const response = await resolve(event);

	if (
		response.status === 404 &&
		event.request.method === 'GET' &&
		event.request.headers.get('accept')?.includes('text/html')
	) {
		return new Response(null, { status: 302, headers: { location: '/' } });
	}

	return response;
};
