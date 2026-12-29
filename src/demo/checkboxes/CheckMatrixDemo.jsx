'use client' ;

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Badge          from '@/components/Badge' ;
import CheckMatrix    from '@/components/checkboxes/CheckMatrix' ;
import InitialsAvatar from '@/components/avatars/InitialsAvatar' ;
import PopoverButton  from '@/components/PopoverButton' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import Sample      from '@/demo/Sample' ;

import { MdHelpOutline as HelpIcon , MdLock as LockIcon } from 'react-icons/md' ;

/** How long the pretended server takes, in milliseconds. */
const DELAY = 700 ;

const RIGHTS = [ 'read' , 'write' , 'remove' ] ;

const TEAMS =
[
    { checked : RIGHTS               , id : 'board'   , locked : true , people : 4  } ,
    { checked : [ 'read' , 'write' ] , id : 'editors'                 , people : 12 } ,
    { checked : [ 'read' ]           , id : 'guests'                  , people : 30 } ,
] ;

const ACCESS = [ 'read' , 'write' , 'share' , 'remove' ] ;

/** Two groups, one under the other : their boxes stay in line. */
const GROUPS =
[
    [
        { checked : ACCESS               , id : 'owner' , locked : true , person : true } ,
        { checked : [ 'read' , 'write' ] , id : 'long'  , person : true , tagged : true } ,
    ] ,
    [
        { checked : [ 'read' ] , id : 'link' , noted : true } ,
    ] ,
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
    const { empty , help , holders , label , locked , narrow , none , people , rights , tag , teams , text , title } = useI18n( path ) ;

    const [ groups , setGroups ] = useState( GROUPS ) ;
    const [ rows   , setRows   ] = useState( TEAMS ) ;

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

    const access = ACCESS.map( id =>
    ( {
        id ,
        label : rights[ id ] ,
        help  : id === 'share' && (
            <PopoverButton aria-label={ help.label } ariaLabel={ help.label } icon={ HelpIcon } panel={ <p className="max-w-60 p-3 text-sm">{ help.text }</p> } shape="circle" size="xs" style="ghost" />
        ) ,
    } ) ) ;

    const allow = ( { id } , column , next ) => setGroups( list => list.map( group => group.map( row => row.id !== id ? row :
    ( {
        ...row ,
        checked : next ? [ ...row.checked , column.id ] : row.checked.filter( right => right !== column.id ) ,
    } ) ) ) ) ;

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

            <Sample title={ narrow }>
                <div className={ `${ FRAME } flex w-full max-w-86 flex-col gap-4` }>
                    { groups.map( group => (
                        <CheckMatrix
                            columns    = { access }
                            isDisabled = { row => row.locked === true }
                            key        = { group[ 0 ].id }
                            label      = { label }
                            onToggle   = { allow }
                            rows       = { group.map( row => (
                            {
                                ...row ,
                                adornment : ( row.locked && <LockIcon aria-hidden className="shrink-0 text-base-content/60" size={ 16 } /> )
                                    || ( row.tagged && <Badge className="shrink-0" size="sm" style="outline">{ tag }</Badge> ) ,
                                avatar    : row.person && <InitialsAvatar name={ holders[ row.id ].title } size="sm" /> ,
                                note      : row.noted && holders[ row.id ].note ,
                                subtitle  : holders[ row.id ].subtitle ,
                                title     : holders[ row.id ].title ,
                            } ) ) }
                        />
                    ) ) }
                </div>
            </Sample>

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
