'use client' ;

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import CheckMatrix from '@/components/checkboxes/CheckMatrix' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import Sample      from '@/demo/Sample' ;

import { MdLock as LockIcon } from 'react-icons/md' ;

/** How long the pretended server takes, in milliseconds. */
const DELAY = 700 ;

const RIGHTS = [ 'read' , 'write' , 'remove' ] ;

const TEAMS =
[
    { checked : RIGHTS               , id : 'board'   , locked : true , people : 4  } ,
    { checked : [ 'read' , 'write' ] , id : 'editors'                 , people : 12 } ,
    { checked : [ 'read' ]           , id : 'guests'                  , people : 30 } ,
] ;

const FRAME = 'rounded-box bg-base-100 p-4' ;

/**
 * Demo of `CheckMatrix`.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.forms.checkMatrix'] - Dot notation path to the demo locale.
 */
const CheckMatrixDemo = ( { path = 'demo.forms.checkMatrix' } ) =>
{
    const { empty , label , locked , none , people , rights , teams , text , title } = useI18n( path ) ;

    const [ rows , setRows ] = useState( TEAMS ) ;

    const change = ( id , update ) => setRows( list => list.map( row => row.id === id ? { ...row , ...update( row ) } : row ) ) ;

    const toggle = ( { id } , column , next ) =>
    {
        change( id , () => ( { busy : true } ) ) ;

        setTimeout( () => change( id , ( { checked } ) =>
        ( {
            busy    : false ,
            checked : next ? [ ...checked , column.id ] : checked.filter( right => right !== column.id ) ,
        } ) ) , DELAY ) ;
    } ;

    const columns = RIGHTS.map( id => ( { id , label : rights[ id ] } ) ) ;

    return (
        <ExampleCard text={ text } title={ title }>

            <div className={ FRAME }>
                <CheckMatrix
                    columns    = { columns }
                    isDisabled = { row => row.locked === true }
                    label      = { label }
                    onToggle   = { toggle }
                    rows       = { rows.map( row => (
                    {
                        ...row ,
                        adornment : row.locked && <LockIcon aria-hidden className="shrink-0 text-base-content/60" size={ 16 } /> ,
                        note      : row.locked && locked ,
                        subtitle  : format( people , row.people ) ,
                        title     : teams[ row.id ] ,
                    } ) ) }
                />
            </div>

            <Sample title={ none }>
                <div className={ FRAME }>
                    <CheckMatrix columns={ columns } empty={ empty } label={ label } />
                </div>
            </Sample>

        </ExampleCard>
    ) ;
} ;

CheckMatrixDemo.displayName = 'CheckMatrixDemo' ;

export default CheckMatrixDemo ;
