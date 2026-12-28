'use client' ;

/**
 * The entries of one level of the folding side menu.
 *
 * @module display/ui/rail/RailItems
 */

import cn from '../../../themes/helpers/cn' ;

import { COLLAPSE , DIVIDER , LINK , TITLE } from '../../../contexts/navigation/types' ;

import RailGroup from './RailGroup' ;
import RailLink  from './RailLink' ;

import styles from './styles/rail.module.css' ;

/**
 * The title of a section. Folded, a line.
 */
const RailTitle = ( { item : { className , Icon , label } } ) =>
(
    <li className={ cn( styles.caption , className ) }>
        { Icon && <Icon aria-hidden size={ 16 } /> }
        <span>{ label }</span>
    </li>
) ;

const RailDivider = ( { item } ) => item.label ? <RailTitle item={ item } /> : <li aria-hidden className={ cn( styles.divider , item.className ) } /> ;

const COMPONENTS =
{
    [ COLLAPSE ] : RailGroup ,
    [ DIVIDER  ] : RailDivider ,
    [ LINK     ] : RailLink ,
    [ TITLE    ] : RailTitle ,
} ;

/**
 * @param {Object}   props
 * @param {number}   [props.depth=0] - The level.
 * @param {Object[]} [props.items]
 * @param {Object}   props.menu      - What the entries share, see {@link module:display/ui/RailSidebar}.
 */
const RailItems = ( { depth = 0 , items , menu } ) => ( items ?? [] ).map( ( item , index ) =>
{
    const Component = COMPONENTS[ item?.type ] ;

    return Component ? <Component depth={ depth } item={ item } key={ item.id ?? `item-${ index }` } menu={ menu } /> : null ;
} ) ;

export default RailItems ;
