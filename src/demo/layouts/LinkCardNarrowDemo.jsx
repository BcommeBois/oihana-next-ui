'use client' ;

/**
 * Demo of `LinkCard` and its `narrow` : one row, two shapes, chosen in CSS by
 * the width of the screen.
 *
 * @module demo/layouts/LinkCardNarrowDemo
 */

import { useState } from 'react' ;

import Badge    from '@/components/Badge' ;
import Button   from '@/components/Button' ;
import Toggle   from '@/components/checkboxes/Toggle' ;
import LinkCard from '@/components/links/LinkCard' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Container from '@/display/Container' ;

import useNumberFormat from '@/hooks/useNumberFormat' ;

import RichText from '@/demo/RichText' ;

import
{
    MdBrush          as PaintingIcon ,
    MdContentCopy    as CopyIcon ,
    MdDirectionsWalk as WalkIcon ,
    MdFavoriteBorder as KeepIcon ,
    MdLocalFlorist   as GardenIcon ,
    MdMoreVert       as MoreIcon ,
    MdMusicNote      as MusicIcon ,
    MdShare          as ShareIcon ,
}
from 'react-icons/md' ;

/** @type {Intl.NumberFormatOptions} */
const EUROS = { currency : 'EUR' , style : 'currency' } ;

/**
 * One row for each case : a short title, a very long one, no middle, no last
 * line, an image, three buttons.
 * @type {Object[]}
 */
const ROWS =
[
    { id : 'garden'   , accent : '#22c55e' , icon : GardenIcon   , price : 24 , tags : true } ,
    { id : 'walk'     , accent : '#f59e0b' , icon : WalkIcon     , price : 1180 , tags : true } ,
    { id : 'painting' , icon : PaintingIcon , price : 35 } ,
    { id : 'music'    , bare : true , icon : MusicIcon , tags : true } ,
    { id : 'photo'    , accent : '#6366f1' , image : 'https://picsum.photos/480/360?random=411' , price : 60 , tags : true } ,
    { id : 'cooking'  , buttons : true , image : 'https://picsum.photos/480/360?random=412' , price : 48 } ,
] ;

/** The buttons are inside the link of the row : they must not follow it. */
const stay = event => event.preventDefault() ;

/**
 * @param {Object}  props
 * @param {boolean} props.adapted - Whether the row has its second shape.
 * @param {Object}  props.row
 * @param {Object}  props.t       - The texts of the demo.
 */
const Row = ( { adapted , row , t } ) =>
{
    const { formatNumber } = useNumberFormat() ;

    const { accent , bare , buttons , icon : Icon , id , image , price , tags } = row ;
    const { dates , place , title } = t.rows[ id ] ;

    const amount = price && <span className="font-medium whitespace-nowrap tabular-nums">{ formatNumber( price , EUROS ) }</span> ;

    const badges = tags &&
    (
        <div className="flex flex-wrap gap-1.5">
            { t.tags.map( tag => <Badge key={ tag } size="sm" style="soft">{ tag }</Badge> ) }
        </div>
    ) ;

    const picture = Icon &&
    (
        <div className="flex size-full items-center justify-center bg-primary/15 text-primary">
            <Icon className="size-6" />
        </div>
    ) ;

    const actions = !bare &&
    (
        <>
            { /* On a narrow screen, the amount is the `end` of `narrow` */ }
            { amount && <div className={ adapted ? 'mr-2 max-sm:hidden' : 'mr-2' }>{ amount }</div> }

            { buttons &&
                <>
                    <Button icon={ KeepIcon } onClick={ stay } shape="square" style="ghost" tooltip={ t.keep } />
                    <Button icon={ CopyIcon } onClick={ stay } shape="square" style="ghost" tooltip={ t.copy } />
                    <Button icon={ ShareIcon } onClick={ stay } shape="square" style="ghost" tooltip={ t.share } tooltipPosition="left" />
                </>
            }

            { !buttons && <Button icon={ MoreIcon } onClick={ stay } shape="square" style="ghost" tooltip={ t.more } tooltipPosition="left" /> }
        </>
    ) ;

    return (
        <LinkCard
            accentColor    = { accent }
            after          = {
                <>
                    <span className="text-xs text-base-content/60">{ bare ? place : `${ place } · ${ dates }` }</span>
                    { badges && <div className="mt-1">{ badges }</div> }
                </>
            }
            animated       = { false }
            display        = "flex"
            href           = { `/components/layout#${ id }` }
            imageUrl       = { image }
            left           = { picture && <div className="h-full w-16 sm:w-24">{ picture }</div> }
            narrow         = { adapted
                ? {
                    end            : !bare && amount ,
                    middle         : badges ,
                    start          : !bare && dates ,
                    subtitle       : place ,
                    thumb          : picture ,
                    thumbClassName : id === 'photo' ? 'size-14' : undefined ,
                }
                : null
            }
            right          = { actions }
            title          = { title }
            titleClassName = ""
        />
    ) ;
} ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.layouts.linkCardNarrow'] - Dot notation path to the demo locale.
 */
const LinkCardNarrowDemo = ( { path = 'demo.layouts.linkCardNarrow' } ) =>
{
    const t = useI18n( path ) ;

    const [ adapted , setAdapted ] = useState( true ) ;

    return (
        <Container className="flex flex-col gap-4" maxWidth="max-w-5xl">

            <h2 className="text-xl font-semibold"><RichText>{ t.title }</RichText></h2>
            <p className="text-sm text-base-content/70"><RichText>{ t.text }</RichText></p>

            <Toggle
                checked  = { adapted }
                inline
                label    = { t.adapted }
                onChange = { event => setAdapted( event.target.checked ) }
                size     = "sm"
            />

            <div className="flex flex-col gap-2">
                { ROWS.map( row => <Row key={ row.id } adapted={ adapted } row={ row } t={ t } /> ) }
            </div>

            <p className="text-xs text-base-content/60"><RichText>{ t.note }</RichText></p>

        </Container>
    ) ;
} ;

LinkCardNarrowDemo.displayName = 'LinkCardNarrowDemo' ;

export default LinkCardNarrowDemo ;
