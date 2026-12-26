'use client' ;

/**
 * StatDemo — `Stats` and `Stat` : figures side by side.
 *
 * @module demo/StatDemo
 */

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Button from '@/components/Button' ;
import Stat   from '@/components/stats/Stat' ;
import Stats  from '@/components/stats/Stats' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ChoiceRow   from '@/demo/ChoiceRow' ;
import ExampleCard from '@/demo/ExampleCard' ;
import Sample      from '@/demo/Sample' ;

import useNumberFormat from '@/hooks/useNumberFormat' ;

import { HORIZONTAL , VERTICAL , directions } from '@/themes/components/stat' ;

import
{
    MdBolt         as BoltIcon ,
    MdDownload     as DownloadIcon ,
    MdFavorite     as LikeIcon ,
    MdPersonAdd    as UserIcon ,
    MdTrendingDown as DownIcon ,
    MdTrendingUp   as UpIcon ,
}
from 'react-icons/md' ;

/** A short palette : the full one is too long for a row of buttons. */
const PALETTE = [ 'primary' , 'secondary' , 'accent' , 'success' , 'warning' , 'error' ] ;

const EUROS = { style : 'currency' , currency : 'EUR' , maximumFractionDigits : 0 } ;

const BALANCE = 89400 ;

const COLUMNS = { xs : 1 , sm : 2 , xl : 4 } ;

const RESPONSIVE = { xs : VERTICAL , lg : HORIZONTAL } ;

/**
 * One colour for all, or one by part.
 *
 * @param {Object} props
 * @param {string} props.none - The name of the empty colour.
 * @param {Object} props.t - The texts of the example.
 * @param {string} props.title - The title of the figure.
 */
const ColorExample = ( { none , t , title } ) =>
{
    const [ color            , setColor            ] = useState( 'primary' ) ;
    const [ descriptionColor , setDescriptionColor ] = useState( 'success' ) ;
    const [ figureColor      , setFigureColor      ] = useState( undefined ) ;
    const [ valueColor       , setValueColor       ] = useState( undefined ) ;

    const { formatNumber , formatPercent } = useNumberFormat() ;

    return (
        <ExampleCard text={ t.text } title={ t.title }>

            <div className="flex flex-col gap-3 rounded-box bg-base-100 p-4">
                <ChoiceRow label="color"            none={ none } onChange={ setColor }            options={ PALETTE } value={ color } />
                <ChoiceRow label="valueColor"       none={ none } onChange={ setValueColor }       options={ PALETTE } value={ valueColor } />
                <ChoiceRow label="descriptionColor" none={ none } onChange={ setDescriptionColor } options={ PALETTE } value={ descriptionColor } />
                <ChoiceRow label="figureColor"      none={ none } onChange={ setFigureColor }      options={ PALETTE } value={ figureColor } />
            </div>

            <Stats className="w-fit bg-base-100 shadow">
                <Stat
                    color            = { color }
                    description      = { `↗︎ ${ formatNumber( 12400 , EUROS ) } (${ formatPercent( 0.1 ) })` }
                    descriptionColor = { descriptionColor }
                    figure           = { <UpIcon className="size-8" /> }
                    figureColor      = { figureColor }
                    title            = { title }
                    value            = { formatNumber( 128400 , EUROS ) }
                    valueColor       = { valueColor }
                />
            </Stats>

        </ExampleCard>
    ) ;
} ;

ColorExample.displayName = 'ColorExample' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.display.stat'] - Dot notation path to the demo locale.
 */
