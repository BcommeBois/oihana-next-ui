'use client' ;

/**
 * CardDemo — `Card` : its parts, sizes, picture, title, and the card to choose.
 *
 * @module demo/CardDemo
 */

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Badge   from '@/components/Badge' ;
import Button  from '@/components/Button' ;
import Card    from '@/components/Card' ;
import Picture from '@/components/images/Picture' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import RichText    from '@/demo/RichText' ;
import Sample      from '@/demo/Sample' ;

import cn from '@/themes/helpers/cn' ;

import { DASH , LG , MD , SM , sideBreakpoints , sizes , styles } from '@/themes/components/card' ;

import
{
    MdInventory2    as StockIcon ,
    MdLocalShipping as ShippingIcon ,
    MdPlayArrow     as PlayIcon ,
    MdSell          as PriceIcon ,
}
from 'react-icons/md' ;

/**
 * Width of the picture once it is on the side — whole class names, so that
 * Tailwind finds them. A `fill` image has no size of its own.
 * @type {Object<string, string>}
 */
const SIDE_FIGURE_CLASS =
{
    sm : 'w-full sm:w-56' ,
    md : 'w-full md:w-56' ,
    lg : 'w-full lg:w-56' ,
    xl : 'w-full xl:w-56' ,
} ;

/**
 * Three cards of different lengths, by the key of their title.
 * @type {Array<{ icon : React.ElementType , id : string , lines : number[] , count? : number }>}
 */
const SECTIONS =
[
    { count : 3  , icon : PriceIcon    , id : 'price'    , lines : [ 1 ] } ,
    { count : 12 , icon : StockIcon    , id : 'stock'    , lines : [ 1 , 2 , 3 , 4 ] } ,
    {              icon : ShippingIcon , id : 'shipping' , lines : [ 1 , 2 ] } ,
] ;

/**
 * The sizes to choose from, with the key of their hint.
 * @type {Array<{ disabled? : boolean , hint : string , value : string }>}
 */
const CHOICES =
[
    { hint : 'available' , value : SM } ,
    { hint : 'out'       , value : MD , disabled : true } ,
    { hint : 'few'       , value : LG } ,
] ;

const SPAN = 'span' ;

const TAGS = [ 'h3' , 'h4' , SPAN ] ;

/**
 * The picture of a card. `fill` makes it take the box it is given, and `sizes`
 * tells `next/image` that no card here is wider than 384 pixels.
 *
 * @param {Object} props
 */
const CardImage = ( { alt , className = 'aspect-video' , seed , ...slots } ) =>
(
    <Picture
        alt              = { alt }
        className        = { cn( 'w-full' , className ) }
        fill
        loadingAnimation = "spinner"
        loadingColor     = "primary"
        loadingSize      = "md"
        objectFit        = "cover"
        sizes            = "384px"
        src              = { `https://picsum.photos/800/600?random=${ seed }` }
        { ...slots }
    />
) ;

CardImage.displayName = 'CardImage' ;

/**
 * The place of the picture : top, bottom, background, side.
 *
 * @param {Object} props
 * @param {Object} props.t - The texts of the demo.
 */
