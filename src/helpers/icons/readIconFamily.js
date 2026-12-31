/**
 * The icons of a family of `react-icons`, one entry per drawing : `MdHome` and
 * `MdOutlineHome` are the same house, solid and in outline.
 *
 * Each family writes it its own way (`TbHomeFilled`, `RiHomeLine`, `BsHouseFill`).
 * A word is taken for a style only when many names of the family carry it : « line »
 * is one in Remix, and a line in `LuChartLine`. A family that has few pairs keeps
 * one entry per name.
 *
 * The other cuts of a drawing (`Thin`, `Duotone`, `Sharp`, `Mini`) have no entry of
 * their own beside it.
 *
 * @module helpers/icons/readIconFamily
 */

/**
 * @typedef {Object} IconEntry
 * @property {string}   key       - The words of the name, joined : `shopping cart`.
 * @property {string[]} words
 * @property {string}   [outline] - The name in outline, when the family marks it.
 * @property {string}   [plain]   - The name without a mark of style.
 * @property {string}   [solid]   - The solid name, when the family marks it.
 */

/**
 * @typedef {Object} IconFamily
 * @property {Map<string, IconEntry>} byName  - The entry of each name, the other cuts included.
 * @property {IconEntry[]}            entries - In alphabetical order, the numbers last.
 * @property {Object}                 icons   - The components, by name.
 * @property {Map<string, string>}    marks   - What each name says of its style.
 * @property {boolean}                paired  - Whether solid and outline are two sides of an entry.
 * @property {'outline'|'solid'}      style   - The side of the names that carry no mark.
 */

export const OUTLINE = 'outline' ;
export const SOLID   = 'solid' ;

const EXTRA = 'extra' ;
const PLAIN = 'plain' ;

/** The words of style, at the start of a name and at its end. */
const FIRST = { fill : SOLID , mini : EXTRA , outline : OUTLINE , reg : OUTLINE , solid : SOLID , twotone : EXTRA } ;
const LAST  = { bold : EXTRA , duotone : EXTRA , fill : SOLID , filled : SOLID , light : EXTRA , line : OUTLINE , outline : OUTLINE , sharp : EXTRA , solid : SOLID , thin : EXTRA } ;

/** From which share of the names a word is a style, and from which share of the drawings the two sides are worth a choice. */
const MARK_SHARE = 0.05 ;
const PAIR_SHARE = 0.15 ;

/** The two or three letters of the family, before the name : `Lu`, `Md`, `Vsc`. */
const PREFIX = /^[A-Z][a-z]+/ ;

const WORD = /[A-Z]+(?![a-z])|[A-Z]?[a-z]+|\d+/g ;

/**
 * The words of the name of an icon, without its family.
 *
 * @param {string} name
 * @returns {string[]}
 *
 * @example
 * ```js
 * getIconWords( 'LuShoppingCart' ) ; // [ 'shopping' , 'cart' ]
 * getIconWords( 'Tb360View' ) ;      // [ '360' , 'view' ]
 * ```
 */
export const getIconWords = name => ( String( name ?? '' ).replace( PREFIX , '' ).match( WORD ) ?? [] ).map( word => word.toLowerCase() ) ;

const catalogs = new WeakMap() ;

/** The words that are a style in this family. */
const readMarks = list =>
{
    const counts = { first : {} , last : {} } ;

    for ( const { words } of list )
    {
        if ( words.length > 1 )
        {
            const first = words[ 0 ] ;
            const last  = words.at( -1 ) ;

            counts.first[ first ] = ( counts.first[ first ] ?? 0 ) + 1 ;
            counts.last[ last ]   = ( counts.last[ last ] ?? 0 ) + 1 ;
        }
    }

    const keep = ( marks , found ) => new Map( Object.entries( marks ).filter( ( [ word ] ) => ( found[ word ] ?? 0 ) >= list.length * MARK_SHARE ) ) ;

    return { first : keep( FIRST , counts.first ) , last : keep( LAST , counts.last ) } ;
} ;

/** The style of a name, and its words without the mark. */
const readStyle = ( words , { first , last } ) =>
{
    let kept  = words ;
    let style = PLAIN ;

    if ( kept.length > 1 && first.has( kept[ 0 ] ) )
    {
        style = first.get( kept[ 0 ] ) ;
        kept  = kept.slice( 1 ) ;
    }

    if ( kept.length > 1 && last.has( kept.at( -1 ) ) )
    {
        style = last.get( kept.at( -1 ) ) ;
        kept  = kept.slice( 0 , -1 ) ;
    }

    return { style , words : kept } ;
} ;

