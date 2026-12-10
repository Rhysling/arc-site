// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}

	// Cloudflare Turnstile client API (loaded from challenges.cloudflare.com).
	interface Window {
		turnstile?: {
			render(
				container: HTMLElement | string,
				options: {
					sitekey: string;
					action?: string;
					theme?: 'auto' | 'light' | 'dark';
					callback?: (token: string) => void;
					'expired-callback'?: () => void;
					'error-callback'?: () => void;
				}
			): string;
			reset(widgetId?: string): void;
			remove(widgetId?: string): void;
		};
	}
}

export {};