const FigureExample = ( { t } ) =>
{
    const [ breakpoint , setBreakpoint ] = useState( LG ) ;

    const { basic , blurb , buy , figure } = t ;

    return (
        <ExampleCard title={ figure.title }>

            <div className="flex flex-wrap items-start gap-6">

                <Card
                    className = "w-72 bg-base-100 shadow-sm"
                    image     = { <CardImage alt={ basic.photo } seed={ 402 } /> }
                    title     = { figure.top }
                />

                <Card
                    className     = "w-72 bg-base-100 shadow-sm"
                    image         = { <CardImage alt={ basic.photo } seed={ 403 } /> }
                    imagePosition = "bottom"
                    title         = { figure.bottom }
                />

                <Card
                    actions   = { <Button color="primary" size="sm">{ buy }</Button> }
                    className = "w-72 shadow-sm"
                    image     = { <CardImage alt={ basic.photo } className="h-full" seed={ 404 } /> }
                    imageFull
                    title     = { figure.full }
                >
                    <p>{ figure.over }</p>
                </Card>

            </div>

            <Sample title={ figure.side }>

                <div className="flex flex-wrap items-center gap-2">
                    { sideBreakpoints.map( value => (
                        <Button
                            active      = { breakpoint === value }
                            activeColor = "primary"
                            key         = { value }
                            onClick     = { () => setBreakpoint( value ) }
                            size        = "sm"
                        >
                            { value }
                        </Button>
                    ) ) }
                </div>

                <p className="text-xs text-base-content/70">{ figure.sideText }</p>

                <Card
                    actions         = { <Button color="primary">{ figure.listen }</Button> }
                    className       = "bg-base-100 shadow-sm overflow-hidden"
                    figureClassName = { SIDE_FIGURE_CLASS[ breakpoint ] }
                    image           = {
                        <CardImage
                            alt       = { basic.photo }
                            center    = { <span className="btn btn-circle btn-primary"><PlayIcon size={ 24 } /></span> }
                            className = "h-full min-h-48"
                            seed      = { 405 }
                        />
                    }
                    side            = { breakpoint }
                    title           = { figure.album }
                >
                    <p>{ blurb }</p>
                </Card>

            </Sample>

        </ExampleCard>
    ) ;
} ;

FigureExample.displayName = 'FigureExample' ;

/**
 * An icon, an end of title, and buttons at the same height in a row of cards.
 *
 * The paragraphs are wrapped : daisyUI makes a `<p>` directly in `card-body`
 * grow, which would push the buttons down without `pinActions`.
 *
 * @param {Object} props
 * @param {Object} props.t - The texts of the demo.
 */
const HeaderExample = ( { t } ) =>
{
    const [ pinned , setPinned ] = useState( true ) ;

    const { blurb , header } = t ;

    return (
        <ExampleCard text={ header.text } title={ header.title }>

            <label className="flex items-center gap-2 font-mono text-sm">
                <input
                    checked   = { pinned }
                    className = "toggle toggle-sm"
                    onChange  = { event => setPinned( event.target.checked ) }
                    type      = "checkbox"
                />
                pinActions
            </label>

            <div className="grid gap-4 md:grid-cols-3">
                { SECTIONS.map( ( { count , icon , id , lines } ) => (
                    <Card
                        actions    = { <Button size="sm" style="soft">{ header.edit }</Button> }
                        className  = "bg-base-100 shadow-sm"
                        icon       = { icon }
                        key        = { id }
                        pinActions = { pinned }
                        size       = "sm"
                        style      = "border"
                        title      = { header[ id ] }
                        titleAs    = "h3"
                        titleEnd   = { count ? <Badge size="sm">{ count }</Badge> : <Button size="xs" style="ghost">{ header.manage }</Button> }
                    >
                        <div className="flex flex-col gap-2">
                            { lines.map( line => <p className="text-sm" key={ line }>{ blurb }</p> ) }
                        </div>
                    </Card>
                ) ) }
            </div>

        </ExampleCard>
    ) ;
} ;

HeaderExample.displayName = 'HeaderExample' ;

/**
 * A whole card as a checkbox, then as a radio button.
 *
 * @param {Object} props
 * @param {Object} props.t - The texts of the example.
 */
