'use client' ;

/**
 * A group of the folding side menu : it opens under its name, or beside its icon when the menu
 * is folded.
 *
 * @module display/ui/rail/RailGroup
 */

import { useId } from 'react' ;

import { MdChevronRight as ChevronIcon } from 'react-icons/md' ;

import cn from '../../../themes/helpers/cn' ;

import FloatingTip from '../../../components/FloatingTip' ;

import RailIcon  from './RailIcon' ;
import RailItems from './RailItems' ;

import styles from './styles/rail.module.css' ;

/**
 * @param {Object} props
 * @param {number} [props.depth=0] - The level of the entry in the menu.
 * @param {Object} props.item      - The group.
 * @param {Object} props.menu      - What the entries share, see {@link module:display/ui/RailSidebar}.
 */
const RailGroup = ( { depth = 0 , item , menu } ) =>
{
    const { className , Icon , items , label } = item ;

    const { folded , groupId , isOpen , marked , panel , panelId , toggleGroup , trail } = menu ;

    const listId = useId() ;

    const id       = groupId( item ) ;
    const open     = isOpen( item ) ;
    const top      = depth === 0 ;
    const unfolded = panel.opened?.id === id ;

    const handlers = folded && top ? panel.triggerProps( id ) : { onClick : () => toggleGroup( item ) } ;

    const props =
    {
        'aria-controls'  : folded ? ( unfolded ? panelId : undefined ) : listId ,
        'aria-expanded'  : folded ? unfolded : open ,
        // The page is in this group, which hides it.
        'aria-current'   : item === ( folded ? trail[ 0 ] : marked ) || undefined ,
        'data-depth'     : depth ,
        'data-open-mark' : item === marked || undefined ,
        'data-rail-mark' : item === trail[ 0 ] || undefined ,
        className        : cn( styles.entry , className ) ,
        type             : 'button' ,
        ...handlers ,
    } ;

    const content =
    (
        <>
            <RailIcon Icon={ Icon } label={ top ? label : undefined } />
            <span className={ styles.label }>{ label }</span>
            <ChevronIcon aria-hidden className={ styles.chevron } />
        </>
    ) ;

    return (
        <li data-open={ open || undefined }>
            { top
                ? <FloatingTip as="button" position="right" tip={ folded && !unfolded ? label : undefined } { ...props }>{ content }</FloatingTip>
                : <button { ...props }>{ content }</button> }
            <div className={ styles.nested }>
                <ul id={ listId }>
                    <RailItems depth={ depth + 1 } items={ items } menu={ menu } />
                </ul>
            </div>
        </li>
    ) ;
} ;

export default RailGroup ;
