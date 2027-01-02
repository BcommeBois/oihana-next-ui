'use client' ;

/**
 * TextSizeDemo — `useDisplay`, and how a page follows the size of the texts.
 *
 * @module demo/display/TextSizeDemo
 */

import Button           from '@/components/Button' ;
import SegmentedControl from '@/components/SegmentedControl' ;
import FontSetting      from '@/components/settings/FontSetting' ;
import SpacingSetting   from '@/components/settings/SpacingSetting' ;

import useDisplay from '@/contexts/display/useDisplay' ;
import useI18n    from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;

import useNumberFormat from '@/hooks/useNumberFormat' ;

const SIZES =
[
    'text-sm' ,
    'text-base' ,
    'text-xl' ,
    'text-2xl' ,
    'text-3xl' ,
    'text-4xl' ,
    'text-5xl' ,
    'text-6xl' ,
] ;

/** In pixels : the box keeps its width, and only the texts grow. */
const BOX = { maxWidth : 440 } ;

/** Three cells, in a grid given by its classes. */
const Cells = ( { className , names } ) => (
    <div className={ className }>
        { names.map( name => <div className="rounded-box bg-base-100 p-3" key={ name }>{ name }</div> ) }
    </div>
) ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.display.textSize'] - Dot notation path to the demo locale.
 */
const TextSizeDemo = ( { path = 'demo.display.textSize' } ) =>
{
    const { breakpoint , choose , container , read , sample , seasons , titles , variant } = useI18n( path ) ;

    const { levels , reset , scale , setText , text } = useDisplay() ;
    const { formatNumber }                            = useNumberFormat() ;

    return (
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">

            <ExampleCard className="lg:col-span-2" text={ choose.text } title={ choose.title }>
                <div className="flex flex-wrap items-center gap-3">
                    <SegmentedControl
                        ariaLabel = { choose.label }
                        items     = { levels.map( level => ( { key : level , label : formatNumber( level / 100 , { style : 'percent' } ) } ) ) }
                        onChange  = { setText }
                        value     = { text }
                    />
                    <Button onClick={ reset } size="sm" style="ghost">{ choose.reset }</Button>
                    <code className="text-sm">scale = { scale }</code>
                </div>
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" text={ read.text } title={ read.title }>
                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
                    <div>
                        <SpacingSetting />
                        <FontSetting />
                    </div>
                    <div className="flex flex-col gap-3 rounded-box bg-base-100 p-4">
                        <p>{ read.sample }</p>
                        <p>{ read.alike }</p>
                        <p><code>const total = 10 + 1</code></p>
                    </div>
                </div>
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" text={ titles.text } title={ titles.title }>
                <ul className="flex flex-col gap-2 overflow-hidden">
                    { SIZES.map( size => (
                        <li className="flex flex-wrap items-baseline gap-x-4" key={ size }>
                            <code className="w-24 shrink-0 text-xs">{ size }</code>
                            <span className={ size }>{ sample }</span>
                        </li>
                    ) ) }
                </ul>
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" text={ variant.text } title={ variant.title }>
                <Cells className="grid grid-cols-3 gap-3 text-large:grid-cols-1" names={ seasons } />
            </ExampleCard>

            <ExampleCard text={ container.text } title={ container.title }>
                <div className="@container" style={ BOX }>
                    <Cells className="grid grid-cols-1 gap-3 @xs:grid-cols-3" names={ seasons } />
                </div>
            </ExampleCard>

            <ExampleCard text={ breakpoint.text } title={ breakpoint.title }>
                <div style={ BOX }>
                    <Cells className="grid grid-cols-1 gap-3 md:grid-cols-3" names={ seasons } />
                </div>
            </ExampleCard>

        </div>
    ) ;
} ;

TextSizeDemo.displayName = 'TextSizeDemo' ;

export default TextSizeDemo ;
