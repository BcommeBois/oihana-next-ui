'use client' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Avatar   from '@/components/avatars/Avatar' ;
import Badge    from '@/components/Badge' ;
import Button   from '@/components/Button' ;
import Checkbox from '@/components/checkboxes/Checkbox' ;
import Table    from '@/components/layouts/Table' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import Sample      from '@/demo/Sample' ;

const PEOPLE =
[
    { avatar : 'bg-primary text-primary-content'     , colour : 'blue'   , id : 1 , job : 'quality'    , mail : 'cy@example.com'    , name : 'Cy Ganderton' , online : true  } ,
    { avatar : 'bg-secondary text-secondary-content' , colour : 'purple' , id : 2 , job : 'support'    , mail : 'hart@example.com'  , name : 'Hart Hagerty' , online : false } ,
    { avatar : 'bg-accent text-accent-content'       , colour : 'red'    , id : 3 , job : 'accounting' , mail : 'brice@example.com' , name : 'Brice Swyre'  , online : true  } ,
] ;

const COLOURS = [ 'blue' , 'red' , 'green' , 'purple' , 'yellow' ] ;
const JOBS    = [ 'quality' , 'support' , 'accounting' ] ;
const PLACES  = [ 'Nantes' , 'Lyon' , 'Lille' , 'Rennes' ] ;

const MANY = Array.from( { length : 20 } , ( _ , index ) =>
({
    colour : COLOURS[ index % COLOURS.length ] ,
    date   : `2024-${ String( ( index % 12 ) + 1 ).padStart( 2 , '0' ) }-15` ,
    id     : index + 1 ,
    job    : JOBS[ index % JOBS.length ] ,
    place  : PLACES[ index % PLACES.length ] ,
}) ) ;

/**
 * Names, grouped by their first letter.
 */
const GROUPS =
[
    { letter : 'A' , names : [ 'Ada' , 'Alice' , 'Anatole' ] } ,
    { letter : 'B' , names : [ 'Basile' , 'Bruno' ] } ,
    { letter : 'C' , names : [ 'Camille' , 'Clara' ] } ,
    { letter : 'D' , names : [ 'David' , 'Diane' ] } ,
    { letter : 'E' , names : [ 'Elsa' , 'Emile' ] } ,
    { letter : 'L' , names : [ 'Lina' , 'Louis' ] } ,
    { letter : 'M' , names : [ 'Marius' , 'Mona' ] } ,
    { letter : 'S' , names : [ 'Sam' , 'Sofia' ] } ,
] ;

const SHORT = [ 'name' , 'job' , 'colour' ] ;
const LONG  = [ 'name' , 'job' , 'company' , 'place' , 'date' , 'colour' ] ;

/**
 * The names of the columns, after the one of the numbers.
 */
const HeadRow = ( { columns , last = false , t , tag : Tag = 'th' } ) => (
    <tr>
        <th>{ t.number }</th>
        { columns.map( column => <Tag key={ column }>{ t.columns[ column ] }</Tag> ) }
        { last && <th>{ t.number }</th> }
    </tr>
) ;

/**
 * The three people, in a plain table.
 */
const People = ( { rowClassName , t , ...props } ) => (
    <Table { ...props }>
        <thead><HeadRow columns={ SHORT } t={ t } /></thead>
        <tbody>
            { PEOPLE.map( ( { colour , id , job , name } , index ) => (
                <tr className={ rowClassName?.( index ) } key={ id }>
                    <th>{ id }</th>
                    <td>{ name }</td>
                    <td>{ t.jobs[ job ] }</td>
                    <td>{ t.colours[ colour ] }</td>
                </tr>
            ) ) }
        </tbody>
    </Table>
) ;

/**
 * The rows of the long table.
 */
const LongRows = ( { last = false , rows , t } ) => rows.map( ( { colour , date , id , job , place } ) => (
    <tr key={ id }>
        <th>{ id }</th>
        <td>{ format( t.person , id ) }</td>
        <td>{ t.jobs[ job ] }</td>
        <td>{ format( t.company , id ) }</td>
        <td>{ place }</td>
        <td>{ date }</td>
        <td>{ t.colours[ colour ] }</td>
        { last && <th>{ id }</th> }
    </tr>
) ) ;

/**
 * Demo of `Table`.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.layouts.table'] - Dot notation path to the demo locale.
 */
