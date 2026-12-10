export interface SiteRoute {
	title: string;
	slug: string;
	children: SiteRoute[];
}

export interface CaseStudy {
	slug: string;
	title: string;
	logoPath: string;
	siteUrl?: string;
}

export const caseStudies: CaseStudy[] = [
	{
		slug: 'hnu-photonics',
		title: 'Case - H Nu Photonics',
		logoPath: '/img/cases/logo-hnu-photonics.jpg',
		siteUrl: 'http://www.hnuphotonics.com/'
	},
	{
		slug: 'hawaii-bio',
		title: 'Case - Hawaii Biotech',
		logoPath: '/img/cases/logo-hawaii-bio.jpg',
		siteUrl: 'http://www.hibiotech.com/'
	},
	{
		slug: 'iq-analog',
		title: 'Case - IQ-Analog Corporation',
		logoPath: '/img/cases/logo-iq-analog.jpg',
		siteUrl: 'https://www.iqanalog.com/'
	},
	{
		slug: 'biomarker-strategies',
		title: 'Case - BioMarker Strategies',
		logoPath: '/img/cases/logo-bms.jpg',
		siteUrl: 'http://www.biomarkerstrategies.com/'
	},
	{
		slug: 'kineta',
		title: 'Case - Kineta, Inc.',
		logoPath: '/img/cases/logo-kineta.jpg',
		siteUrl: 'https://kinetabio.com/'
	}
];

export const siteRoot: SiteRoute = {
	title: 'Home',
	slug: '/',
	children: [
		{
			title: 'How ARC Works',
			slug: '/how-arc-works',
			children: [
				{ title: 'Working Capital', slug: '/working-capital', children: [] },
				{ title: 'The ARC Solution', slug: '/arc-solution', children: [] }
			]
		},
		{
			title: 'Case Studies',
			slug: '/case-studies',
			children: caseStudies.map((c) => ({ title: c.title, slug: `/case/${c.slug}`, children: [] }))
		},
		{ title: 'About Us', slug: '/about-us', children: [] },
		{ title: 'Contact Us', slug: '/contact-us', children: [] }
	]
};

export function findRoute(slug: string, node: SiteRoute = siteRoot): SiteRoute | null {
	if (node.slug === slug) return node;
	for (const child of node.children) {
		const found = findRoute(slug, child);
		if (found) return found;
	}
	return null;
}
