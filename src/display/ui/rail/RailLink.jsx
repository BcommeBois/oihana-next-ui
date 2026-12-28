'use client' ;

/**
 * A page of the folding side menu, in the list or in the panel of its group.
 *
 * @module display/ui/rail/RailLink
 */

import NextLink from 'next/link' ;

import cn from '../../../themes/helpers/cn' ;

import FloatingTip from '../../../components/FloatingTip' ;
import LinkPending , { pendingOptions } from '../../../components/links/LinkPending' ;

import isModifiedClick from '../../../helpers/events/isModifiedClick' ;

import { getBadge } from '../navigation/Link' ;

import RailIcon from './RailIcon' ;

import styles from './styles/rail.module.css' ;

/** Milliseconds a pointer rests on an icon before its name shows. */
export const TIP_DELAY = 150 ;

/**
 * @param {Object}  props
 * @param {number}  [props.depth=0]       - The level of the entry in the menu.
 * @param {boolean} [props.inPanel=false] - Drawn as a row of the panel.
 * @param {Object}  props.item            - The entry.
 * @param {Object}  props.menu            - What the entries share, see {@link module:display/ui/RailSidebar}.
 */
const RailLink = ( { depth = 0 , inPanel = false , item , menu } ) =>
{
    const { badge , className , Icon , label , path } = item ;

    const { activePath , folded , marked , onSelect , pendingIndicator , trail } = menu ;

    const icon = <RailIcon Icon={ Icon } label={ depth === 0 && !inPanel ? label : undefined } /> ;

    const badgeElement = getBadge( badge ) ;

    const handleClick = event =>
    {
        if ( !isModifiedClick( event ) )
        {
            onSelect( event ) ;
        }
    } ;

    const active = path !== undefined && path === activePath ;

    const props =
    {
        'aria-current'   : active ? 'page' : undefined ,
        'data-depth'     : inPanel ? undefined : depth ,
        'data-open-mark' : ( !inPanel && item === marked ) || undefined ,
        'data-rail-mark' : ( !inPanel && item === trail[ 0 ] ) || undefined ,
        className        : cn( inPanel ? styles.row : styles.entry , className ) ,
        onClick          : handleClick ,
        ...( path ? { href : path } : { type : 'button' } ) ,
    } ;

    const content =
    (
        <>
            { pendingIndicator ? <LinkPending { ...pendingOptions( pendingIndicator ) }>{ icon }</LinkPending> : icon }
            <span className={ styles.label }>{ label }</span>
            { badgeElement && <span className={ styles.count }>{ badgeElement }</span> }
        </>
    ) ;

    const Component = path ? NextLink : 'button' ;

    return (
        <li>
            { depth === 0 && !inPanel
                ? <FloatingTip as={ Component } delay={ TIP_DELAY } position="right" tip={ folded ? label : undefined } { ...props }>{ content }</FloatingTip>
                : <Component { ...props }>{ content }</Component> }
        </li>
    ) ;
} ;

export default RailLink ;
