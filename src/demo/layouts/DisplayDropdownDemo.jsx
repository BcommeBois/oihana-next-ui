'use client' ;

import { useState } from 'react' ;

import { useSearchParams } from 'next/navigation' ;

import { BsColumns , BsGrid , BsList } from 'react-icons/bs' ;
import { RiLayoutMasonryLine }         from 'react-icons/ri' ;
import { TbLayoutGrid , TbLayoutList } from 'react-icons/tb' ;

import DisplayDropDown                from '@/components/dropDowns/DisplayDropDown' ;
import Layout , { FLEX , GRID , MASONRY } from '@/components/layouts/Layout' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import RichText    from '@/demo/RichText' ;
import Sample      from '@/demo/Sample' ;

import Container from '@/display/Container' ;

const ITEMS =
[
    { id : 'aurora' } ,
    { id : 'dune' , tall : true } ,
    { id : 'alley' } ,
    { id : 'bridge' } ,
    { id : 'forest' , tall : true } ,
    { id : 'beacon' } ,
] ;

/**
 * The room kept beside the button, for the panel to stay in sight.
 */
const ROOM =
{
    bottom : 'pb-44 pt-2' ,
    left   : 'ps-52 pe-2 py-2' ,
    right  : 'pe-52 ps-2 py-2' ,
    top    : 'pt-44 pb-2' ,
} ;

const JUSTIFY = { center : 'justify-center' , end : 'justify-end' , start : 'justify-start' } ;

const DIRECTIONS =
[
    { direction : 'bottom' , placement : 'end' } ,
    { direction : 'top'    , placement : 'end' } ,
    { direction : 'left'   , placement : 'end' } ,
    { direction : 'right'  , placement : 'start' } ,
] ;

const PLACEMENTS = [ 'start' , 'center' , 'end' ] ;

const BOTH =
[
    { direction : 'top'    , placement : 'end' } ,
    { direction : 'top'    , placement : 'start' } ,
    { direction : 'top'    , placement : 'center' } ,
    { direction : 'bottom' , placement : 'start' } ,
    { direction : 'right'  , placement : 'end' } ,
    { direction : 'left'   , placement : 'start' } ,
] ;

const CORNERS =
[
    { className : 'items-start justify-start'  , id : 'topLeft' } ,
    { className : 'items-start justify-center' , id : 'top' } ,
    { className : 'items-start justify-end'    , id : 'topRight' } ,
    { className : 'items-end justify-start'    , id : 'bottomLeft' } ,
    { className : 'items-end justify-center'   , id : 'bottom' } ,
    { className : 'items-end justify-end'      , id : 'bottomRight' } ,
] ;

const ICON_SETS =
[
    { id : 'usual' } ,
    { icons : { flex : BsList , grid : BsGrid , masonry : BsColumns }                       , id : 'all' } ,
    { icons : { flex : TbLayoutList , grid : TbLayoutGrid , masonry : RiLayoutMasonryLine } , id : 'other' } ,
    { icons : { flex : BsList }                                                            , id : 'one' } ,
] ;

const COLUMNS = { xs : 1 , sm : 2 , md : 3 } ;

/**
 * What the address says when it holds no display.
 * @type {string}
 */
const NO_VALUE = '—' ;

/**
 * The key under which the choice of this page is kept.
 * @type {string}
 */
const PAGE_KEY = 'lab-display' ;

/**
 * A choice that keeps its own value and shows it.
 */
const Choice = props =>
{
    const [ value , setValue ] = useState( props.modes?.[ 0 ] ?? FLEX ) ;

    return (
        <div className="flex items-center gap-4">
            <DisplayDropDown placement="start" { ...props } onChange={ setValue } value={ value } />
            <span className="badge badge-neutral font-mono text-xs">{ value }</span>
        </div>
    ) ;
} ;

/**
 * A choice in a frame that keeps room for its panel.
 */
const Framed = ( { direction = 'bottom' , placement = 'end' , title } ) =>
{
    const [ value , setValue ] = useState( FLEX ) ;

    return (
        <Sample title={ title }>
            <div className={ `relative overflow-visible rounded-lg bg-base-300 ${ ROOM[ direction ] }` }>
                <div className={ `flex px-3 ${ JUSTIFY[ placement ] }` }>
                    <DisplayDropDown direction={ direction } onChange={ setValue } placement={ placement } value={ value } />
                </div>
            </div>
        </Sample>
    ) ;
} ;

/**
 * The choice kept in the address : `value` is read back from there.
 */
