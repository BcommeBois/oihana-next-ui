import notEmpty from 'vegas-js-core/src/strings/notEmpty' ;

import containsActivePath  from './containsActivePath' ;
import findLevel           from './findLevel' ;
import resolveCollapseOpen from './resolveCollapseOpen' ;

/**
 * Whether a group is the one open on its level, when one only may be. Several can claim it
 * before the reader touches the menu — a default, choices kept from before — : the group of
 * the page wins, then the first of the menu.
 *
 * @module contexts/navigation/helpers/isOpenInLevel
 *
 * @param {Object[]} items - The navigation tree.
 * @param {string}   id    - The id of the group.
 * @param {Object}   state - What `resolveCollapseOpen` reads : `defaultMode`, `pathname`, `persisted`.
 *
 * @returns {boolean} `true` for a group the tree does not hold.
 *
 * @example
 * ```js
 * isOpenInLevel( navigation , 'reports' , { defaultMode : 'open' , pathname : '/' , persisted : {} } ) ; // true
 * ```
 */
const isOpenInLevel = ( items , id , state ) =>
{
    const claims = findLevel( items , id ).filter( group => notEmpty( group.id ) && resolveCollapseOpen( { id : group.id , item : group , ...state } ) ) ;

    const winner = claims.find( group => containsActivePath( group , state.pathname ) ) ?? claims[ 0 ] ;

    return !winner || winner.id === id ;
} ;

export default isOpenInLevel ;
