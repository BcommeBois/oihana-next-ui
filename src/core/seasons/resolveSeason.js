/**
 * The shape of a day written `YYYY-MM-DD`.
 *
 * @type {RegExp}
 */
const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/ ;

/**
 * Whether a day `MM-DD` falls in a window `{ from , to }`, bounds included. A
 * window whose end comes before its start runs over the new year.
 *
 * @param {string} day
 * @param {{ from : string , to : string }} window
 * @returns {boolean}
 */
const isWithin = ( day , { from , to } = {} ) =>
{
    if ( typeof from !== 'string' || typeof to !== 'string' )
    {
        return false ;
    }

    return from <= to
        ? day >= from && day <= to
        : day >= from || day <= to ;
} ;

/**
 * Which season dresses the page today, and whether this reader turned it off.
 *
 * Three voices, in this order :
 *
 * 1. **The operator** (`forced`) : `off` turns the seasons off for everyone —
 *    nothing is answered, so no switch is offered either ; a season's name
 *    forces it out of its dates (to try it).
 * 2. **The reader** (`chosen`, usually a cookie) : a season's name asks for it ;
 *    `off` refuses the season. A refusal does NOT erase the season : it comes
 *    back as `refused : true` beside it, which is what keeps a switch to turn
 *    it back on — a refusal folded into the season would read as « no season ».
 * 3. **The calendar** : the first season, in the order of `seasons`, whose
 *    window holds `today`.
 *
 * Names are read trimmed and in lower case ; an unknown name is ignored.
 *
 * @module core/seasons/resolveSeason
 *
 * @param {Object} options
 * @param {string} options.today - Today, `YYYY-MM-DD` — in the readers' zone (see {@link module:core/date/todayIsoDay}).
 * @param {Object<string,{ from : string , to : string }>} options.seasons - Each season and its window, `MM-DD`.
 * @param {string} [options.forced] - The operator's word : a season, or `off`.
 * @param {string} [options.chosen] - The reader's word : a season, or `off`.
 * @param {string} [options.off='none'] - The word that turns the seasons off.
 *
 * @returns {{ season : string|null , refused : boolean }} `refused` is never true without a season.
 *
 * @example
 * ```js
 * import resolveSeason from 'oihana-next-ui/core/seasons/resolveSeason' ;
 *
 * const seasons =
 * {
 *     spring : { from : '03-20' , to : '04-10' } ,
 *     winter : { from : '12-20' , to : '01-02' } ,
 * } ;
 *
 * resolveSeason( { seasons , today : '2026-12-31' } ) ;                    // { season : 'winter' , refused : false }
 * resolveSeason( { seasons , today : '2026-12-31' , chosen : 'none' } ) ;  // { season : 'winter' , refused : true }
 * resolveSeason( { seasons , today : '2026-12-31' , forced : 'none' } ) ;  // { season : null , refused : false }
 * resolveSeason( { seasons , today : '2026-06-01' , forced : 'spring' } ) ; // { season : 'spring' , refused : false }
 * ```
 */
const resolveSeason = ( { today , seasons = {} , forced , chosen , off = 'none' } = {} ) =>
{
    const names = Object.keys( seasons ?? {} ) ;

    const read = value =>
    {
        const name = typeof value === 'string' ? value.trim().toLowerCase() : '' ;

        return name === off || names.includes( name ) ? name : undefined ;
    } ;

    const asked = read( forced ) ;

    if ( asked === off )
    {
        return { refused : false , season : null } ;
    }

    const wanted  = read( chosen ) ;
    const refused = wanted === off ;

    const day = typeof today === 'string' && ISO_DAY.test( today ) ? today.slice( 5 ) : null ;

    const season = asked
        ?? ( refused ? undefined : wanted )
        ?? ( day ? names.find( name => isWithin( day , seasons[ name ] ) ) : undefined )
        ?? null ;

    return { refused : season === null ? false : refused , season } ;
} ;

export default resolveSeason ;
