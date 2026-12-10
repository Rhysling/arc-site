/** Contact form fields and validation shared by the page and the API endpoint. */

export interface ContactMessage {
	name: string;
	email: string;
	company: string;
	phone: string;
	message: string;
}

export const maxLengths: Record<keyof ContactMessage, number> = {
	name: 200,
	email: 254,
	company: 200,
	phone: 50,
	message: 5000
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const isValidName = (v: string) => v.trim().length > 2;
export const isValidCompany = (v: string) => v.trim().length > 2;
export const isValidEmail = (v: string) => emailPattern.test(v.trim());
