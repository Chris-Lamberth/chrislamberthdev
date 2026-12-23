import { writable } from 'svelte/store';

/** @typedef {'light' | 'dark'} Theme */

export const theme = writable(/** @type {Theme} */ ('light'));

const darkQuery = '(prefers-color-scheme: dark)';

/** @returns {Theme} */
const systemTheme = () => (matchMedia(darkQuery).matches ? 'dark' : 'light');

/** @param {Theme} newTheme */
function applyTheme(newTheme) {
	theme.set(newTheme);
	document.documentElement.dataset.theme = newTheme;
}

/**
 * Stores an override only while it differs from the system theme, so switching
 * back returns the visitor to following their system setting.
 * @param {Theme} newTheme
 */
export function updateTheme(newTheme) {
	applyTheme(newTheme);
	const maxAge = newTheme === systemTheme() ? 0 : 31536000;
	document.cookie = `theme=${newTheme};path=/;max-age=${maxAge};SameSite=Lax`;
}

/** Follows system theme changes unless the visitor has chosen a theme. */
export function followSystemTheme() {
	const query = matchMedia(darkQuery);
	const update = () => {
		if (!/(?:^|;\s*)theme=(?:light|dark)(?:;|$)/.test(document.cookie)) applyTheme(systemTheme());
	};
	query.addEventListener('change', update);
	return () => query.removeEventListener('change', update);
}

export function initializeTheme() {
	if (typeof document !== 'undefined') {
		theme.set(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
	}
}
