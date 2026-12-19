'use client' ;

import { useEffect } from 'react' ;

import useRecentList from '../../hooks/useRecentList' ;

/**
 * Records what a page shows in a « recently viewed » list : the entry goes
 * first once its name is known, and leaves the list when the page reports it
 * no longer exists — a link in the list would otherwise lead to a « not
 * found ». Renders nothing.
 *
 * A client component, so that a page rendered on the server can place it and
 * hand it what it read.
 *
 * @module components/recent/RecentRecorder
 *
 * @param {Object}  props
 * @param {string}  props.storageKey - Where the store is kept (see {@link module:hooks/useRecentList}).
 * @param {string}  props.owner      - The account reading.
 * @param {Object}  props.entry
 * @param {string}  props.entry.key    - Its identity in the list.
 * @param {string}  [props.entry.name] - What is shown ; nothing is recorded until it is known.
 * @param {string|number} [props.entry.id] - A number to show beside the name.
 * @param {boolean} [props.missing=false] - The page found nothing under `entry.key` : remove it.
 * @param {string}  [props.scope='default']
 * @param {number}  [props.max=4]
 * @param {number}  [props.maxScopes=1]
 * @param {boolean} [props.cookie=false]
 *
 * @returns {null}
 *
 * @example
 * ```jsx
 * <RecentRecorder
 *     entry      = { { key : city.slug , name : city.name , id : city.code } }
 *     missing    = { !city }
 *     owner      = { user.id }
 *     scope      = "france"
 *     storageKey = "recent-cities"
 * />
 * ```
 */
const RecentRecorder = (
{
    cookie ,
    entry ,
    max ,
    maxScopes ,
    missing = false ,
    owner ,
    scope ,
    storageKey ,
} ) =>
{
    const { push , ready , remove } = useRecentList( storageKey , { cookie , max , maxScopes , owner , scope } ) ;

    const key  = entry?.key ;
    const name = entry?.name ;
    const id   = entry?.id ;

    useEffect( () =>
    {
        if ( !ready || !key )
        {
            return ;
        }

        if ( missing )
        {
            remove( key ) ;
        }
        else if ( typeof name === 'string' && name.length > 0 )
        {
            push( { key , name , id } ) ;
        }
    }
    , [ ready , key , name , id , missing , push , remove ] ) ;

    return null ;
} ;

RecentRecorder.displayName = 'RecentRecorder' ;

export default RecentRecorder ;
