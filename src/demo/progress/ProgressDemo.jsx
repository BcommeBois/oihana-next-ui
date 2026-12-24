'use client' ;

/**
 * ProgressDemo — `Progress`, a bar that shows how far an action has come.
 *
 * @module demo/progress/ProgressDemo
 */

import { useEffect , useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Button   from '@/components/Button' ;
import Progress from '@/components/progress/Progress' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import Sample      from '@/demo/Sample' ;

import useNumberFormat from '@/hooks/useNumberFormat' ;

const COLORS = [ 'primary' , 'secondary' , 'accent' , 'neutral' , 'info' , 'success' , 'warning' , 'error' ] ;

const COMPLETE = 100 ;

/** What the sending adds at each tick, and the time between two ticks. */
const STEP  = 10 ;
const DELAY = 1000 ;

const VALUES = [ 0 , 10 , 40 , 70 , COMPLETE ] ;

/**
 * The parts of a profile, by the key of their name.
 * @type {Object<string, boolean>}
 */
const PROFILE = { infos : true , photo : true , bio : false , links : false } ;

const INSTALL =
[
    { color : 'success' , id : 'download'  , value : COMPLETE } ,
    { color : 'success' , id : 'extract'   , value : COMPLETE } ,
    { color : 'primary' , id : 'install'   , value : 75 } ,
    { color : 'neutral' , id : 'configure' , value : 0 } ,
] ;

const STORAGE =
[
    { color : 'info'    , id : 'documents' , value : 25 } ,
    { color : 'success' , id : 'photos'    , value : 45 } ,
    { color : 'warning' , id : 'videos'    , value : 85 } ,
    { color : 'neutral' , id : 'other'     , value : 15 } ,
] ;

const SPACE = 200 ;

const USED = STORAGE.reduce( ( total , { value } ) => total + value , 0 ) ;

const SKILLS =
[
    { color : 'primary'   , name : 'React'      , value : 90 } ,
    { color : 'secondary' , name : 'JavaScript' , value : 85 } ,
    { color : 'accent'    , name : 'Node.js'    , value : 75 } ,
    { color : 'info'      , name : 'Python'     , value : 60 } ,
] ;

const FRAME = 'flex flex-col gap-4 rounded-box bg-base-100 p-6 shadow-sm' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.display.progress'] - Dot notation path to the demo locale.
 */
const ProgressDemo = ( { path = 'demo.display.progress' } ) =>
{
    const t = useI18n( path ) ;

    const { units , uses , waiting , words } = t ;

    const { formatNumber , formatPercent } = useNumberFormat() ;

    const [ upload , setUpload ] = useState( 0 ) ;

    // The sending of a file, again and again.
    useEffect( () =>
    {
        const timer = setInterval( () => setUpload( value => ( value >= COMPLETE ? 0 : value + STEP ) ) , DELAY ) ;

        return () => clearInterval( timer ) ;
    }
    , [] ) ;

    const sending = upload < COMPLETE ;

    const showPercent = ( value , max = COMPLETE ) => formatPercent( value / max , { maximumFractionDigits : 0 } ) ;

    const showSize = value => format( units.gb , value ) ;

    return (
        <div className="grid items-start gap-6 lg:grid-cols-2">

            <ExampleCard title={ t.simple }>
                { VALUES.map( value => <Progress key={ value } value={ value } /> ) }
            </ExampleCard>

            <ExampleCard title={ t.colors }>
                { COLORS.map( color => <Progress color={ color } formatValue={ showPercent } key={ color } label={ color } showValue value={ 40 } /> ) }
            </ExampleCard>

            <ExampleCard title={ t.label }>
                <Progress label={ words.loading } value={ 50 } />
                <Progress color="primary" label={ words.working } value={ 75 } />
            </ExampleCard>

            <ExampleCard title={ t.value }>
                <Progress color="info"    formatValue={ showPercent } label={ words.download } showValue value={ 45 } />
                <Progress color="success" formatValue={ showPercent } label={ words.upload }   showValue value={ upload } />
            </ExampleCard>

            <ExampleCard title={ t.format }>
                <Progress color="warning" formatValue={ ( value , max ) => format( units.gbOf , value , max ) } label={ words.storage } showValue value={ 45 } />
                <Progress color="success" formatValue={ ( value , max ) => format( units.of , value , max ) } label={ words.tasks } max={ 10 } showValue value={ 7 } />
                <Progress color="accent"  formatValue={ ( value , max ) => format( units.points , formatNumber( value ) , formatNumber( max ) ) } label={ words.level } max={ 1000 } showValue value={ 850 } />
            </ExampleCard>

            <ExampleCard title={ t.helper }>
                <Progress color="primary" formatValue={ showPercent } helper={ words.installing } label={ words.install } showValue value={ 65 } />
                <Progress color="info"    formatValue={ showPercent } helper={ words.time }       label={ words.backup }  showValue value={ 30 } />
            </ExampleCard>

            <ExampleCard title={ t.error }>
                <Progress error={ words.lost } formatValue={ showPercent } label={ words.upload } showValue value={ 45 } />
            </ExampleCard>

            <ExampleCard text={ waiting.text } title={ waiting.title }>
                <Progress color="primary" label={ words.working } />
                <Progress color="success" label={ words.upload } />
                <Progress color="info"    label={ words.analysis } />
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" title={ uses.title }>
                <div className="grid items-start gap-8 md:grid-cols-2">

                    <Sample title={ uses.file.title }>
                        <div className={ FRAME }>
                            <Progress
                                color       = { sending ? 'primary' : 'success' }
                                formatValue = { showPercent }
                                helper      = { sending ? uses.file.sending : uses.file.sent }
                                label       = "document.pdf"
                                showValue
                                value       = { upload }
                            />
                            <div className="flex justify-between text-sm">
                                <span>{ uses.file.size }</span>
                                <span>{ sending ? uses.file.left : uses.file.done }</span>
                            </div>
                            <Button color={ sending ? 'error' : 'success' }>{ sending ? uses.file.cancel : uses.file.open }</Button>
                        </div>
                    </Sample>

                    <Sample title={ uses.profile.title }>
                        <div className={ FRAME }>
                            <Progress color="warning" formatValue={ showPercent } helper={ uses.profile.helper } label={ uses.profile.label } showValue value={ 50 } />
                            <ul className="flex flex-col gap-2">
                                { Object.entries( PROFILE ).map( ( [ name , done ] ) => (
                                    <li className="flex items-center gap-2 text-sm" key={ name }>
                                        <span>{ done ? '✅' : '⬜' }</span>
                                        { uses.profile[ name ] }
                                    </li>
                                ) ) }
                            </ul>
                        </div>
                    </Sample>

                    <Sample title={ uses.install.title }>
                        <div className={ FRAME }>
                            { INSTALL.map( ( { color , id , value } ) => (
                                <Progress color={ color } formatValue={ showPercent } key={ id } label={ uses.install[ id ] } showValue value={ value } />
                            ) ) }
                        </div>
                    </Sample>

                    <Sample title={ uses.storage.title }>
                        <div className={ FRAME }>
                            { STORAGE.map( ( { color , id , value } ) => (
                                <Progress color={ color } formatValue={ showSize } key={ id } label={ uses.storage[ id ] } showValue value={ value } />
                            ) ) }
                            <div className="flex justify-between border-t border-base-300 pt-4 font-semibold">
                                <span>{ uses.storage.total }</span>
                                <span>{ format( units.gbOf , USED , SPACE ) }</span>
                            </div>
                            <Button color="primary" size="sm">{ uses.storage.more }</Button>
                        </div>
                    </Sample>

                    <Sample title={ uses.skills }>
                        <div className={ FRAME }>
                            { SKILLS.map( ( { color , name , value } ) => (
                                <Progress color={ color } formatValue={ showPercent } key={ name } label={ name } showValue value={ value } />
                            ) ) }
                        </div>
                    </Sample>

                </div>
            </ExampleCard>

        </div>
    ) ;
} ;

ProgressDemo.displayName = 'ProgressDemo' ;

export default ProgressDemo ;