const DIGIT = /^\d/ ;

/** In alphabetical order, the numbers after the letters. */
const sortEntries = entries => [ ...entries.values() ].sort( ( a , b ) =>
    DIGIT.test( a.key ) - DIGIT.test( b.key ) || ( a.key < b.key ? -1 : a.key > b.key ? 1 : 0 )
) ;

const pairNames = list =>
{
    const marks = readMarks( list ) ;
    const read  = list.map( ( { name , words } ) => ( { name , whole : words , ...readStyle( words , marks ) } ) ) ;
    const known = new Set( read.filter( ( { style } ) => style !== EXTRA ).map( ( { words } ) => words.join( ' ' ) ) ) ;

    const byName  = new Map() ;
    const entries = new Map() ;
    const marked  = new Map() ;

    for ( const { name , style , whole , words } of read )
    {
        // « light » is a cut in `PiHouseLight`, and a lamp in `PiTrafficLight` : there is no `PiTraffic`.
        const alone = style === EXTRA && !known.has( words.join( ' ' ) ) ;
        const kept  = alone ? whole : words ;
        const key   = kept.join( ' ' ) ;
        const entry = entries.get( key ) ?? { key , words : kept } ;

        if ( alone )
        {
            entry[ PLAIN ] ??= name ;
        }
        else if ( style !== EXTRA )
        {
            entry[ style ] ??= name ;
        }

        entries.set( key , entry ) ;
        byName.set( name , entry ) ;
        marked.set( name , alone ? PLAIN : style ) ;
    }

    return { byName , entries , marks : marked } ;
} ;

/**
 * @param {Object} module - What `import( 'react-icons/lu' )` gives, or some of its components under their own names.
 * @returns {IconFamily}
 *
 * @example
 * ```js
 * const family = readIconFamily( await import( 'react-icons/md' ) ) ;
 *
 * family.byName.get( 'MdOutlineHome' ) ; // { key : 'home' , words : [ 'home' ] , plain : 'MdHome' , outline : 'MdOutlineHome' }
 * ```
 */
const readIconFamily = module =>
{
    if ( catalogs.has( module ) )
    {
        return catalogs.get( module ) ;
    }

    const list = Object.keys( module )
        .filter( name => typeof module[ name ] === 'function' && PREFIX.test( name ) )
        .map( name => ( { name , words : getIconWords( name ) } ) )
        .filter( ( { words } ) => words.length > 0 ) ;

    let { byName , entries , marks } = pairNames( list ) ;

    const drawn         = [ ...entries.values() ] ;
    const besideOutline = drawn.filter( ( { outline , plain } ) => outline && plain ).length ;
    const besideSolid   = drawn.filter( ( { plain , solid } ) => solid && plain ).length ;
    const twoSided      = drawn.filter( ( { outline , plain , solid } ) => ( outline && ( plain || solid ) ) || ( solid && plain ) ).length ;

    const paired = twoSided > 0 && twoSided >= drawn.length * PAIR_SHARE ;

    if ( !paired )
    {
        byName  = new Map( list.map( ( { name , words } ) => [ name , { key : words.join( ' ' ) , plain : name , words } ] ) ) ;
        entries = byName ;
        marks   = new Map() ;
    }

    const family = { byName , entries : sortEntries( entries ) , icons : module , marks , paired , style : besideSolid > besideOutline ? OUTLINE : SOLID } ;

    catalogs.set( module , family ) ;

    return family ;
} ;

/**
 * The name of an entry in a style, or the only one it has.
 *
 * @param {IconEntry} entry
 * @param {'outline'|'solid'} [style='solid']
 * @returns {string}
 */
export const getIconName = ( { outline , plain , solid } , style = SOLID ) =>
    style === OUTLINE ? outline ?? plain ?? solid : solid ?? plain ?? outline ;

/**
 * The style of an icon, by its name.
 *
 * @param {IconFamily} family
 * @param {string} name
 * @returns {'outline'|'solid'|null} `null` when the name says nothing of it.
 */
export const getIconStyle = ( { byName , marks } , name ) =>
{
    const mark = marks.get( name ) ;

    if ( mark !== PLAIN )
    {
        return mark === OUTLINE || mark === SOLID ? mark : null ;
    }

    const { outline , solid } = byName.get( name ) ;

    return outline ? SOLID : solid ? OUTLINE : null ;
} ;

export default readIconFamily ;
