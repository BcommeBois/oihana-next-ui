import notEmpty from 'vegas-js-core/src/strings/notEmpty' ;

import { LINK } from '../types' ;

/**
 * The pages of a navigation, as one flat list : each link with the labels of the
 * groups it sits under. Groups, titles and dividers are not pages, and are left
 * out.
 *
 * A page the menu holds twice under the same label is kept once, at its first
 * place.
 *
 * @module contexts/navigation/helpers/flattenNavigation
 *
 * @typedef {Object} NavigationEntry
 * @property {React.ComponentType} [Icon]
 * @property {string} [id]
 * @property {string|string[]} [keywords] - Other names the page is searched by.
 * @property {string} label
 * @property {string[]} parents - The labels of its groups, the outermost first.
 * @property {string} path
 *
 * @param {Object[]} [items] - Navigation items, already translated : the `navigation` of `useNavigation()`.
 * @returns {NavigationEntry[]}
 *
 * @example
 * ```js
 * flattenNavigation( useNavigation().navigation ) ;
 * // [ { id : 'photo' , label : 'Photo' , parents : [ 'Components' , 'Media' ] , path : '/components/photo' , … } , … ]
 * ```
 */
const flattenNavigation = items =>
{
    const entries = [] ;
    const seen    = new Set() ;

    const walk = ( list , parents ) =>
    {
        for ( const item of list )
        {
            if ( Array.isArray( item?.items ) )
            {
                walk( item.items , notEmpty( item.label ) ? [ ...parents , item.label ] : parents ) ;
                continue ;
            }

            if ( item?.type !== LINK || !notEmpty( item.path ) || !notEmpty( item.label ) )
            {
                continue ;
            }

            const { Icon , id , keywords , label , path } = item ;
            const key = JSON.stringify( [ path , label ] ) ;

            if ( !seen.has( key ) )
            {
                seen.add( key ) ;
                entries.push( { Icon , id , keywords , label , parents , path } ) ;
            }
        }
    } ;

    walk( Array.isArray( items ) ? items : [] , [] ) ;

    return entries ;
} ;

export default flattenNavigation ;
