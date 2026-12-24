'use client' ;

/**
 * MaskDemo — `getMaskClasses`, the classes that cut an element to a shape.
 *
 * @module demo/masks/MaskDemo
 */

import format from 'vegas-js-core/src/strings/fastformat' ;

import Button from '@/components/Button' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import Sample      from '@/demo/Sample' ;

import getMaskClasses , { masks } from '@/themes/components/mask' ;

const PHOTO = 'https://picsum.photos/200?random=' ;

const COLORS =
[
    { color : 'primary'   , shape : 'star-2' } ,
    { color : 'secondary' , shape : 'star-2' } ,
    { color : 'accent'    , shape : 'star-2' } ,
    { color : 'error'     , shape : 'heart'  } ,
    { color : 'warning'   , shape : 'heart'  } ,
    { color : 'success'   , shape : 'heart'  } ,
    { color : 'info'      , shape : 'circle' } ,
    { color : 'neutral'   , shape : 'circle' } ,
] ;

const GALLERY = [ 'hexagon' , 'circle' , 'squircle' , 'diamond' , 'star' , 'heart' ] ;

const HALVES = [ 'half-1' , 'half-2' ] ;

const SIZES = [ 'size-12' , 'size-20' , 'size-32' , 'size-40' ] ;

/** The first photo number of each example, so that the photos differ. */
const FIRST = { gallery : 31 , shapes : 1 , sizes : 20 } ;

const PERSON = { name : 'Camille Martin' , photo : 30 } ;

const halfStar = half => getMaskClasses( { className : 'size-20' , color : 'warning' , half , shape : 'star-2' } ) ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.display.mask'] - Dot notation path to the demo locale.
 */
const MaskDemo = ( { path = 'demo.display.mask' } ) =>
{
    const { colors , half , shapes , sizes , uses } = useI18n( path ) ;

    return (
        <div className="grid items-start gap-6 lg:grid-cols-2">

            <ExampleCard className="lg:col-span-2" title={ shapes.title }>
                <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-5">
                    { masks.map( ( shape , index ) => (
                        <div className="flex flex-col items-center gap-2" key={ shape }>
                            <img alt={ format( shapes.alt , shape ) } className={ getMaskClasses( { className : 'size-32' , shape } ) } src={ `${ PHOTO }${ FIRST.shapes + index }` } />
                            <span className="font-mono text-sm">{ shape }</span>
                        </div>
                    ) ) }
                </div>
            </ExampleCard>

            <ExampleCard title={ colors.title }>
                <div className="flex flex-wrap gap-4">
                    { COLORS.map( ( { color , shape } ) => <div className={ getMaskClasses( { className : 'size-20' , color , shape } ) } key={ color } /> ) }
                </div>
            </ExampleCard>

            <ExampleCard text={ half.text } title={ half.title }>
                <div className="flex flex-wrap items-start gap-6">
                    { HALVES.map( name => (
                        <Sample className="items-center" key={ name } title={ `\`${ name }\`` }>
                            <div className={ halfStar( name ) } />
                        </Sample>
                    ) ) }
                    <Sample className="items-center" title={ half.both }>
                        <div className="flex">
                            { HALVES.map( name => <div className={ halfStar( name ) } key={ name } /> ) }
                        </div>
                    </Sample>
                </div>
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" text={ sizes.text } title={ sizes.title }>
                <div className="flex flex-wrap items-end gap-4">
                    { SIZES.map( ( size , index ) => (
                        <img alt={ sizes.alt } className={ getMaskClasses( { className : size , shape : 'squircle' } ) } key={ size } src={ `${ PHOTO }${ FIRST.sizes + index }` } />
                    ) ) }
                </div>
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" title={ uses.title }>
                <div className="grid items-start gap-8 md:grid-cols-2">

                    <Sample title={ uses.profile }>
                        <div className="flex flex-col items-center gap-3 rounded-box bg-base-100 p-6 text-center shadow-sm">
                            <img alt={ format( uses.portrait , PERSON.name ) } className={ getMaskClasses( { className : 'size-32' , shape : 'squircle' } ) } src={ `${ PHOTO }${ PERSON.photo }` } />
                            <span className="text-lg font-semibold">{ PERSON.name }</span>
                            <span className="text-sm">{ uses.job }</span>
                            <Button color="primary" size="sm">{ uses.follow }</Button>
                        </div>
                    </Sample>

                    <Sample title={ uses.gallery }>
                        <div className="grid grid-cols-3 justify-items-center gap-4">
                            { GALLERY.map( ( shape , index ) => (
                                <img alt="" className={ getMaskClasses( { className : 'size-24' , shape } ) } key={ shape } src={ `${ PHOTO }${ FIRST.gallery + index }` } />
                            ) ) }
                        </div>
                    </Sample>

                </div>
            </ExampleCard>

        </div>
    ) ;
} ;

MaskDemo.displayName = 'MaskDemo' ;

export default MaskDemo ;
