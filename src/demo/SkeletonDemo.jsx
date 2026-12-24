'use client' ;

/**
 * SkeletonDemo — `Skeleton`, shapes in place of a content on its way.
 *
 * @module demo/SkeletonDemo
 */

import Skeleton from '@/components/Skeleton' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.display.skeleton'] - Dot notation path to the demo locale.
 */
const SkeletonDemo = ( { path = 'demo.display.skeleton' } ) =>
{
    const t = useI18n( path ) ;

    return (
        <div className="grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3">

            <ExampleCard title={ t.basic }>
                <Skeleton className="h-32 w-32" />
            </ExampleCard>

            <ExampleCard title={ t.person }>
                <div className="flex w-52 flex-col gap-4">
                    <div className="flex items-center gap-4">
                        <Skeleton className="h-16 w-16 shrink-0 rounded-full" />
                        <div className="flex flex-col gap-4">
                            <Skeleton className="h-4 w-20" />
                            <Skeleton className="h-4 w-28" />
                        </div>
                    </div>
                    <Skeleton className="h-32 w-full" />
                </div>
            </ExampleCard>

            <ExampleCard title={ t.card }>
                <div className="flex w-52 flex-col gap-4">
                    <Skeleton className="h-32 w-full" />
                    <Skeleton className="h-4 w-28" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                </div>
            </ExampleCard>

            <ExampleCard title={ t.text.title }>
                <Skeleton as="span" text>{ t.text.text }</Skeleton>
            </ExampleCard>

            <ExampleCard title={ t.as }>
                <ul className="flex w-52 flex-col gap-2">
                    <Skeleton as="li" className="h-4 w-full" />
                    <Skeleton as="li" className="h-4 w-3/4" />
                    <Skeleton as="li" className="h-4 w-1/2" />
                </ul>
            </ExampleCard>

        </div>
    ) ;
} ;

SkeletonDemo.displayName = 'SkeletonDemo' ;

export default SkeletonDemo ;
