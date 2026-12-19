'use client' ;

import { useCallback , useMemo } from 'react' ;

import readStorage  from '../helpers/storage/readStorage' ;
import writeStorage from '../helpers/storage/writeStorage' ;

import clearRecent     from '../core/recent/clearRecent' ;
import pushRecent      from '../core/recent/pushRecent' ;
import readRecentStore from '../core/recent/readRecentStore' ;
import recentOf        from '../core/recent/recentOf' ;
import removeRecent    from '../core/recent/removeRecent' ;

import { RECENT_MAX , RECENT_MAX_SCOPES , RECENT_SCOPE } from '../core/recent/recentDefaults' ;

import useStoredValue from './useStoredValue' ;

/**
 * A « recently viewed » list kept on the device, for one account.
 *
 * The list lives in local storage under `storageKey` (see
 * {@link module:core/recent/readRecentStore} for its shape) and follows every
 * tab : a page opened in one shows in the list of the other. It belongs to
 * `owner` — the signed-in account, given by the app since the library knows
 * nothing of it — so that a second account on the same device starts from an
 * empty list rather than reading the first one's.
 *
 * One store can hold several lists, one per `scope` (one per catalogue, per
 * folder…) ; `maxScopes` bounds how many, the ones used longest ago leaving
 * first. With `cookie : true` the store is also written to a cookie, as JSON,
 * for a page the server must render with the list already in it.
 *
 * Empty on the server and until the page is hydrated.
 *
 * @module hooks/useRecentList
 *
 * @param {string|null} storageKey - Where the store is kept ; `null` keeps nothing.
 * @param {Object}      options
 * @param {string|null} options.owner              - The account reading ; `null` (signed out, not known yet) keeps nothing.
 * @param {string}      [options.scope='default']  - The list of the store.
 * @param {number}      [options.max=4]            - How many entries a list keeps.
 * @param {number}      [options.maxScopes=1]      - How many lists the store keeps.
 * @param {boolean}     [options.cookie=false]     - Also write the store to a cookie.
 *
 * @returns {{
 *   items  : Array<{ key : string , name : string , id? : string }> ,
 *   ready  : boolean ,
 *   push   : ( entry : { key : string , name : string , id? : string|number } ) => void ,
 *   remove : ( key : string ) => void ,
 *   clear  : () => void ,
 * }} `ready` is false while there is no key, owner or scope : the three actions then do nothing.
 *
 * @example
 * ```jsx
 * const { items , push , remove , clear } = useRecentList( 'recent-cities' , { owner : user.id , scope : 'france' } ) ;
 *
 * push( { key : 'lyon' , name : 'Lyon' , id : 69 } ) ;
 * ```
 */
const useRecentList = ( storageKey , { owner , scope = RECENT_SCOPE , max = RECENT_MAX , maxScopes = RECENT_MAX_SCOPES , cookie = false } = {} ) =>
{
    const ready = Boolean( storageKey ) && typeof owner === 'string' && owner.length > 0 && typeof scope === 'string' && scope.length > 0 ;

    const [ stored ] = useStoredValue( ready ? storageKey : null , null , { cookie } ) ;

    const items = useMemo(
        () => ( ready ? recentOf( readRecentStore( stored , owner ) , { scope , max } ) : [] ) ,
        [ ready , stored , owner , scope , max ] ,
    ) ;

    const update = useCallback( change =>
    {
        if ( !ready )
        {
            return ;
        }

        const store = readRecentStore( readStorage( storageKey ) , owner ) ;

        writeStorage( storageKey , change( store ) , { cookie } ) ;
    }
    , [ ready , storageKey , owner , cookie ] ) ;

    const push = useCallback(
        entry => update( store => pushRecent( store , entry , { scope , max , maxScopes } ) ) ,
        [ update , scope , max , maxScopes ] ,
    ) ;

    const remove = useCallback(
        key => update( store => removeRecent( store , key , { scope , max } ) ) ,
        [ update , scope , max ] ,
    ) ;

    const clear = useCallback(
        () => update( store => clearRecent( store , { scope } ) ) ,
        [ update , scope ] ,
    ) ;

    return { items , ready , push , remove , clear } ;
} ;

export default useRecentList ;