const StatDemo = ( { path = 'demo.display.stat' } ) =>
{
    const { basic , colors , columns , direction : way , extras , more , none , period , titles } = useI18n( path ) ;

    const { formatCompact , formatNumber , formatPercent } = useNumberFormat() ;

    const [ direction , setDirection ] = useState( HORIZONTAL ) ;

    const growth  = format( more , formatPercent( 0.21 ) ) ;
    const balance = formatNumber( BALANCE , EUROS ) ;

    const summary =
    [
        { color : 'primary'   , description : growth , figure : <LikeIcon className="size-8" />     , id : 'likes'     , title : titles.likes     , value : formatCompact( 25600 ) } ,
        { color : 'secondary' , description : growth , figure : <BoltIcon className="size-8" />     , id : 'views'     , title : titles.views     , value : formatCompact( 2600000 ) } ,
        {                       description : period , figure : <DownloadIcon className="size-8" /> , id : 'downloads' , title : titles.downloads , value : formatCompact( 31000 ) } ,
    ] ;

    const items =
    [
        { description : period , id : 'downloads' , title : titles.downloads , value : formatCompact( 31000 ) } ,
        { color : 'success' , description : `↗︎ 400 (${ formatPercent( 0.22 ) })` , figure : <UserIcon className="size-8" /> , id : 'users' , title : titles.users , value : formatNumber( 4200 ) } ,
        { color : 'error'   , description : `↘︎ 90 (${ formatPercent( 0.14 ) })`  , figure : <DownIcon className="size-8" /> , id : 'churn' , title : titles.churn , value : formatNumber( 1200 ) } ,
    ] ;

    return (
        <div className="flex flex-col gap-6">

            <ExampleCard text={ basic.text } title={ basic.title }>
                <Stats className="w-fit bg-base-100 shadow">
                    <Stat description={ growth } title={ titles.views } value={ formatNumber( BALANCE ) } />
                </Stats>
                <Stats className="bg-base-100 shadow" items={ summary } />
                <p className="text-xs text-base-content/70">{ basic.note }</p>
            </ExampleCard>

            <ColorExample none={ none } t={ colors } title={ titles.sales } />

            <ExampleCard title={ way.title }>

                <ChoiceRow label="direction" onChange={ setDirection } options={ directions } value={ direction } />

                <Stats className="bg-base-100 shadow" direction={ direction } items={ items } />

                <Sample title={ way.responsive }>
                    <Stats className="w-full bg-base-100 shadow" direction={ RESPONSIVE } items={ items } />
                </Sample>

                <Sample title={ way.overflow }>
                    <div className="max-w-md rounded-box border border-dashed border-base-300 p-2">
                        <Stats className="bg-base-100 shadow" items={ items } />
                    </div>
                </Sample>

                <Sample title={ way.wrap }>
                    <div className="max-w-md rounded-box border border-dashed border-base-300 p-2">
                        <Stats className="bg-base-100 shadow" items={ items } wrap />
                    </div>
                </Sample>

            </ExampleCard>

            <ExampleCard text={ columns.text } title={ columns.title }>

                <Sample title={ columns.responsive }>
                    <Stats
                        className = "bg-base-100 shadow"
                        columns   = { COLUMNS }
                        items     = { [ ...items , { description : period , id : 'views' , title : titles.views , value : formatCompact( 2600000 ) } ] }
                    />
                </Sample>

                <Sample title={ columns.odd }>
                    <Stats className="bg-base-100 shadow" columns={ 2 } items={ items } />
                </Sample>

            </ExampleCard>

            <ExampleCard title={ extras.title }>
                <Stats centered className="w-full bg-base-100 shadow" items={ items } />
                <Stats className="w-fit border border-base-300 bg-base-100">
                    <Stat
                        actions = { <Button color="success" size="xs">{ extras.fund }</Button> }
                        title   = { extras.balance }
                        value   = { balance }
                    />
                    <Stat
                        actions = { <><Button size="xs">{ extras.withdraw }</Button><Button size="xs">{ extras.deposit }</Button></> }
                        title   = { extras.current }
                        value   = { balance }
                    />
                </Stats>
            </ExampleCard>

        </div>
    ) ;
} ;

StatDemo.displayName = 'StatDemo' ;

export default StatDemo ;
