'use client' ;

import { useState } from 'react' ;

import { MdFirstPage , MdLastPage , MdNavigateBefore , MdNavigateNext } from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Badge      from '@/components/Badge' ;
import Button     from '@/components/Button' ;
import Pagination from '@/components/paginations/Pagination' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Code        from '@/demo/Code' ;
import ExampleCard from '@/demo/ExampleCard' ;
import RichText    from '@/demo/RichText' ;

import Container from '@/display/Container' ;

const BASIC_CODE = `
const [ offset , setOffset ] = useState( 0 ) ;

<Pagination
    limit    = { 10 }
    offset   = { offset }
    total    = { 100 }
    onChange = { offset => setOffset( offset ) }
/>` ;

const FORMAT_CODE = `
const labelFormat = ( page , pageCount , offset , total ) =>
    \`\${ offset + 1 } to \${ Math.min( offset + limit , total ) } of \${ total } items\` ;

<Pagination label labelFormat={ labelFormat } />` ;

const MINIMAL_CODE = `<Pagination showFirst={ false } showLast={ false } />` ;

const ICONS_CODE = `
import { MdFirstPage , MdLastPage , MdNavigateBefore , MdNavigateNext } from 'react-icons/md' ;

<Pagination
    FirstIcon = { MdFirstPage }
    LastIcon  = { MdLastPage }
    NextIcon  = { MdNavigateNext }
    PrevIcon  = { MdNavigateBefore }
/>` ;

const ALIGN_CODE = `
<Pagination className="justify-center" />

<div className="flex justify-center">
    <Pagination />
</div>` ;

const COMPACT_CODE = `
<Pagination compactBelow="md" />

<Pagination compact jumpMode="modal" />` ;

const RANGE_CODE = `
<Pagination
    limit         = { limit }
    offset        = { offset }
    total         = { 10269 }
    onChange      = { offset => setOffset( offset ) }
    showRange
    pageSizes     = { [ 24 , 48 , 96 , 200 ] }
    onLimitChange = { limit => { setLimit( limit ) ; setOffset( 0 ) ; } }
/>` ;

const POSITION_CODE = `<Pagination label labelPosition="bottom" labelAlign="start" />` ;

const ALIGNMENTS = [ 'justify-start' , 'justify-center' , 'justify-end' ] ;

const COLORS = [ 'primary' , 'secondary' , 'accent' ] ;

const PAGE_SIZES = [ 24 , 48 , 96 , 200 ] ;

const SIZES = [ 'xs' , 'sm' , 'md' , 'lg' ] ;

const USUAL_SIZE = 'sm' ;

const POSITIONS =
[
    { labelPosition : 'left' } ,
    { labelPosition : 'top'    , labelAlign : 'center' } ,
    { labelPosition : 'top'    , labelAlign : 'start'  } ,
    { labelPosition : 'top'    , labelAlign : 'end'    } ,
    { labelPosition : 'bottom' , labelAlign : 'center' } ,
    { labelPosition : 'bottom' , labelAlign : 'start'  } ,
    { labelPosition : 'bottom' , labelAlign : 'end'    } ,
] ;

/**
 * The states of the rows of the table, and their colour.
 */
const STATUSES =
[
    { id : 'active'   , color : 'success' } ,
    { id : 'pending'  , color : 'warning' } ,
    { id : 'inactive' , color : 'neutral' } ,
] ;

const TABLE_LIMIT = 5 ;
const TABLE_TOTAL = 47 ;

/**
 * A pagination that keeps its own page.
 *
 * @param {Object} props - The props of `Pagination`.
 */
const Paged = ( { limit = 10 , total = 100 , ...props } ) =>
{
    const [ offset , setOffset ] = useState( 0 ) ;

    return <Pagination limit={ limit } offset={ offset } onChange={ setOffset } total={ total } { ...props } /> ;
} ;

/**
 * A pagination that also keeps its number of items by page.
 *
 * @param {Object} props - The props of `Pagination`.
 */
