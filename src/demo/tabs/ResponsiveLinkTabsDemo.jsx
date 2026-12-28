'use client' ;

/**
 * ResponsiveLinkTabsDemo — `ResponsiveLinkTabs`, by query parameter then by path,
 * with a choice of the width it folds at and of the side its list comes from.
 *
 * @module demo/tabs/ResponsiveLinkTabsDemo
 */

import { useId , useState } from 'react' ;

import { MdAssessment , MdCalendarMonth , MdDashboard , MdEditNote , MdFolder , MdGroups , MdImage , MdMenu , MdMovie , MdPermMedia , MdTab , MdToday , MdTune , MdViewWeek } from 'react-icons/md' ;

import ResponsiveLinkTabs from '@/components/tabs/ResponsiveLinkTabs' ;

import useI18n from '@/contexts/locale/useI18n' ;

import RichText from '@/demo/RichText' ;

/**
 * Ten sections, a group of three and one of four.
 * @type {Object[]}
 */
const SECTIONS =
[
    { id : 'overview' , value : null       , Icon : MdDashboard } ,
    { id : 'team'     , value : 'team'     , Icon : MdGroups } ,
    { id : 'settings' , value : 'settings' , Icon : MdTune } ,
    {
        id       : 'reports' ,
        Icon     : MdAssessment ,
        children :
        [
            { id : 'day'   , value : 'day'   , Icon : MdToday } ,
            { id : 'week'  , value : 'week'  , Icon : MdViewWeek } ,
            { id : 'month' , value : 'month' , Icon : MdCalendarMonth } ,
        ] ,
    } ,
    {
        id       : 'media' ,
        Icon     : MdPermMedia ,
        children :
        [
            { id : 'photos' , value : 'photos' , Icon : MdImage } ,
            { id : 'videos' , value : 'videos' , Icon : MdMovie } ,
            { id : 'files'  , value : 'files'  , Icon : MdFolder } ,
            { id : 'notes'  , value : 'notes'  , Icon : MdEditNote } ,
        ] ,
    } ,
] ;

const COUNTS = { files : 128 , notes : 12 , photos : 37 , team : 4 , videos : 0 , week : 2 } ;

/**
 * Pages of the showcase.
 * @type {Object[]}
 */
const PAGES =
[
    { id : 'tabs'  , href : '/components/tabs'  , Icon : MdTab } ,
    { id : 'menus' , href : '/components/menus' , Icon : MdMenu } ,
    { id : 'dock'  , href : '/components/dock'  , Icon : MdDashboard } ,
] ;

const WIDTHS = [ 'sm' , 'md' , 'lg' , 'xl' , 'never' ] ;

const SIDES =
{
    bottom : 'bottom' ,
    start  : 'start' ,
    end    : 'end' ,
    mix    : { xs : 'bottom' , md : 'end' } ,
} ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.tabs.responsive'] - Dot notation path to the demo locale.
 */
const ResponsiveLinkTabsDemo = ( { path = 'demo.tabs.responsive' } ) =>
{
    const t = useI18n( path ) ;

    const id = useId() ;

    const [ side  , setSide  ] = useState( 'mix' ) ;
    const [ width , setWidth ] = useState( 'sm' ) ;

    const settings = { compactBelow : width === 'never' ? false : width , placement : SIDES[ side ] } ;

    return (
        <div className="card bg-base-200 shadow-xl">
            <div className="card-body gap-6">

                <h2 className="card-title block"><RichText>{ t.title }</RichText></h2>

                <p className="text-sm text-base-content/70"><RichText>{ t.text }</RichText></p>

                <div className="flex flex-wrap gap-4">
                    <label className="flex flex-col gap-1 text-sm" htmlFor={ `${ id }-width` }>
                        { t.below }
                        <select className="select select-sm w-36" id={ `${ id }-width` } onChange={ event => setWidth( event.target.value ) } value={ width }>
                            { WIDTHS.map( value => <option key={ value } value={ value }>{ value === 'never' ? t.never : value }</option> ) }
                        </select>
                    </label>
                    <label className="flex max-w-full flex-col gap-1 text-sm" htmlFor={ `${ id }-side` }>
                        { t.side }
                        <select className="select select-sm w-60 max-w-full" id={ `${ id }-side` } onChange={ event => setSide( event.target.value ) } value={ side }>
                            { Object.keys( SIDES ).map( value => <option key={ value } value={ value }>{ t[ value ].replaceAll( '`' , '' ) }</option> ) }
                        </select>
                    </label>
                </div>

                <div className="flex flex-col gap-2">
                    <p className="text-sm text-base-content/70"><RichText>{ t.query }</RichText></p>
                    <div className="rounded-box bg-base-100 p-3">
                        <ResponsiveLinkTabs { ...settings } counts={ COUNTS } labels={ t.tabs } paramName="section" tabs={ SECTIONS } />
                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <p className="text-sm text-base-content/70"><RichText>{ t.path }</RichText></p>
                    <div className="rounded-box bg-base-100 p-3">
                        <ResponsiveLinkTabs { ...settings } pendingIndicator labels={ t.pages } tabs={ PAGES } />
                    </div>
                </div>

            </div>
        </div>
    ) ;
} ;

ResponsiveLinkTabsDemo.displayName = 'ResponsiveLinkTabsDemo' ;

export default ResponsiveLinkTabsDemo ;
