import isPathActive from '../../../helpers/routes/isPathActive' ;

import isTabGroup from './isTabGroup' ;

/**
 * What a bar reads from the address, shared by every shape it takes.
 *
 * @module components/tabs/helpers/readTabs
 *
 * @typedef {Object} TabsReading
 * @property {Function} activeOf - `( tab ) => boolean` ; a group is active with any of its destinations.
 * @property {Function} hrefOf   - `( tab ) => string`.
 * @property {string}   routeKey - Changes with the route.
 * @property {boolean}  [scroll] - `false` : the link keeps the scroll position.
 */

/**
 * Reads the bar by path.
 *
 * @param {Object}   options
 * @param {Function} [options.isActive] - Replaces the reading.
 * @param {string}   options.pathname
 * @returns {TabsReading}
 */
export const readTabsByPath = ( { isActive , pathname } ) =>
{
    const activeOf = tab => isTabGroup( tab )
        ? tab.children.some( activeOf )
        : isActive
            ? !!isActive( tab , { pathname } )
            : isPathActive( pathname , tab.href , { exact : tab.exact === true } ) ;

    return { activeOf , hrefOf : tab => tab.href , routeKey : pathname ?? '' } ;
} ;

/**
 * Reads the bar by query parameter.
 *
 * @param {Object}          options
 * @param {Function}        [options.isActive] - Replaces the reading.
 * @param {string}          options.paramName
 * @param {string}          options.pathname
 * @param {string[]}        [options.resetParams] - Dropped from the address on every switch.
 * @param {URLSearchParams} options.searchParams
 * @returns {TabsReading}
 */
export const readTabsByParam = ( { isActive , paramName , pathname , resetParams , searchParams } ) =>
{
    const current = searchParams.get( paramName ) ;

    const isBare = tab => tab.value === null || tab.value === undefined ;

    const hrefOf = tab =>
    {
        const next = new URLSearchParams( searchParams.toString() ) ;

        if ( isBare( tab ) ) { next.delete( paramName ) ; }
        else                 { next.set( paramName , tab.value ) ; }

        for ( const key of resetParams ?? [] ) { next.delete( key ) ; }

        const query = next.toString() ;
        return query ? `${ pathname }?${ query }` : pathname ;
    } ;

    const activeOf = tab => isTabGroup( tab )
        ? tab.children.some( activeOf )
        : isActive
            ? !!isActive( tab , { pathname , value : current } )
            : isBare( tab ) ? current === null : current === tab.value ;

    return { activeOf , hrefOf , routeKey : `${ pathname }?${ searchParams.toString() }` , scroll : false } ;
} ;
