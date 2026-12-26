'use client' ;

/**
 * IconTileDemo — an icon that comes from the data : `IconTile`, and
 * `IconDrawing` alone.
 *
 * @module demo/icons/IconTileDemo
 */

import { useEffect , useState } from 'react' ;

import Toggle from '@/components/checkboxes/Toggle' ;

import IconDrawing from '@/components/icons/IconDrawing' ;
import IconTile    from '@/components/icons/IconTile' ;

import FileInput  from '@/components/inputs/FileInput' ;
import InputColor from '@/components/inputs/InputColor' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ChoiceRow   from '@/demo/ChoiceRow' ;
import ExampleCard from '@/demo/ExampleCard' ;
import PropsTable  from '@/demo/PropsTable' ;
import Sample      from '@/demo/Sample' ;

import iconInkOn  from '@/helpers/colors/iconInkOn' ;
import readableOn from '@/helpers/colors/readableOn' ;

import { shapes , sizes } from '@/themes/components/iconTile' ;

import { ICONS , MISSING , OPAQUE , WIDE } from './icons' ;

const TEAL = '#0D9488' ;

/** From the darkest to the palest, the mid tones being where the two rules differ. */
const COLORS = [ '#1E293B' , '#7C3AED' , '#2563EB' , '#0D9488' , '#3B82F6' , '#EF4444' , '#16A34A' , '#00D200' , '#F97316' , '#FACC15' , '#FBCFE8' , '#F8FAFC' ] ;

/** The rows of the list : some have no icon, one has no colour, one has neither. */
const ROWS =
[
    { id : 'home'    , color : '#2563EB' , icon : ICONS.house } ,
    { id : 'reading' , color : '#FACC15' , icon : ICONS.book } ,
    { id : 'garden'  , color : '#16A34A' } ,
    { id : 'sport'   , icon : ICONS.bike } ,
    { id : 'other'   } ,
] ;

const LIMITS =
[
    { id : 'missing' , src : MISSING } ,
    { id : 'opaque'  , src : OPAQUE } ,
    { id : 'wide'    , src : WIDE } ,
] ;

const ACCEPT = 'image/svg+xml,image/png,image/webp' ;

const PROPS =
[
    { name : 'src'   , type : 'string' } ,
    { name : 'color' , type : 'string' } ,
    { name : 'shape' , type : shapes.join( ' | ' ) } ,
    { name : 'size'  , type : sizes.join( ' | ' ) } ,
    { name : 'plain' , type : 'boolean' } ,
    { name : 'ink'   , type : 'string' } ,
] ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.display.iconTile'] - Dot notation path to the demo locale.
 */
