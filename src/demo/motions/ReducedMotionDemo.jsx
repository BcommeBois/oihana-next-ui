'use client' ;

import { useState } from 'react' ;

import Container from '@/display/Container' ;

import Badge  from '@/components/Badge' ;
import Button from '@/components/Button' ;

import MotionSetting from '@/components/settings/MotionSetting' ;

import useI18n from '@/contexts/locale/useI18n' ;

import SlideLeft   from '@/motions/SlideLeft' ;
import SlideUp     from '@/motions/SlideUp' ;
import StaggerList from '@/motions/StaggerList' ;

import usePrefersReducedMotion from '@/themes/hooks/usePrefersReducedMotion' ;

/**
 * Reduced motion : what `motion` does for a reader who asked for less of it, in
 * the application or on the device, and what `usePrefersReducedMotion` answers, live.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.motions.reducedMotion'] - Dot notation path to the demo locale.
 */
const ReducedMotionDemo = ( { path = 'demo.motions.reducedMotion' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const reduce = usePrefersReducedMotion() ;

    const [ round , setRound ] = useState( 0 ) ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-7xl">

            <h2 className="text-3xl font-bold">{ t.title }</h2>
            <p className="text-sm text-base-content/70">{ t.intro }</p>
            <p className="text-xs text-base-content/60">{ t.how }</p>

            <div className="max-w-md rounded-box bg-base-100">
                <MotionSetting />
            </div>

            <div className="flex flex-wrap items-center gap-3">
                <Badge color={ reduce ? 'warning' : undefined } style={ reduce ? 'soft' : 'ghost' }>{ reduce ? t.reduce : t.normal }</Badge>
                <Button onClick={ () => setRound( round + 1 ) } size="sm" style="outline">{ t.replay }</Button>
            </div>

            <div className="grid gap-6 md:grid-cols-3">

                <SlideUp delay={ 0.1 } key={ `up-${ round }` }>
                    <div className="card bg-base-100 p-4 text-center shadow">{ t.slide }</div>
                </SlideUp>

                <SlideLeft delay={ 0.1 } key={ `left-${ round }` }>
                    <div className="card bg-base-100 p-4 text-center shadow">{ t.left }</div>
                </SlideLeft>

                <div className="card bg-base-100 p-4 shadow">
                    <p className="mb-2 text-sm">{ t.stagger }</p>
                    <StaggerList className="flex flex-col gap-1" key={ `stagger-${ round }` }>
                        { ( t.items ?? [] ).map( item => (
                            <div className="rounded-box bg-base-200 px-3 py-1 text-sm" key={ item }>{ item }</div>
                        ) ) }
                    </StaggerList>
                </div>

            </div>

        </Container>
    ) ;
} ;

export default ReducedMotionDemo ;