const AddressChoice = () =>
{
    const display = useSearchParams().get( 'display' ) ;

    return (
        <div className="flex items-center gap-4">
            <DisplayDropDown autoPosition pageKey={ PAGE_KEY } value={ display ?? FLEX } />
            <span className="badge badge-neutral font-mono text-xs">?display={ display ?? NO_VALUE }</span>
        </div>
    ) ;
} ;

/**
 * Demo of `DisplayDropDown`.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.layouts.displayDropdown'] - Dot notation path to the demo locale.
 */
const DisplayDropdownDemo = ( { path = 'demo.layouts.displayDropdown' } ) =>
{
    const t = useI18n( path ) ;

    const [ live , setLive ] = useState( FLEX ) ;

    return (
        <Container className="flex flex-col gap-8" maxWidth="max-w-5xl">

            <h2 className="text-2xl font-bold"><RichText>{ t.title }</RichText></h2>

            <ExampleCard title={ t.modes.title }>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <Sample title={ t.modes.usual }><Choice /></Sample>
                    <Sample title="`[ 'flex' , 'masonry' ]`"><Choice modes={ [ FLEX , MASONRY ] } /></Sample>
                    <Sample title="`[ 'flex' , 'grid' ]`"><Choice modes={ [ FLEX , GRID ] } /></Sample>
                    <Sample title={ t.modes.single }><Choice modes={ [ FLEX ] } /></Sample>
                </div>
            </ExampleCard>

            <ExampleCard title={ t.direction.title }>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    { DIRECTIONS.map( ( { direction , placement } ) => (
                        <Framed direction={ direction } key={ direction } placement={ placement } title={ direction === 'bottom' ? t.direction.usual : `\`${ direction }\`` } />
                    ) ) }
                </div>
            </ExampleCard>

            <ExampleCard title={ t.placement.title }>
                <div className="grid grid-cols-3 gap-4">
                    { PLACEMENTS.map( placement => (
                        <Framed key={ placement } placement={ placement } title={ placement === 'end' ? t.placement.usual : `\`${ placement }\`` } />
                    ) ) }
                </div>
            </ExampleCard>

            <ExampleCard title={ t.both.title }>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                    { BOTH.map( ( { direction , placement } ) => (
                        <Framed direction={ direction } key={ `${ direction }-${ placement }` } placement={ placement } title={ `\`${ direction }\` + \`${ placement }\`` } />
                    ) ) }
                </div>
            </ExampleCard>

            <ExampleCard text={ t.icons.text } title={ t.icons.title }>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    { ICON_SETS.map( ( { icons , id } ) => <Sample key={ id } title={ t.icons[ id ] }><Choice icons={ icons } /></Sample> ) }
                </div>
            </ExampleCard>

            <ExampleCard text={ t.auto.text } title={ t.auto.title }>
                <div className="grid grid-cols-3 gap-3">
                    { CORNERS.map( ( { className , id } ) => (
                        <Sample key={ id } title={ t.auto[ id ] }>
                            <div className={ `relative flex h-32 rounded-lg bg-base-300 p-3 ${ className }` }>
                                <DisplayDropDown autoPosition onChange={ setLive } value={ live } />
                            </div>
                        </Sample>
                    ) ) }
                </div>
            </ExampleCard>

            <ExampleCard text={ t.url.text } title={ t.url.title }>
                <AddressChoice />
            </ExampleCard>

            <ExampleCard text={ t.live.text } title={ t.live.title }>
                <div className="flex items-center justify-end gap-3">
                    <span className="badge badge-neutral font-mono text-xs">{ live }</span>
                    <DisplayDropDown autoPosition onChange={ setLive } value={ live } />
                </div>
                <Layout className="rounded-box bg-base-300 p-4" cols={ COLUMNS } columns={ COLUMNS } display={ live } gap={ 3 } wrap={ { lg : 'nowrap' , xs : 'wrap' } }>
                    { ITEMS.map( ( { id , tall } ) => (
                        <div className={ `flex flex-col gap-1 rounded-lg border border-base-content/10 bg-base-100 p-4 ${ tall ? 'pb-12' : '' }` } key={ id }>
                            <div className="mb-2 aspect-video w-full rounded bg-accent/20" />
                            <p className="text-sm font-semibold">{ t.items[ id ] }</p>
                            <p className="text-xs text-base-content/60">{ t.live.card }</p>
                        </div>
                    ) ) }
                </Layout>
            </ExampleCard>

        </Container>
    ) ;
} ;

DisplayDropdownDemo.displayName = 'DisplayDropdownDemo' ;

export default DisplayDropdownDemo ;
