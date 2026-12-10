import { error } from '@sveltejs/kit';
import { caseStudies } from '#lib/site.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => caseStudies.map(({ slug }) => ({ slug }));

export const load: PageLoad = ({ params }) => {
	const study = caseStudies.find((c) => c.slug === params.slug);
	if (!study) error(404, 'Not found');
	return { study };
};