const TableDemo = ( { path = 'demo.layouts.table' } ) =>
{
    const t = useI18n( path ) ;

    return (
        <div className="flex flex-col gap-8">

            <ExampleCard title={ t.basic.title }>
                <People t={ t } />
                <Sample title={ t.basic.framed }>
                    <People containerClassName="rounded-box border border-base-content/5 bg-base-100" t={ t } />
                </Sample>
            </ExampleCard>

            <ExampleCard title={ t.rows.title }>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <Sample title={ t.rows.active }>
                        <People rowClassName={ index => index === 0 ? 'bg-base-300' : undefined } t={ t } />
                    </Sample>
                    <Sample title={ t.rows.hover }>
                        <People rowClassName={ () => 'hover:bg-base-300' } t={ t } />
                    </Sample>
                </div>
            </ExampleCard>

            <ExampleCard title={ t.zebra.title }>
                <People t={ t } zebra />
            </ExampleCard>

            <ExampleCard title={ t.sizes.title }>
                <Sample title="`xs`">
                    <Table size="xs" zebra>
                        <thead><HeadRow columns={ LONG } t={ t } /></thead>
                        <tbody><LongRows rows={ MANY.slice( 0 , 5 ) } t={ t } /></tbody>
                    </Table>
                </Sample>
                <Sample title="`sm`"><People size="sm" t={ t } /></Sample>
                <Sample title="`lg`"><People size="lg" t={ t } /></Sample>
            </ExampleCard>

            <ExampleCard text={ t.pinRows.text } title={ t.pinRows.title }>
                <Table containerClassName="h-72 bg-base-200" pinRows size="sm">
                    { GROUPS.flatMap( ( { letter , names } ) => [
                        <thead key={ `head-${ letter }` }>
                            <tr><th>{ letter }</th></tr>
                        </thead> ,
                        <tbody key={ letter }>
                            { names.map( name => <tr key={ name }><td>{ name }</td></tr> ) }
                        </tbody> ,
                    ] ) }
                </Table>
            </ExampleCard>

            <ExampleCard text={ t.pinCols.text } title={ t.pinCols.title }>
                <Table containerClassName="h-72 w-full max-w-xl" pinCols pinRows size="xs">
                    <thead><HeadRow columns={ LONG } last t={ t } tag="td" /></thead>
                    <tbody className="whitespace-nowrap"><LongRows last rows={ MANY } t={ t } /></tbody>
                    <tfoot><HeadRow columns={ LONG } last t={ t } tag="td" /></tfoot>
                </Table>
            </ExampleCard>

            <ExampleCard title={ t.rich.title }>
                <Table>
                    <thead>
                        <tr>
                            <th><Checkbox aria-label={ t.rich.all } /></th>
                            <th>{ t.columns.name }</th>
                            <th>{ t.columns.job }</th>
                            <th>{ t.columns.colour }</th>
                            <th>{ t.rich.actions }</th>
                        </tr>
                    </thead>
                    <tbody>
                        { PEOPLE.map( ( { colour , id , job , name } ) => (
                            <tr key={ id }>
                                <th><Checkbox aria-label={ format( t.rich.one , name ) } /></th>
                                <td>
                                    <div className="flex items-center gap-3">
                                        <Avatar innerClassName="w-12 rounded-full bg-neutral text-neutral-content" placeholder>
                                            <span className="text-xl">{ name.charAt( 0 ) }</span>
                                        </Avatar>
                                        <div>
                                            <div className="font-bold">{ name }</div>
                                            <div className="text-sm opacity-60">{ t.rich.country }</div>
                                        </div>
                                    </div>
                                </td>
                                <td><Badge size="sm" style="soft">{ t.jobs[ job ] }</Badge></td>
                                <td>{ t.colours[ colour ] }</td>
                                <th><Button size="xs" style="ghost">{ t.rich.details }</Button></th>
                            </tr>
                        ) ) }
                    </tbody>
                </Table>
            </ExampleCard>

            <ExampleCard title={ t.status.title }>
                <Table>
                    <thead>
                        <tr>
                            <th>{ t.number }</th>
                            <th>{ t.columns.user }</th>
                            <th>{ t.columns.status }</th>
                            <th>{ t.columns.job }</th>
                        </tr>
                    </thead>
                    <tbody>
                        { PEOPLE.map( ( { avatar , id , job , mail , name , online } ) => (
                            <tr key={ id }>
                                <th>{ id }</th>
                                <td>
                                    <div className="flex items-center gap-3">
                                        <Avatar indicator={ online ? 'online' : 'offline' } innerClassName={ `w-12 rounded-full ${ avatar }` } placeholder>
                                            <span className="text-xl">{ name.charAt( 0 ) }</span>
                                        </Avatar>
                                        <div>
                                            <div className="font-bold">{ name }</div>
                                            <div className="text-sm opacity-60">{ mail }</div>
                                        </div>
                                    </div>
                                </td>
                                <td><Badge color={ online ? 'success' : 'neutral' } size="sm">{ online ? t.status.online : t.status.offline }</Badge></td>
                                <td>{ t.jobs[ job ] }</td>
                            </tr>
                        ) ) }
                    </tbody>
                </Table>
            </ExampleCard>

        </div>
    ) ;
} ;

TableDemo.displayName = 'TableDemo' ;

export default TableDemo ;
