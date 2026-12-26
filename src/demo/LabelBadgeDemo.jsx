'use client' ;

/**
 * LabelBadgeDemo — `LabelBadge`, a name and its value side by side.
 *
 * @module demo/LabelBadgeDemo
 */

import { FaGithub , FaNpm } from 'react-icons/fa' ;
import { MdStar }           from 'react-icons/md' ;
import { SiVercel }         from 'react-icons/si' ;

import LabelBadge from '@/components/LabelBadge' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;

import useNumberFormat from '@/hooks/useNumberFormat' ;

import { OUTLINE , SOFT , SOLID , sizes } from '@/themes/components/labelBadge' ;

const COLORS = [ 'neutral' , 'primary' , 'secondary' , 'accent' , 'info' , 'success' , 'warning' , 'error' ] ;

const VIOLET = '#7c3aed' ;

/** A pale colour, a mid one and a dark one. */
const FREE_COLORS = [ '#FACC15' , '#0D9488' , '#1E293B' ] ;

const STYLES = [ SOLID , SOFT , OUTLINE ] ;

const ROW = 'flex flex-wrap items-center gap-2' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.display.labelBadge'] - Dot notation path to the demo locale.
 */
const LabelBadgeDemo = ( { path = 'demo.display.labelBadge' } ) =>
{
    const t = useI18n( path ) ;

    const { basic , free , label , long } = t ;

    const { formatPercent } = useNumberFormat() ;

    return (
        <div className="flex flex-col gap-6">

            <h2 className="text-2xl font-bold">LabelBadge</h2>

            <div className="grid items-start gap-6 lg:grid-cols-2">

                <ExampleCard title={ basic.title }>
                    <div className={ ROW }>
                        <LabelBadge
                            as    = "a"
                            href  = "https://github.com/BcommeBois/oihana-next-ui"
                            label = { <><FaGithub aria-hidden /> GitHub</> }
                            value = "BcommeBois/oihana-next-ui"
                        />
                        <LabelBadge
                            as    = "a"
                            href  = "https://oihana-next-ui.vercel.app"
                            label = { <><SiVercel aria-hidden /> { basic.demo }</> }
                            value = "oihana-next-ui.vercel.app"
                        />
                    </div>
                    <div className={ ROW }>
                        <LabelBadge color="#cb3837" label={ <><FaNpm aria-hidden /> npm</> } value="v0.6.1" />
                        <LabelBadge color="success" label={ basic.downloads } value="9.6k" />
                        <LabelBadge color="warning" label={ basic.license }   value="MPL-2.0" />
                    </div>
                </ExampleCard>

                <ExampleCard title={ t.sizes }>
                    <div className={ ROW }>
                        { sizes.map( size => <LabelBadge key={ size } color="info" label={ t.size } size={ size } value={ size } /> ) }
                    </div>
                </ExampleCard>

                <ExampleCard title={ t.colors }>
                    <div className={ ROW }>
                        { COLORS.map( color => <LabelBadge key={ color } color={ color } label={ t.color } value={ color } /> ) }
                    </div>
                </ExampleCard>

                <ExampleCard text={ free.text } title={ free.title }>
                    <div className={ ROW }>
                        <LabelBadge color="#16a34a" label={ free.build }    value={ free.passing } />
                        <LabelBadge color={ VIOLET } label={ free.coverage } value={ formatPercent( 0.98 ) } />
                        <LabelBadge color="#0ea5e9" label={ <><MdStar aria-hidden /> { free.stars }</> } value="1.2k" />
                        <LabelBadge color="oklch(0.7 0.2 30)" label={ t.color } value="oklch(0.7 0.2 30)" />
                    </div>
                    { FREE_COLORS.map( color => (
                        <div className={ ROW } key={ color }>
                            { STYLES.map( style => <LabelBadge key={ style } color={ color } label={ style } style={ style } value={ color } /> ) }
                        </div>
                    ) ) }
                </ExampleCard>

                <ExampleCard title={ t.styles }>
                    { [ 'primary' , 'success' , VIOLET ].map( color => (
                        <div className={ ROW } key={ color }>
                            { STYLES.map( style => <LabelBadge key={ style } color={ color } label={ t.style } style={ style } value={ style } /> ) }
                        </div>
                    ) ) }
                </ExampleCard>

                <ExampleCard title={ label.title }>
                    <div className={ ROW }>
                        <LabelBadge color="success" label={ label.status } labelColor="primary"   value={ label.online } />
                        <LabelBadge color="accent"  label={ label.level }  labelColor="secondary" value="pro" />
                        <LabelBadge color="#dc2626" label="env"            labelColor="#111827"   value="prod" />
                    </div>
                    <div className={ ROW }>
                        <LabelBadge color="#16a34a" label={ label.light } labelColor="#e5e7eb" labelTextColor="#111827" value={ label.on } />
                        <LabelBadge color="neutral" label={ label.night } labelColor="#0f172a" labelTextColor="#e2e8f0" value={ label.off } />
                    </div>
                    <div className={ ROW }>
                        <LabelBadge color="primary" label={ label.branch } labelColor="secondary" style={ SOFT }    value="main" />
                        <LabelBadge color="info"    label={ label.branch } labelColor="accent"    style={ OUTLINE } value="dev" />
                        <LabelBadge color="#f59e0b" label="ci"             labelColor={ VIOLET }  style={ SOFT }    value={ label.queued } />
                    </div>
                </ExampleCard>

                <ExampleCard className="lg:col-span-2" text={ long.text } title={ long.title }>
                    <div className={ ROW }>
                        <LabelBadge color="primary" label={ long.path } maxValueWidth={ 180 } value="BcommeBois/oihana-next-ui/tree/main/src/components" />
                        <LabelBadge color="info" label={ label.branch } maxValueWidth={ 160 } style={ SOFT } value="feature/label-badge-accessibility-and-truncation" />
                    </div>
                    <div className={ ROW }>
                        <LabelBadge color="success" value={ long.value } />
                        <LabelBadge label={ long.label } labelColor="secondary" />
                        <LabelBadge color="accent" style={ OUTLINE } value={ long.value } />
                    </div>
                </ExampleCard>

            </div>

        </div>
    ) ;
} ;

LabelBadgeDemo.displayName = 'LabelBadgeDemo' ;

export default LabelBadgeDemo ;