const SelectExample = ( { t } ) =>
{
    const [ size   , setSize   ] = useState( SM ) ;
    const [ urgent , setUrgent ] = useState( false ) ;

    return (
        <ExampleCard text={ t.text } title={ t.title }>

            <div className="flex flex-wrap items-start gap-4">

                <Card
                    as            = "label"
                    bodyClassName = "text-base-content"
                    className     = "bg-base-100 text-accent shadow-sm"
                    input         = {
                        <input
                            checked  = { urgent }
                            name     = "card-urgent"
                            onChange = { event => setUrgent( event.target.checked ) }
                            type     = "checkbox"
                        />
                    }
                    title         = { t.urgent }
                >
                    <p>{ t.urgentText }</p>
                </Card>

                <div className="join bg-base-300 rounded-box">
                    { CHOICES.map( ( { disabled , hint , value } ) => (
                        <Card
                            as            = "label"
                            bodyClassName = { disabled ? 'opacity-60' : undefined }
                            className     = "join-item"
                            input         = {
                                <input
                                    checked  = { size === value }
                                    disabled = { disabled }
                                    name     = "card-size"
                                    onChange = { () => setSize( value ) }
                                    type     = "radio"
                                    value    = { value }
                                />
                            }
                            key           = { value }
                            title         = { value.toUpperCase() }
                        >
                            <p>{ t[ hint ] }</p>
                        </Card>
                    ) ) }
                </div>

            </div>

            <div className="flex flex-wrap items-center gap-2">
                <Badge color={ urgent ? 'success' : 'neutral' }>{ urgent ? t.yes : t.no }</Badge>
                <Badge color="primary">{ format( t.chosen , size.toUpperCase() ) }</Badge>
            </div>

            <p className="text-xs text-base-content/70"><RichText>{ t.note }</RichText></p>

        </ExampleCard>
    ) ;
} ;

SelectExample.displayName = 'SelectExample' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.display.card'] - Dot notation path to the demo locale.
 */
const CardDemo = ( { path = 'demo.display.card' } ) =>
{
    const t = useI18n( path ) ;

    const { basic , blurb , buy , heading , sizes : scale } = t ;

    return (
        <div className="flex flex-col gap-6">

            <ExampleCard text={ basic.text } title={ basic.title }>
                <div className="flex flex-wrap items-start gap-6">

                    <Card
                        actions   = { <Button color="primary">{ buy }</Button> }
                        className = "w-96 bg-base-100 shadow-sm"
                        image     = { <CardImage alt={ basic.photo } seed={ 401 } topRight={ <Badge color="secondary">{ t.new }</Badge> } /> }
                        title     = { basic.name }
                    >
                        <p>{ blurb }</p>
                    </Card>

                    <Card
                        actions   = { <><Badge style="outline">{ basic.fashion }</Badge><Badge style="outline">{ basic.products }</Badge></> }
                        className = "w-96 bg-base-100 shadow-sm"
                        title     = { <>{ basic.titleBadge } <Badge color="secondary">{ t.new }</Badge></> }
                    >
                        <p>{ basic.plain }</p>
                    </Card>

                </div>
            </ExampleCard>

            <ExampleCard text={ scale.text } title={ scale.title }>

                <div className="flex flex-wrap items-start gap-4">
                    { sizes.toReversed().map( size => (
                        <Card
                            actions   = { <Button color="primary" size="sm">{ buy }</Button> }
                            className = "w-64 bg-base-100 shadow-sm"
                            key       = { size }
                            size      = { size }
                            title     = { format( scale.size , size ) }
                        >
                            <p>{ blurb }</p>
                        </Card>
                    ) ) }
                </div>

                <div className="flex flex-wrap items-start gap-4">

                    { styles.map( style => (
                        <Card className="w-64 bg-base-100" key={ style } style={ style } title={ `style="${ style }"` }>
                            <p className="text-sm">{ style === DASH ? scale.dash : scale.border }</p>
                        </Card>
                    ) ) }

                    <Card
                        actions   = { <Button>{ buy }</Button> }
                        className = "w-64 bg-primary text-primary-content"
                        title     = { scale.free }
                    >
                        <p className="text-sm">{ scale.freeText }</p>
                    </Card>

                </div>

            </ExampleCard>

            <FigureExample t={ t } />

            <ExampleCard text={ heading.text } title={ heading.title }>
                <div className="flex flex-wrap gap-4">
                    { TAGS.map( tag => (
                        <Card className="w-64 bg-base-100 shadow-sm" key={ tag } title={ `titleAs="${ tag }"` } titleAs={ tag }>
                            <p className="text-sm">{ tag === SPAN ? heading.span : heading.same }</p>
                        </Card>
                    ) ) }
                </div>
            </ExampleCard>

            <HeaderExample t={ t } />

            <SelectExample t={ t.select } />

        </div>
    ) ;
} ;

CardDemo.displayName = 'CardDemo' ;

export default CardDemo ;
