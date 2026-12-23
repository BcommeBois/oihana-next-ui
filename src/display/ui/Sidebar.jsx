import { useEffect, useRef } from 'react';

import { useDrag } from '@use-gesture/react' ;

import { usePathname } from 'next/navigation';

import Logo       from './Logo';
import Navigation from './Navigation' ;
import Version    from './Version';

import NavigationSearch from './navigation/NavigationSearch' ;

import useConfig  from '../../contexts/config/useConfig' ;

import cn from '../../themes/helpers/cn' ;

const SCROLL_CLASS = 'flex-1 overflow-y-auto min-h-0 w-full touch-pan-y' ;

/**
 * @typedef {Object} NavigationConfig
 * @property {boolean} [show] - Whether to display the navigation.
 * @property {string} [className] - CSS classes for Navigation component.
 */

/**
 * @typedef {Object} VersionConfig
 * @property {boolean} [show] - Whether to display the version footer.
 * @property {string} [className] - CSS classes for version footer.
 */

/**
 * @typedef {Object} SwipeConfig
 * @property {number} [threshold=80] - Minimum distance in pixels to trigger close.
 * @property {number} [velocityThreshold=0.5] - Minimum velocity to trigger close.
 */

/**
 * Sidebar component with logo, navigation, and version display.
 * Supports swipe-to-close gesture on mobile.
 *
 * @param {Object} props
 * @param {string} [props.className] - Additional class names.
 * @param {string} [props.configPath='ui.sidebar'] - Config context path.
 * @param {NavigationConfig} [props.navigation] - Navigation configuration.
 * @param {Function} [props.onAction] - Called on route change (closes mobile drawer).
 * @param {boolean} [props.search=false] - A field above the menu finds one of its pages. `Dashboard` turns it on from `ui.dashboard.search`.
 * @param {SwipeConfig} [props.swipe] - Swipe gesture configuration.
 * @param {VersionConfig} [props.version] - Version footer configuration.
 *
 * @example
 * ```jsx
 * // Hide the version footer — the logo is configured at `ui.logo`, which Logo reads itself
 * <Sidebar version={{ show: false }} />
 * ```
 *
 * @example
 * ```jsx
 * // Custom swipe configuration
 * <Sidebar
 *     swipe={{
 *         threshold: 100,
 *         velocityThreshold: 0.8
 *     }}
 *     onAction={closeDrawer}
 * />
 * ```
 */
const Sidebar =
({
     configPath = 'ui.sidebar' ,
     className : classNameProp ,
     navigation : navigationProp ,
     search = false ,
     swipe : swipeProp ,
     version : versionProp ,
     onAction ,
 }) =>
{
    const {
        className  = classNameProp,
        navigation = navigationProp,
        swipe      = swipeProp,
        version    = versionProp,
    }
    = useConfig( configPath ) ?? {} ;

    const pathname   = usePathname() ;
    const sidebarRef = useRef( null ) ;

    const
    {
        threshold         = 80 ,
        velocityThreshold = 0.5 ,
    }
    = swipe ?? {} ;

    // Close the drawer on every route change (mobile)
    useEffect( () =>
    {
        onAction?.() ;
    }
    , [ pathname , onAction ] ) ;

    /**
     * Swipe gesture handler to close drawer on left swipe.
     */
    useDrag
    (
        ( { movement: [ mx ] , velocity: [ vx ] , direction: [ dx ] , last } = {} ) =>
        {
            // Check if it's a left swipe (negative direction)
            const isLeftSwipe = dx < 0 ;

            // Check if swipe meets threshold or velocity requirements
            const meetsDistance = Math.abs( mx ) > threshold ;
            const meetsVelocity = Math.abs( vx ) > velocityThreshold ;

            // Close drawer on left swipe with sufficient distance or velocity
            if ( last && isLeftSwipe && ( meetsDistance || meetsVelocity ) )
            {
                onAction?.() ;
            }
        } ,
        {
            target        : sidebarRef ,
            filterTaps    : true ,
            axis          : 'x' ,
            preventScroll : false ,
            pointer       : { touch : true , mouse : false } ,
            eventOptions  : { passive : false } ,
        }
    ) ;

    const classNames = cn
    (
        'h-full flex flex-col items-center p-0 touch-pan-y' ,
        className ,
    ) ;

    const {
        className : navigationClassName ,
        show      : showNavigation ,
    }
    = navigation ?? {} ;

    const {
        className : versionClassName ,
        show      : showVersion = true ,
    }
    = version ?? {} ;

    const navigationElement = showNavigation && (
        <Navigation
            className = { cn( 'p-1 touch-pan-y' , navigationClassName ) }
            onAction  = { onAction }
        />
    )

    const versionElement = showVersion && (
        <Version className={ versionClassName } />
    )

    return (
        <aside ref={ sidebarRef } className={ classNames }>

            <Logo onClick = { onAction } />

            { search && navigationElement
                ? (
                    <NavigationSearch className={ SCROLL_CLASS } onAction={ onAction }>
                        { navigationElement }
                    </NavigationSearch>
                )
                : (
                    <div className={ SCROLL_CLASS }>
                        { navigationElement }
                    </div>
                ) }

            { versionElement }

        </aside>
    ) ;
} ;

export default Sidebar ;