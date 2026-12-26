/**
 * Theme Configuration
 *
 * Master switch for Christmas theme decorations. The client also checks the
 * annual holiday window, so a rebuild is not needed at the season boundaries.
 */
export const ENABLE_CHRISTMAS_THEME = true;

/** December 18 through January 8, inclusive, in the visitor's local date. */
export function isChristmasSeason(date = new Date()): boolean {
	const month = date.getMonth();
	const day = date.getDate();

	return (month === 11 && day >= 18) || (month === 0 && day <= 8);
}
