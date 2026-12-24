'use client' ;

/**
 * SpinnerDemo — the animated drawings of `components/spinners`, in the colour
 * of your choice.
 *
 * @module demo/spinners/SpinnerDemo
 */

import { useState } from 'react' ;

import Button from '@/components/Button' ;

import Battery         from '@/components/spinners/Battery' ;
import Bear            from '@/components/spinners/Bear' ;
import Bike            from '@/components/spinners/Bike' ;
import Book            from '@/components/spinners/Book' ;
import Bounce          from '@/components/spinners/Bounce' ;
import BouncingBlocks  from '@/components/spinners/BouncingBlocks' ;
import Chase           from '@/components/spinners/Chase' ;
import Circle          from '@/components/spinners/Circle' ;
import CircleFade      from '@/components/spinners/CircleFade' ;
import Clock           from '@/components/spinners/Clock' ;
import Coffee          from '@/components/spinners/Coffee' ;
import Corners         from '@/components/spinners/Corners' ;
import Down            from '@/components/spinners/Down' ;
import Fold            from '@/components/spinners/Fold' ;
import Flow            from '@/components/spinners/Flow' ;
import FourSquares     from '@/components/spinners/FourSquares' ;
import Grid            from '@/components/spinners/Grid' ;
import IceCream        from '@/components/spinners/IceCream' ;
import Image           from '@/components/spinners/Image' ;
import Kit             from '@/components/spinners/Kit' ;
import MagnifyingGlass from '@/components/spinners/MagnifyingGlass' ;
import MatrixRain      from '@/components/spinners/MatrixRain' ;
import MouseWheel      from '@/components/spinners/MouseWheel' ;
import Notes           from '@/components/spinners/Notes' ;
import Pacman          from '@/components/spinners/Pacman' ;
import Padlock         from '@/components/spinners/Padlock' ;
import Plane           from '@/components/spinners/Plane' ;
import Pulse           from '@/components/spinners/Pulse' ;
import Quote           from '@/components/spinners/Quote' ;
import Speak           from '@/components/spinners/Speak' ;
import Spin            from '@/components/spinners/Spin' ;
import Spot            from '@/components/spinners/Spot' ;
import Swing           from '@/components/spinners/Swing' ;
import Up              from '@/components/spinners/Up' ;
import Wave            from '@/components/spinners/Wave' ;
import Wifi            from '@/components/spinners/Wifi' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import Sample      from '@/demo/Sample' ;

/**
 * The drawings, by key. `invertColors` marks those that take the colour as a
 * background.
 * @type {Object<string, { name : string , Component : React.ElementType , invertColors? : boolean }>}
 */
const SPINNERS =
{
    battery        : { name : 'Battery'         , Component : Battery         } ,
    bear           : { name : 'Bear'            , Component : Bear            } ,
    bike           : { name : 'Bike'            , Component : Bike            } ,
    book           : { name : 'Book'            , Component : Book            } ,
    bounce         : { name : 'Bounce'          , Component : Bounce          } ,
    bouncingBlocks : { name : 'BouncingBlocks'  , Component : BouncingBlocks  } ,
    chase          : { name : 'Chase'           , Component : Chase           } ,
    circle         : { name : 'Circle'          , Component : Circle          } ,
    circleFade     : { name : 'CircleFade'      , Component : CircleFade      } ,
    clock          : { name : 'Clock'           , Component : Clock           } ,
    coffee         : { name : 'Coffee'          , Component : Coffee          } ,
    corners        : { name : 'Corners'         , Component : Corners         } ,
    down           : { name : 'Down'            , Component : Down            } ,
    flow           : { name : 'Flow'            , Component : Flow            } ,
    fold           : { name : 'Fold'            , Component : Fold            } ,
    fourSquares    : { name : 'FourSquares'     , Component : FourSquares     } ,
    grid           : { name : 'Grid'            , Component : Grid            } ,
    iceCream       : { name : 'IceCream'        , Component : IceCream        } ,
    image          : { name : 'Image'           , Component : Image           , invertColors : true } ,
    kit            : { name : 'Kit'             , Component : Kit             } ,
    magnifying     : { name : 'MagnifyingGlass' , Component : MagnifyingGlass } ,
    matrixRain     : { name : 'MatrixRain'      , Component : MatrixRain      } ,
    mouseWheel     : { name : 'MouseWheel'      , Component : MouseWheel      } ,
    notes          : { name : 'Notes'           , Component : Notes           , invertColors : true } ,
    pacman         : { name : 'Pacman'          , Component : Pacman          } ,
    padlock        : { name : 'Padlock'         , Component : Padlock         } ,
    plane          : { name : 'Plane'           , Component : Plane           } ,
    pulse          : { name : 'Pulse'           , Component : Pulse           } ,
    quote          : { name : 'Quote'           , Component : Quote           } ,
    speak          : { name : 'Speak'           , Component : Speak           , invertColors : true } ,
    spin           : { name : 'Spin'            , Component : Spin            , invertColors : true } ,
    spot           : { name : 'Spot'            , Component : Spot            } ,
    swing          : { name : 'Swing'           , Component : Swing           } ,
    up             : { name : 'Up'              , Component : Up              } ,
    wave           : { name : 'Wave'            , Component : Wave            } ,
    wifi           : { name : 'Wifi'            , Component : Wifi            } ,
} ;

const COLORS = [ 'base-100' , 'primary' , 'secondary' , 'accent' , 'info' , 'success' , 'warning' , 'error' ] ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.display.spinners'] - Dot notation path to the demo locale.
 */
const SpinnerDemo = ( { path = 'demo.display.spinners' } ) =>
{
    const t = useI18n( path ) ;

    const [ color    , setColor    ] = useState( COLORS[ 0 ] ) ;
    const [ selected , setSelected ] = useState( 'battery' ) ;

    const { Component , invertColors , name : selectedName } = SPINNERS[ selected ] ;

    return (
        <ExampleCard title={ t.title }>

            <Sample title={ t.type }>
                <div className="flex flex-wrap gap-2">
                    { Object.entries( SPINNERS ).map( ( [ key , { name } ] ) => (
                        <Button active={ selected === key } activeColor="primary" key={ key } onClick={ () => setSelected( key ) } size="sm">
                            { name }
                        </Button>
                    ) ) }
                </div>
            </Sample>

            <Sample title={ t.color }>
                <div className="flex flex-wrap gap-2">
                    { COLORS.map( name => (
                        <Button
                            active      = { color === name }
                            activeColor = "secondary"
                            key         = { name }
                            onClick     = { () => setColor( name ) }
                            size        = "sm"
                            style       = { color === name ? undefined : 'ghost' }
                        >
                            { name }
                        </Button>
                    ) ) }
                </div>
            </Sample>

            <Sample title={ t.preview }>
                <div className="flex min-h-64 items-center justify-center rounded-box bg-base-300 p-8">
                    { invertColors
                        ? <Component backgroundColor={ color } color="base-content" />
                        : <Component color={ color } />
                    }
                </div>
                <p className="font-mono text-sm">
                    { invertColors ? `<${ selectedName } backgroundColor="${ color }" color="base-content" />` : `<${ selectedName } color="${ color }" />` }
                </p>
            </Sample>

        </ExampleCard>
    ) ;
} ;

SpinnerDemo.displayName = 'SpinnerDemo' ;

export default SpinnerDemo ;
