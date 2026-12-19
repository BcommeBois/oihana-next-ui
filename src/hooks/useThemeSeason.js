'use client' ;

import { useCallback , useEffect , useState } from 'react' ;

import removeCookie from '../helpers/storage/removeCookie' ;
import setCookie    from '../helpers/storage/setCookie' ;

import
{
    SEASON_ATTRIBUTE ,
    SEASON_COOKIE ,
    SEASON_OFF ,
    SEASON_OFF_ATTRIBUTE ,
}
from '../themes/enums/seasons' ;

/**
 * The switch of a seasonal theme : turn the season of the day off for this
 * reader, or back on.
 *
 * It reads nothing but the page : the server writes the season of the day on
 * `<html>` (`data-season`) and the reader's refusal beside it
 * (`data-season-off`) — see {@link module:core/seasons/resolveSeason}. The
 * switch moves the second attribute on the spot, so the change is instant in
 * both directions, and writes the cookie only so that the next page agrees :
 * `off` to refuse, nothing to accept again.
 *
 * ⚠️ Turning the season back on removes the cookie — a season's name written
 * there by hand, to try it, goes with it.
 *
 * @module hooks/useThemeSeason
 *
 * @param {Object} [options]
 * @param {string} [options.cookie='theme-season'] - The cookie the server reads.
 * @param {string} [options.off='none']            - The word of a refusal.
 *
 * @returns {{ canChoose : boolean , refused : boolean , season : string|null , toggle : () => void }}
 * `canChoose` is false when there is no season today — draw no switch then. All false and `null` on the server
 * and until the page is mounted.
 *
 * @example
 * ```jsx
 * const { canChoose , refused , toggle } = useThemeSeason() ;
 *
 * { canChoose && <Toggle checked={ !refused } onChange={ toggle } /> }
 * ```
 */
const useThemeSeason = ( { cookie = SEASON_COOKIE , off = SEASON_OFF } = {} ) =>
{
    const [ season  , setSeason  ] = useState( null ) ;
    const [ refused , setRefused ] = useState( false ) ;

    useEffect( () =>
    {
        const root = document.documentElement ;

        setSeason( root.getAttribute( SEASON_ATTRIBUTE ) ) ;
        setRefused( root.hasAttribute( SEASON_OFF_ATTRIBUTE ) ) ;
    }
    , [] ) ;

    const toggle = useCallback( () =>
    {
        const root = document.documentElement ;

        if ( refused )
        {
            removeCookie( cookie ) ;
            root.removeAttribute( SEASON_OFF_ATTRIBUTE ) ;
            setRefused( false ) ;
            return ;
        }

        setCookie( cookie , off ) ;
        root.setAttribute( SEASON_OFF_ATTRIBUTE , 'true' ) ;
        setRefused( true ) ;
    }
    , [ cookie , off , refused ] ) ;

    return { canChoose : Boolean( season ) , refused , season , toggle } ;
} ;

export default useThemeSeason ;
