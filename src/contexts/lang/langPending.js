/**
 * Set on `<html>` while the page waits for the language of the reader :
 * `themes/base.css` hides the page under it, `getLangScript` sets it, and
 * `LangProvider` takes it off.
 *
 * @type {string}
 */
const LANG_PENDING = 'data-lang-pending' ;

export default LANG_PENDING ;