const Resizable = props =>
{
    const [ limit  , setLimit  ] = useState( PAGE_SIZES[ 1 ] ) ;
    const [ offset , setOffset ] = useState( 0 ) ;

    const resize = value =>
    {
        setLimit( value ) ;
        setOffset( 0 ) ;
    } ;

    return <Pagination limit={ limit } offset={ offset } onChange={ setOffset } onLimitChange={ resize } pageSizes={ PAGE_SIZES } total={ 10269 } { ...props } /> ;
} ;

/**
 * One case, named by a sentence or by its props.
 */
const Case = ( { children , text } ) => (
    <div className="flex flex-col gap-2 rounded-box bg-base-100 p-4">
        <p className="text-sm"><RichText>{ text }</RichText></p>
        { children }
    </div>
) ;

/**
 * Demo of `Pagination`.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.paginations.pagination'] - Dot notation path to the demo locale.
 */
const PaginationDemo = ( { path = 'demo.paginations.pagination' } ) =>
{
    const t = useI18n( path ) ;

    const [ basic , setBasic ] = useState( 0 ) ;
    const [ jump  , setJump  ] = useState( 0 ) ;
    const [ table , setTable ] = useState( 0 ) ;

    const rows = Array.from
    (
        { length : Math.min( TABLE_LIMIT , TABLE_TOTAL - table ) } ,
        ( _ , index ) => ( { id : table + index + 1 , status : STATUSES[ ( table + index ) % STATUSES.length ] } ) ,
    ) ;

    return (
        <Container className="flex flex-col gap-6" maxWidth="max-w-7xl">

            <ExampleCard title={ t.basic.title }>
                <div className="flex items-center gap-2">
                    <Badge>{ format( t.basic.page , basic / 10 + 1 ) }</Badge>
                    <Badge color="neutral">{ format( t.basic.offset , basic ) }</Badge>
                </div>
                <Pagination limit={ 10 } offset={ basic } onChange={ setBasic } total={ 100 } />
                <Code>{ BASIC_CODE }</Code>
            </ExampleCard>

            <ExampleCard title={ t.label.title }>
                <Paged label limit={ 12 } total={ 250 } />
            </ExampleCard>

            <ExampleCard title={ t.format.title }>
                <Paged
                    label
                    labelFormat = { ( _page , _pageCount , offset , total ) => format( t.format.range , offset + 1 , Math.min( offset + 15 , total ) , total ) }
                    limit       = { 15 }
                    total       = { 300 }
                />
                <Code>{ FORMAT_CODE }</Code>
            </ExampleCard>

            <ExampleCard title={ t.table.title }>
                <div className="overflow-x-auto">
                    <table className="table table-zebra">
                        <thead>
                            <tr>
                                <th>{ t.table.id }</th>
                                <th>{ t.table.name }</th>
                                <th>{ t.table.status }</th>
                            </tr>
                        </thead>
                        <tbody>
                            { rows.map( ( { id , status } ) => (
                                <tr key={ id }>
                                    <td>{ id }</td>
                                    <td>{ format( t.table.item , id ) }</td>
                                    <td><Badge color={ status.color } size="sm">{ t.table[ status.id ] }</Badge></td>
                                </tr>
                            ) ) }
                        </tbody>
                    </table>
                </div>
                <Pagination label limit={ TABLE_LIMIT } offset={ table } onChange={ setTable } total={ TABLE_TOTAL } />
            </ExampleCard>

            <ExampleCard title={ t.sizes.title }>
                { SIZES.map( size => (
                    <Case key={ size } text={ size === USUAL_SIZE ? t.sizes.usual : `\`size="${ size }"\`` }>
                        <Paged limit={ 8 } size={ size } total={ 80 } />
                    </Case>
                ) ) }
            </ExampleCard>

            <ExampleCard title={ t.colors.title }>
                { COLORS.map( color => <Paged activeColor={ color } color={ color } key={ color } label={ t.colors[ color ] } /> ) }
                <Paged activeColor="info" label={ t.colors.info } />
                <Paged activeColor="info" label={ t.colors.ghost } style="ghost" />
            </ExampleCard>

            <ExampleCard title={ t.minimal.title }>
                <Paged showFirst={ false } showLast={ false } total={ 50 } />
                <Code>{ MINIMAL_CODE }</Code>
            </ExampleCard>

            <ExampleCard title={ t.icons.title }>
                <Paged FirstIcon={ MdFirstPage } LastIcon={ MdLastPage } NextIcon={ MdNavigateNext } PrevIcon={ MdNavigateBefore } />
                <Code>{ ICONS_CODE }</Code>
            </ExampleCard>

            <ExampleCard title={ t.edges.title }>
                <Case text={ t.edges.few }>
                    <Paged label total={ 15 } />
                </Case>
                <Case text={ t.edges.many }>
                    <Paged label pageOffset={ 3 } total={ 1000 } />
                </Case>
                <Case text={ t.edges.single }>
                    <Paged limit={ 20 } total={ 10 } />
                    <p className="text-xs text-base-content/70">{ t.edges.singleText }</p>
                </Case>
            </ExampleCard>

            <ExampleCard title={ t.disabled.title }>
                <Pagination disabled label={ t.disabled.label } limit={ 10 } offset={ 20 } onChange={ () => {} } total={ 100 } />
            </ExampleCard>

            <ExampleCard title={ t.jump.title }>
                <div className="flex items-center gap-2">
                    <Button onClick={ () => setJump( 0 ) } size="sm" style="ghost">{ t.jump.first }</Button>
                    <Button onClick={ () => setJump( 50 ) } size="sm" style="ghost">{ t.jump.sixth }</Button>
                </div>
                <Pagination label limit={ 10 } offset={ jump } onChange={ setJump } total={ 100 } />
            </ExampleCard>

            <ExampleCard title={ t.align.title }>
                { ALIGNMENTS.map( align => (
                    <Case key={ align } text={ `\`${ align }\`` }>
                        <Paged className={ align } label limit={ 12 } total={ 250 } />
                    </Case>
                ) ) }
                <Case text={ t.align.wrapper }>
                    <div className="flex justify-center">
                        <Paged limit={ 12 } total={ 250 } />
                    </div>
                </Case>
                <Code>{ ALIGN_CODE }</Code>
            </ExampleCard>

            <ExampleCard text={ t.compact.text } title={ t.compact.title }>
                <Case text={ t.compact.below }>
                    <Paged compactBelow="md" label limit={ 48 } total={ 10269 } />
                </Case>
                <Case text={ t.compact.input }>
                    <Paged compact jumpMode="input" limit={ 48 } total={ 10269 } />
                </Case>
                <Case text={ t.compact.modal }>
                    <Paged compact jumpMode="modal" limit={ 48 } total={ 10269 } />
                </Case>
                <Code>{ COMPACT_CODE }</Code>
            </ExampleCard>

            <ExampleCard text={ t.range.text } title={ t.range.title }>
                <Case text="`showRange`">
                    <Paged limit={ 48 } showRange total={ 10269 } />
                </Case>
                <Case text="`showRange` + `pageSizes`">
                    <Resizable showRange />
                </Case>
                <Case text="`compact` + `showRange` + `pageSizes`">
                    <Resizable compact showRange />
                </Case>
                <Code>{ RANGE_CODE }</Code>
            </ExampleCard>

            <ExampleCard title={ t.position.title }>
                <Case text={ t.position.usual }>
                    <Paged label limit={ 12 } total={ 250 } />
                </Case>
                { POSITIONS.map( ( { labelAlign , labelPosition } ) => (
                    <Case
                        key  = { `${ labelPosition }-${ labelAlign }` }
                        text = { `\`labelPosition="${ labelPosition }"\`${ labelAlign ? ` \`labelAlign="${ labelAlign }"\`` : '' }` }
                    >
                        <Paged label labelAlign={ labelAlign } labelPosition={ labelPosition } limit={ 12 } total={ 250 } />
                    </Case>
                ) ) }
                <Code>{ POSITION_CODE }</Code>
            </ExampleCard>

        </Container>
    ) ;
} ;

PaginationDemo.displayName = 'PaginationDemo' ;

export default PaginationDemo ;
