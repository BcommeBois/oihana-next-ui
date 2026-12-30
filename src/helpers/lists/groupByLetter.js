import foldText from '../strings/foldText' ;

const ALPHABET = [ ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ' ] ;

const LETTER = /\p{L}/u ;

/** The Georgian letters of today : their capitals are for whole words, never for a first letter. */
const GEORGIAN = /[\u10D0-\u10FF]/ ;

const capitalOf = letter => GEORGIAN.test( letter ) ? letter : letter.toUpperCase() ;

/** What starts with something else than a letter. */
const OTHER = '#' ;

/**
 * Entries under their first letter, for an index beside a list : « Écran » and « école »
 * are under the E, « 3D » and an empty text under « # », at the end.
 *
 * The letters from A to Z are all there, `disabled` when nothing is under them. A letter
 * of another alphabet comes after them, when there is one, in the order of Unicode : the
 * same on the server and in every browser.
 *
 * Entries keep the order they came in : sort them first, with `sortByLabel` for one.
 *
 * @module helpers/lists/groupByLetter
 *
 * @template T
 * @param {T[]} [entries]
 * @param {Object} [options]
 * @param {boolean} [options.full=true] - Keeps the letters with nothing under them.
 * @param {string} [options.otherHint] - What « # » means, for the bubble and a screen reader : « Digits and others ».
 * @param {string} [options.prefix='letter'] - Put before each letter, in the `id` of its group.
 * @param {( entry : T ) => string} [options.read] - The text of an entry, its `label` by default.
 * @returns {{ disabled : boolean , entries : T[] , hint? : string , id : string , label : string }[]}
 *
 * @example
 * ```js
 * groupByLetter( [ { label : 'Écran' } , { label : 'Lampe' } ] , { full : false } ) ;
 * // [ { id : 'letter-E' , label : 'E' , disabled : false , entries : [ … ] } , { id : 'letter-L' , … } ]
 * ```
 */
const groupByLetter = ( entries , { full = true , otherHint , prefix = 'letter' , read = entry => entry?.label } = {} ) =>
{
    const groups = new Map( ALPHABET.map( letter => [ letter , [] ] ) ) ;

    for ( const entry of entries ?? [] )
    {
        // « ﬁ » written in one character, or a wide « Ａ », is under its plain letter.
        const [ start = '' ] = foldText( String( read( entry ) ?? '' ).trim().normalize( 'NFKD' ) ) ;

        const letter = LETTER.test( start ) ? capitalOf( start ) : OTHER ;

        if ( !groups.has( letter ) )
        {
            groups.set( letter , [] ) ;
        }

        groups.get( letter ).push( entry ) ;
    }

    const others = [ ...groups.keys() ].filter( letter => letter !== OTHER && !ALPHABET.includes( letter ) ).sort() ;

    return [ ...ALPHABET , ...others , OTHER ]
        .map( letter =>
        {
            const found = groups.get( letter ) ?? [] ;

            return {
                disabled : found.length === 0 ,
                entries  : found ,
                id       : `${ prefix }-${ letter === OTHER ? 'other' : letter }` ,
                label    : letter ,
                ...( letter === OTHER && otherHint ? { hint : otherHint } : {} ) ,
            } ;
        } )
        // « # » is not a letter of the alphabet : it shows only when it holds something.
        .filter( ( { disabled , label } ) => !disabled || ( full && label !== OTHER ) ) ;
} ;

export default groupByLetter ;
