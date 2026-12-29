/**
 * A value written in the source of an inline script. A text that holds
 * `</script>` would close the script : its `<` is escaped.
 *
 * @module helpers/toScriptLiteral
 *
 * @param {*} value - What JSON can hold. `undefined` is written `null`.
 * @returns {string}
 *
 * @example
 * ```js
 * const script = `const key = ${ toScriptLiteral( storageKey ) } ;` ;
 * ```
 */
const toScriptLiteral = value => JSON.stringify( value ?? null ).replaceAll( '<' , '\\u003c' ) ;

export default toScriptLiteral ;
