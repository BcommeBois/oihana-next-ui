'use client' ;

import { useState } from 'react' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Container from '@/display/Container' ;
import Divider   from '@/components/Divider' ;

import InputColor     from '@/components/inputs/InputColor' ;
import ColorPicker    from '@/components/colors/ColorPicker' ;
import ColorIndicator from '@/components/colors/ColorIndicator' ;

import withAlpha from '@/helpers/colors/withAlpha' ;

import RichText from '@/demo/RichText' ;

import InputColorInModalDemo from './InputColorInModalDemo' ;

const INDICATOR_SIZES = [ '2xs' , 'xs' , 'sm' , 'md' , 'lg' , 'xl' ] ;

// A colour with its opacity : hexadecimal, by name, and as a CSS function.
const WASHES = [ [ '#FF5733' , 0.15 ] , [ '#FF5733' , 0.4 ] , [ 'rebeccapurple' , 0.15 ] , [ 'rgb(34 197 94)' , 0.25 ] ] ;

/**
 * Showcase for the color picker family : InputColor, ColorPicker, ColorIndicator.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.colors.picker'] - Dot notation path to the demo locale.
 */
const ColorDemo = ( { path = 'demo.colors.picker' } ) =>
{
    const t = useI18n( path ) ;

    const [ color      , setColor      ] = useState( '#FF5733' ) ;
    const [ colorAlpha , setColorAlpha ] = useState( '#3B82F6CC' ) ;
    const [ clearMe    , setClearMe    ] = useState( '#EF4444' ) ;
    const [ deferred   , setDeferred   ] = useState( '#0EA5E9' ) ;
    const [ panel      , setPanel      ] = useState( '#22C55E' ) ;
    const [ horiz      , setHoriz      ] = useState( '#8B5CF6' ) ;

    return (
        <Container className="flex flex-col gap-8 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-5xl">

            <div className="flex flex-col gap-4 max-w-md">
                <InputColor
                    label       = { t.field.label }
                    value       = { color }
                    onChange    = { setColor }
                    placeholder = "FFFFFF"
                    helper      = { <RichText>{ t.field.helper }</RichText> }
                />
                <p className="text-sm opacity-70">
                    { t.selected } <span className="font-mono">{ color || '—' }</span>
                </p>
            </div>

            <div className="flex flex-col gap-4 max-w-md">
                <InputColor
                    clearable
                    label       = { t.clearable.label }
                    value       = { clearMe }
                    onChange    = { setClearMe }
                    placeholder = "FFFFFF"
                    helper      = { <RichText>{ t.clearable.helper }</RichText> }
                />
                <p className="text-sm opacity-70">
                    { t.selected } <span className="font-mono">{ clearMe || '—' }</span>
                </p>
            </div>

            <div className="flex flex-col gap-4 max-w-md">
                <InputColor
                    footer
                    label       = { t.footer.label }
                    value       = { deferred }
                    onChange    = { setDeferred }
                    placeholder = "FFFFFF"
                    helper      = { <RichText>{ t.footer.helper }</RichText> }
                />
                <p className="text-sm opacity-70">
                    { t.selected } <span className="font-mono">{ deferred || '—' }</span>
                </p>
            </div>

            <div className="flex flex-col gap-4 max-w-md">
                <InputColor
                    alpha
                    label       = { t.alpha.label }
                    value       = { colorAlpha }
                    onChange    = { setColorAlpha }
                    placeholder = "FFFFFFFF"
                    helper      = { <RichText>{ t.alpha.helper }</RichText> }
                />
                <p className="text-sm opacity-70">
                    { t.selected } <span className="font-mono">{ colorAlpha || '—' }</span>
                </p>
            </div>

            <div className="flex flex-col gap-3 max-w-md">
                <span className="font-semibold">{ t.sizes.title }</span>
                <InputColor size="sm" defaultValue="#F59E0B" label={ t.sizes.small } />
                <InputColor size="md" defaultValue="#10B981" label={ t.sizes.medium } />
                <InputColor size="lg" defaultValue="#6366F1" label={ t.sizes.large } />
            </div>

            <div className="max-w-md">
                <InputColor label={ t.disabled } defaultValue="#CCCCCC" disabled />
            </div>

            <div className="flex flex-col gap-3 max-w-md">
                <span className="font-semibold"><RichText>{ t.orientation.title }</RichText></span>
                <p className="text-sm opacity-70"><RichText>{ t.orientation.text }</RichText></p>
                <InputColor label={ t.orientation.label } defaultValue="#06B6D4" orientation="vertical" />
            </div>

            <Divider />

            <InputColorInModalDemo />

            <Divider />

            <div className="flex flex-col gap-4">
                <span className="font-semibold"><RichText>{ t.panel.title }</RichText></span>
                <p className="text-sm opacity-70"><RichText>{ t.panel.text }</RichText></p>
                <div className="flex flex-wrap items-start gap-8">
                    <div className="rounded-box border border-base-300 bg-base-100 p-4 shadow-sm">
                        <ColorPicker
                            alpha
                            value    = { panel }
                            onChange = { setPanel }
                        />
                    </div>
                    <div className="flex items-center gap-3">
                        <ColorIndicator color={ panel } size="xl" />
                        <span className="font-mono">{ panel }</span>
                    </div>
                </div>
            </div>

            <Divider />

            <div className="flex flex-col gap-4">
                <span className="font-semibold"><RichText>{ t.horizontal.title }</RichText></span>
                <p className="text-sm opacity-70"><RichText>{ t.horizontal.text }</RichText></p>

                <div className="flex flex-wrap items-start gap-8">
                    <div className="flex flex-col gap-2">
                        <span className="text-xs font-medium opacity-60">{ t.horizontal.viewport }</span>
                        <div className="rounded-box border border-base-300 bg-base-100 p-4 shadow-sm">
                            <ColorPicker
                                alpha
                                orientation = "horizontal"
                                collapse    = "viewport"
                                value       = { horiz }
                                onChange    = { setHoriz }
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <span className="text-xs font-medium opacity-60">{ t.horizontal.container }</span>
                        <div className="w-[22rem] resize-x overflow-auto rounded-box border border-base-300 bg-base-100 p-4 shadow-sm">
                            <ColorPicker
                                orientation = "horizontal"
                                collapse    = "container"
                                value       = { horiz }
                                onChange    = { setHoriz }
                            />
                        </div>
                    </div>
                </div>
            </div>

            <Divider />

            <div className="flex flex-col gap-4">
                <span className="font-semibold"><RichText>{ t.indicator.title }</RichText></span>
                <p className="text-sm opacity-70"><RichText>{ t.indicator.text }</RichText></p>
                <div className="flex items-end gap-3">
                    { INDICATOR_SIZES.map( size => <ColorIndicator color="#FF5733" key={ size } size={ size } /> ) }
                    <ColorIndicator size="xl" />
                </div>
            </div>

            <Divider />

            <div className="flex flex-col gap-4">
                <span className="font-semibold"><RichText>{ t.round.title }</RichText></span>
                <p className="text-sm opacity-70"><RichText>{ t.round.text }</RichText></p>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">

                    <div className="flex flex-col gap-2 rounded-box bg-base-100 p-4">
                        <code className="text-xs opacity-70">shape="circle"</code>
                        <div className="flex items-center gap-3">
                            <ColorIndicator color="#22C55E" shape="circle" size="xs" />
                            <ColorIndicator shape="circle" size="xs" />
                        </div>
                        <span className="text-xs opacity-70">{ t.round.circle }</span>
                    </div>

                    <div className="flex flex-col gap-2 rounded-box bg-base-100 p-4">
                        <code className="text-xs opacity-70">bordered={ '{ false }' }</code>
                        <div className="flex items-center gap-3">
                            <ColorIndicator bordered={ false } color="#22C55E" shape="circle" size="xs" />
                            <ColorIndicator bordered={ false } shape="circle" size="xs" />
                        </div>
                        <span className="text-xs opacity-70">{ t.round.plain }</span>
                    </div>

                    <div className="flex flex-col gap-2 rounded-box bg-base-100 p-4">
                        <code className="text-xs opacity-70">empty="ring"</code>
                        <div className="flex items-center gap-3">
                            <ColorIndicator bordered={ false } color="#22C55E" empty="ring" shape="circle" size="xs" />
                            <ColorIndicator bordered={ false } empty="ring" shape="circle" size="xs" />
                        </div>
                        <span className="text-xs opacity-70">{ t.round.ring }</span>
                    </div>

                    <div className="flex flex-col gap-2 rounded-box bg-base-100 p-4">
                        <code className="text-xs opacity-70">empty="dashed"</code>
                        <div className="flex items-center gap-3">
                            <ColorIndicator color="#22C55E" empty="dashed" shape="circle" size="xs" />
                            <ColorIndicator empty="dashed" shape="circle" size="xs" />
                        </div>
                        <span className="text-xs opacity-70">{ t.round.dashed }</span>
                    </div>

                </div>

                <div className="flex flex-wrap items-center gap-2 text-sm">
                    <ColorIndicator bordered={ false } color="#F59E0B" empty="ring" shape="circle" size="2xs" />
                    <span>{ t.round.with }</span>
                    <span aria-hidden="true" className="opacity-40">·</span>
                    <ColorIndicator bordered={ false } empty="ring" shape="circle" size="2xs" />
                    <span>{ t.round.without }</span>
                </div>
            </div>

            <Divider />

            <div className="flex flex-col gap-4">
                <span className="font-semibold"><RichText>{ t.wash.title }</RichText></span>
                <p className="text-sm opacity-70"><RichText>{ t.wash.text }</RichText></p>

                <div className="flex flex-wrap gap-3">
                    { WASHES.map( ( [ value , alpha ] ) => (
                        <div
                            className = "flex min-w-40 flex-col gap-1 rounded-box p-4"
                            key       = { `${ value }-${ alpha }` }
                            style     = { { backgroundColor : withAlpha( value , alpha ) } }
                        >
                            <span className="text-2xl font-semibold" style={ { color : value } }>Aa</span>
                            <code className="text-xs opacity-70">{ `withAlpha( '${ value }' , ${ alpha } )` }</code>
                        </div>
                    ) ) }
                </div>
            </div>

        </Container>
    ) ;
} ;

export default ColorDemo ;
