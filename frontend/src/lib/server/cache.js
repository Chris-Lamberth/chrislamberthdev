/**
 * Lets Vercel's CDN serve CMS pages without waiting on a cold function.
 * Only call this for successful responses, so a CMS outage is never cached.
 */
export const cdnCache = {
	'cache-control': 'public, max-age=0, s-maxage=600, stale-while-revalidate=86400'
};