const IconTileDemo = ( { path = 'demo.display.iconTile' } ) =>
{
    const { drawing , ink , limits , list , props , shapes : shapesText , sizes : sizesText , trial } = useI18n( path ) ;

    const [ color   , setColor   ] = useState( TEAL ) ;
    const [ address , setAddress ] = useState( null ) ;
    const [ plain   , setPlain   ] = useState( false ) ;
    const [ shape   , setShape   ] = useState( shapes[ 0 ] ) ;
    const [ size    , setSize    ] = useState( 'xl' ) ;

    useEffect( () => () =>
    {
        if ( address )
        {
            URL.revokeObjectURL( address ) ;
        }
    }
    , [ address ] ) ;

    const onFiles = ( [ file ] ) => setAddress( file ? URL.createObjectURL( file ) : null ) ;

    return (
        <div className="grid items-start gap-6 lg:grid-cols-2">

            <ExampleCard text={ shapesText.text } title={ shapesText.title }>
                <div className="grid grid-cols-3 gap-6 sm:grid-cols-4">
                    { shapes.map( name => (
                        <div className="flex flex-col items-center gap-2" key={ name }>
                            <IconTile color={ TEAL } shape={ name } size="xl" src={ ICONS.house } />
                            <span className="font-mono text-xs">{ name }</span>
                        </div>
                    ) ) }
                </div>
            </ExampleCard>

            <ExampleCard text={ sizesText.text } title={ sizesText.title }>
                <div className="flex flex-col gap-4">
                    { [ false , true ].map( alone => (
                        <Sample key={ String( alone ) } title={ alone ? sizesText.plain : sizesText.shaped }>
                            <div className="flex flex-wrap items-end gap-6">
                                { sizes.map( name => (
                                    <div className="flex flex-col items-center gap-2" key={ name }>
                                        <IconTile color={ TEAL } plain={ alone } size={ name } src={ ICONS.coffee } />
                                        <span className="font-mono text-xs">{ name }</span>
                                    </div>
                                ) ) }
                            </div>
                        </Sample>
                    ) ) }
                </div>
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" text={ ink.text } title={ ink.title }>
                <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-6">
                    { COLORS.map( value => (
                        <div className="flex flex-col items-center gap-2" key={ value }>
                            <div className="flex gap-2">
                                <IconTile color={ value } size="lg" src={ ICONS.calendar } />
                                <IconTile color={ value } ink={ readableOn( value ) } size="lg" src={ ICONS.calendar } />
                            </div>
                            <span className="font-mono text-xs">{ value }</span>
                            <span className="text-xs text-base-content/70">{ iconInkOn( value ) === readableOn( value ) ? ink.same : ink.different }</span>
                        </div>
                    ) ) }
                </div>
            </ExampleCard>

            <ExampleCard text={ list.text } title={ list.title }>
                <div className="grid gap-6 sm:grid-cols-2">
                    { [ false , true ].map( alone => (
                        <Sample key={ String( alone ) } title={ alone ? list.plain : list.shaped }>
                            <ul className="flex flex-col rounded-box bg-base-100 p-2">
                                { ROWS.map( ( { color : value , icon , id } ) => (
                                    <li className="flex items-center gap-2 px-1 py-1.5 text-sm" key={ id }>
                                        <IconTile color={ value } plain={ alone } src={ icon } />
                                        { list.rows[ id ] }
                                    </li>
                                ) ) }
                            </ul>
                        </Sample>
                    ) ) }
                </div>
            </ExampleCard>

            <ExampleCard text={ drawing.text } title={ drawing.title }>
                <div className="flex flex-wrap items-center gap-6">
                    <IconDrawing className="size-6" src={ ICONS.bike } />
                    <IconDrawing className="size-10 text-primary" src={ ICONS.bike } />
                    <IconDrawing className="size-14 text-error" src={ ICONS.bike } />
                    <IconDrawing className="size-20" src={ ICONS.bike } style={ { color : TEAL } } />
                </div>
            </ExampleCard>

            <ExampleCard text={ limits.text } title={ limits.title }>
                <div className="grid gap-4 sm:grid-cols-3">
                    { LIMITS.map( ( { id , src } ) => (
                        <Sample key={ id } title={ limits[ id ] }>
                            <div className="flex items-center gap-4">
                                <IconTile color={ TEAL } size="xl" src={ src } />
                                <IconTile plain size="xl" src={ src } />
                            </div>
                        </Sample>
                    ) ) }
                </div>
            </ExampleCard>

            <ExampleCard text={ trial.text } title={ trial.title }>
                <div className="flex flex-col gap-4">
                    <div className="flex justify-center rounded-box bg-base-100 p-6">
                        <IconTile color={ color } plain={ plain } shape={ shape } size={ size } src={ address ?? ICONS.store } />
                    </div>
                    <FileInput accept={ ACCEPT } label={ trial.file } onChange={ onFiles } />
                    <InputColor clearable label={ trial.color } onChange={ setColor } value={ color } />
                    <ChoiceRow label="shape" onChange={ setShape } options={ shapes } value={ shape } />
                    <ChoiceRow label="size" onChange={ setSize } options={ sizes } value={ size } />
                    <Toggle checked={ plain } color="primary" inline label={ trial.plain } onChange={ event => setPlain( event.target.checked ) } />
                </div>
            </ExampleCard>

            <div className="lg:col-span-2">
                <PropsTable rows={ PROPS.map( row => ( { ...row , text : props[ row.name ] } ) ) } />
            </div>

        </div>
    ) ;
} ;

IconTileDemo.displayName = 'IconTileDemo' ;

export default IconTileDemo ;
