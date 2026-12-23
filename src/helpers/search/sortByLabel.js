/**
 * Entries in the alphabetical order of a language : « Écran » among the E,
 * capitals and small letters together, « Lot 2 » before « Lot 10 ».
 *
 * Entries with the same label keep the order they came in.
 *
 * @module helpers/search/sortByLabel
 *
 * @template {{ label : string }} T
 * @param {T[]} [entries]
 * @param {string} [lang] - A language tag ; the one of the device by default.
 * @returns {T[]} A new array.
 *
 * @example
 * ```js
 * sortByLabel( [ { label : 'Zoom' } , { label : 'Écran' } , { label : 'Dock' } ] , 'fr' ) ; // Dock, Écran, Zoom
 * ```
 */
const sortByLabel = ( entries , lang ) =>
{
    const { compare } = new Intl.Collator( lang || undefined , { numeric : true } ) ;

    return [ ...( entries ?? [] ) ].sort( ( a , b ) => compare( a.label , b.label ) ) ;
} ;

export default sortByLabel ;
