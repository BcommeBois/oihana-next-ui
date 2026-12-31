/**
 * What a screen reader hears while an item is moved, and the texts it is made of.
 *
 * @module helpers/drag/sortableVoice
 */

/**
 * The texts, in English : `components.sortable` gives them in the language of the page.
 * `{0}` is the name of the item and `{1}` its place in `cancelled`, `dropped`, `moved`,
 * `picked` and `refused` ; a rank and a count in `position`.
 *
 * @type {Object<string,string>}
 */
export const SORTABLE_TEXTS = Object.freeze(
{
    after            : 'after {0}' ,
    blocked          : 'No further that way.' ,
    cancelled        : 'Move cancelled : {0}, {1}.' ,
    column           : 'column {0}' ,
    draggable        : 'movable' ,
    dropped          : 'Item dropped : {0}, {1}.' ,
    first            : 'first' ,
    inside           : 'in {0}' ,
    instructions     : 'To move this item, press Space or Enter, then the arrow keys. Space or Enter drops it, Escape cancels.' ,
    level            : 'level {0}' ,
    moved            : '{0}, {1}.' ,
    picked           : 'Item picked up : {0}, {1}.' ,
    position         : 'position {0} of {1}' ,
    refused          : '{0} cannot be dropped here.' ,
    root             : 'at the top level' ,
    treeInstructions : 'To move this item, press Space or Enter. Up and Down move it by one row, Left and Right by one level. Space or Enter drops it, Escape cancels.' ,
}) ;

// In one pass : a name may hold « {1} ».
const fill = ( pattern , ...values ) => pattern.replace( /\{(\d+)\}/g , ( mark , rank ) => values[ rank ] ?? mark ) ;

/**
 * One sentence about an item : `kind` is the key of its text.
 *
 * @param {Object} texts - The texts, as `SORTABLE_TEXTS`.
 * @param {string} kind - `cancelled`, `dropped`, `moved`, `picked` or `refused`.
 * @param {string} name - The name of the item.
 * @param {string} [place] - Its place, as `listPlaceText` or `treePlaceText` gives it.
 *
 * @returns {string}
 */
export const sortableSentence = ( texts , kind , name , place = '' ) => fill( texts[ kind ] , name , place ) ;

/**
 * A place in a list : « position 3 of 5 », after the name of the column when there are several.
 *
 * @param {Object} texts - The texts, as `SORTABLE_TEXTS`.
 * @param {{ index: number, count: number, group?: string }} place - `index` starts at 0.
 *
 * @returns {string}
 */
export const listPlaceText = ( texts , { count , group , index } ) =>
    [ group , fill( texts.position , index + 1 , count ) ].filter( Boolean ).join( ', ' ) ;

/**
 * The name of a column that has none : « column 2 ».
 *
 * @param {Object} texts - The texts, as `SORTABLE_TEXTS`.
 * @param {number} index - Its index, from 0.
 *
 * @returns {string}
 */
export const sortableColumn = ( texts , index ) => fill( texts.column , index + 1 ) ;

/**
 * A place in a tree : « after b, in a, level 2 ».
 *
 * @param {Object} texts - The texts, as `SORTABLE_TEXTS`.
 * @param {{ level: number, parent: *, previous: * }} place - As `treePlace` gives it.
 * @param {(item: *) => string} nameOf - The name of an item.
 *
 * @returns {string}
 */
export const treePlaceText = ( texts , { level , parent , previous } , nameOf ) =>
[
    previous === null ? texts.first : fill( texts.after  , nameOf( previous ) ) ,
    parent   === null ? texts.root  : fill( texts.inside , nameOf( parent ) ) ,
    fill( texts.level , level ) ,
]
.join( ', ' ) ;

/**
 * The index of the item in a plain list at each moment of a move, `null` when there is
 * nothing to say.
 *
 * @param {string} kind - `cancelled`, `dropped`, `moved` or `picked`.
 * @param {{ source: Object, target: Object }} operation - The operation of the engine.
 *
 * @returns {number|null}
 */
export const listIndex = ( kind , { source , target } ) =>
{
    if ( kind === 'moved' )
    {
        // Once sorted, the engine sets the item over itself.
        return target && target.id !== source.id ? target.sortable?.index ?? null : null ;
    }

    return ( kind === 'dropped' ? source.sortable?.index : source.sortable?.initialIndex ) ?? null ;
} ;
