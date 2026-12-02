// Picker locale values. This fork exposes only English, German, and French.
export const LOCALES = ['de_001', 'en', 'fr_001'];

export const DEFAULT_LOCALE = 'en';

/** @param {string} value picker locale value @returns {string} URL slug */
export function localeToSlug(value) {
	if (!value || value === 'en') return 'en-001';
	return value.toLowerCase().replace(/_/g, '-');
}

/** Every URL slug that has a locale route, deduplicated. */
export const LOCALE_SLUGS = [...new Set(LOCALES.map(localeToSlug))];

/** BCP 47 tag for a slug ("fr-001" -> "fr-001"). @param {string} slug */
export function slugToTag(slug) {
	const [lang, region] = slug.split('-');
	return region ? `${lang}-${region.length === 2 ? region.toUpperCase() : region}` : lang;
}

const RTL = new Set(['ar', 'ur', 'he', 'fa']);
/** @param {string} slug */
export function isRtlSlug(slug) {
	return RTL.has(slug.split('-')[0]);
}

/**
 * Route a visitor to one of this fork's locale pages.
 * @param {readonly string[]} languages
 * @returns {string} a path such as "/de-001/", "/en-001/", or "/fr-001/"
 */
export function routeForLanguages(languages) {
	for (const raw of languages) {
		const parts = String(raw).trim().replace(/_/g, '-').toLowerCase().split('-').filter(Boolean);
		const lang = parts[0];
		if (!lang) continue;

		const region = parts.find((p, i) => i > 0 && /^([a-z]{2}|\d{3})$/.test(p));
		if (region && LOCALE_SLUGS.includes(`${lang}-${region}`)) return `/${lang}-${region}/`;
		if (LOCALE_SLUGS.includes(`${lang}-001`)) return `/${lang}-001/`;
	}
	return '/en-001/';
}
