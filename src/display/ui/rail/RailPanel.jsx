'use client' ;

/**
 * The panel beside the icon of a group, in the folded side menu : the pages of the group, then
 * those of each group it holds under its title. In a portal, for the list that scrolls would cut it.
 *
 * @module display/ui/rail/RailPanel
 */

import { useLayoutEffect , useState } from 'react' ;

import cn from '../../../themes/helpers/cn' ;

import placeFloating from '../../../themes/helpers/placeFloating' ;

import Portal from '../../../components/Portal' ;

import { COLLAPSE , LINK } from '../../../contexts/navigation/types' ;

import RailLink from './RailLink' ;

import styles from './styles/rail.module.css' ;

/** What the title of the panel stands above its icon, so that the two are on one line. */
const LIFT = 8 ;

/**
 * The pages of a group, then its groups, each under the names that lead to it.
 *
 * @param {Object}   props
 * @param {Object[]} props.items
 * @param {string}   [props.label]   - The group they are in, when it is not the one of the panel.
 * @param {string}   [props.lead=''] - The names above.
 * @param {Object}   props.menu      - What the rows read, see {@link module:display/ui/RailSidebar}.
 */
const PanelRows = ( { items , label : name , lead = '' , menu } ) =>
{
    const links  = items?.filter( ( { type } ) => type === LINK ) ?? [] ;
    const groups = items?.filter( ( { type } ) => type === COLLAPSE ) ?? [] ;

    return (
        <>
            { links.length > 0 && (
                <ul aria-label={ name }>
                    { links.map( ( item , index ) => <RailLink inPanel item={ item } key={ item.id ?? index } menu={ menu } /> ) }
                </ul>
            ) }
            { groups.map( ( { id , items : inside , label } , index ) => (
                <div key={ id ?? index }>
                    <p className={ styles.panelGroup }>{ lead }{ label }</p>
                    <PanelRows items={ inside } label={ label } lead={ `${ lead }${ label } › ` } menu={ menu } />
                </div>
            ) ) }
        </>
    ) ;
} ;

/**
 * @param {Object}      props
 * @param {HTMLElement} props.anchor     - The icon.
 * @param {boolean}     props.enter      - Opened by the keyboard : the focus goes in.
 * @param {string}      props.id         - Named by the icon.
 * @param {Object}      props.item       - The group.
 * @param {Object}      props.menu
 * @param {Object}      props.panelProps - From {@link module:display/ui/rail/useRailPanel}.
 */
const RailPanel = ( { anchor , enter , id , item , menu , panelProps } ) =>
{
    const { ref , ...handlers } = panelProps ;

    const [ at , setAt ] = useState( null ) ;

    // Placed before the paint, so that it is never seen on its way.
    useLayoutEffect( () =>
    {
        const { bottom , height , top }  = anchor.getBoundingClientRect() ;
        const { left , right , width }   = ( anchor.closest( 'aside' ) ?? anchor ).getBoundingClientRect() ;

        const { left : x , top : y } = placeFloating
        (
            { bottom , height , left , right , top : top - LIFT , width } ,
            ref.current.getBoundingClientRect() ,
            { height : window.innerHeight , width : window.innerWidth } ,
            { align : 'start' , position : 'right' } ,
        ) ;

        setAt( { left : x , top : y } ) ;
    }
    , [ anchor , ref ] ) ;

    useLayoutEffect( () =>
    {
        if ( enter )
        {
            ref.current?.querySelector( 'a, button' )?.focus( { preventScroll : true } ) ;
        }
    }
    , [ enter , ref ] ) ;

    return (
        <nav
            aria-label = { item.label }
            className  = { cn( styles.panel , 'bg-base-100 text-base-content' ) }
            id         = { id }
            ref        = { ref }
            style      = { at ?? { left : 0 , opacity : 0 , top : 0 } }
            { ...handlers }
        >
            <p className={ styles.panelTitle }>{ item.label }</p>
            <PanelRows items={ item.items } menu={ menu } />
        </nav>
    ) ;
} ;

/** The portal draws nothing until the page is hydrated : the panel measures itself inside it. */
const RailPanelInPortal = props => <Portal><RailPanel { ...props } /></Portal> ;

export default RailPanelInPortal ;
