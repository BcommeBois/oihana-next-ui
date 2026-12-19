/**
 * Where a season is carried on the page.
 *
 * The season of the day and the reader's refusal of it are TWO attributes of
 * `<html>`, never one : an absent season means there is nothing to offer (no
 * switch is drawn), while a refused one still offers to turn it back on. The
 * CSS of the library (`themes/page-skin.css`) reads these names : they are not
 * options.
 *
 * @module themes/enums/seasons
 *
 * @example
 * ```jsx
 * import { SEASON_ATTRIBUTE , SEASON_OFF_ATTRIBUTE } from 'oihana-next-ui/themes/enums/seasons' ;
 *
 * <html { ...( season ? { [ SEASON_ATTRIBUTE ] : season , ...( refused ? { [ SEASON_OFF_ATTRIBUTE ] : 'true' } : {} ) } : {} ) }>
 * ```
 */

/**
 * The season of the day, on `<html>` : `data-season="winter"`.
 * @type {string}
 */
export const SEASON_ATTRIBUTE = 'data-season' ;

/**
 * This reader turned the season off, on `<html>` : `data-season-off="true"`.
 * @type {string}
 */
export const SEASON_OFF_ATTRIBUTE = 'data-season-off' ;

/**
 * The cookie keeping the reader's word, by default.
 * @type {string}
 */
export const SEASON_COOKIE = 'theme-season' ;

/**
 * The word that turns the seasons off, by default.
 * @type {string}
 */
export const SEASON_OFF = 'none' ;
