'use client' ;

/**
 * TooltipDemo — `Tooltip` : its side, alignment and colours, and `float`, which
 * takes it out of an area that scrolls.
 *
 * @module demo/tooltips/TooltipDemo
 */

import format from 'vegas-js-core/src/strings/fastformat' ;

import Badge   from '@/components/Badge' ;
import Button  from '@/components/Button' ;
import Modal   from '@/components/modals/Modal' ;
import Tooltip from '@/components/Tooltip' ;

import useModal from '@/components/modals/hooks/useModal' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import RichText    from '@/demo/RichText' ;
import Sample      from '@/demo/Sample' ;

import { BOTTOM , END , LEFT , RIGHT , TOP , alignments } from '@/themes/components/tooltip' ;

const COLORS = [ 'primary' , 'secondary' , 'accent' , 'info' , 'success' , 'warning' , 'error' ] ;

const SIDES = [ TOP , BOTTOM , LEFT , RIGHT ] ;

const HIDE_SNIPPET = 'show={ !disabled }' ;

/**
 * Every alignment of some sides.
 *
 * @param {...string} positions
 * @returns {Array<{ align : string , position : string }>}
 */
const getPlaces = ( ...positions ) => positions.flatMap( position => alignments.map( align => ( { align , position } ) ) ) ;

/**
 * Buttons with a floating bubble, one for each place.
 *
 * @param {Object}   props
 * @param {string}   props.className - The classes of the buttons.
 * @param {string}   props.color
 * @param {Object[]} props.places
 */
const FloatingPlaces = ( { className , color , places } ) =>
(
    <div className="grid gap-6 py-4 sm:grid-cols-3">
        { places.map( ( { align , position } ) => (
            <Tooltip
                align     = { align }
                as        = "button"
                className = { className }
                color     = { color }
                float
                key       = { `${ position }-${ align }` }
                position  = { position }
                tip       = { `${ position } · ${ align }` }
                type      = "button"
            >
                { position } · { align }
            </Tooltip>
        ) ) }
    </div>
) ;

FloatingPlaces.displayName = 'FloatingPlaces' ;

/**
 * A bubble as wide as its cell, then one tight around its badge.
 *
 * @param {Object} props
 * @param {Object} props.t - The texts of the example.
 */
const AnchorExample = ( { t } ) =>
(
    <ExampleCard text={ t.text } title={ t.title }>
        <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
            <table className="table">
                <thead>
                    <tr>
                        <th>{ t.element }</th>
                        <th className="text-end">{ t.rank }</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>{ t.wide }</td>
                        <td className="h-20 text-end align-bottom">
                            <Tooltip align={ END } className="block w-full" color="warning" float open position={ BOTTOM } tip={ t.onCell }>
                                <Badge color="warning">3</Badge>
                            </Tooltip>
                        </td>
                    </tr>
                    <tr>
                        <td>{ t.tight }</td>
                        <td className="h-20 text-end align-bottom">
                            <Tooltip align={ END } as="span" color="success" float open position={ BOTTOM } tip={ t.onBadge }>
                                <Badge color="success">4</Badge>
                            </Tooltip>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </ExampleCard>
) ;

AnchorExample.displayName = 'AnchorExample' ;

/**
 * Both kinds of bubble in an open dialog.
 *
 * @param {Object} props
 * @param {Object} props.t - The texts of the example.
 */
const ModalExample = ( { t } ) =>
{
    const { modalRef , open } = useModal() ;

    return (
        <ExampleCard text={ t.text } title={ t.title }>

            <Button className="w-fit" color="primary" onClick={ open }>{ t.open }</Button>

            <Modal agree={ t.close } ref={ modalRef } showDisagree={ false } title={ t.name }>
                <div className="flex flex-wrap items-center gap-4 py-2">
                    <Tooltip color="primary" float position={ TOP } tip={ t.tip }>
                        <button className="btn" type="button"><span><RichText>{ t.with }</RichText></span></button>
                    </Tooltip>
                    <Tooltip color="primary" position={ TOP } tip={ t.tip }>
                        <button className="btn" type="button"><span><RichText>{ t.without }</RichText></span></button>
                    </Tooltip>
                </div>
                <p className="text-sm text-base-content/70"><RichText>{ t.note }</RichText></p>
            </Modal>

        </ExampleCard>
    ) ;
} ;

ModalExample.displayName = 'ModalExample' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.display.tooltip'] - Dot notation path to the demo locale.
 */
const TooltipDemo = ( { path = 'demo.display.tooltip' } ) =>
{
    const { align : alignment , anchor , button , colors , disabled , float : floating , modal , places , positions , rich } = useI18n( path ) ;

    return (
        <div className="flex flex-col gap-6">

            <ExampleCard text={ positions.text } title={ positions.title }>
                <div className="flex flex-wrap items-center gap-6 p-4">
                    { SIDES.map( side => (
                        <Tooltip key={ side } position={ side } tip={ side }>
                            <button className="btn" type="button">{ side }</button>
                        </Tooltip>
                    ) ) }
                </div>
            </ExampleCard>

            <ExampleCard text={ alignment.text } title={ alignment.title }>
                { [ [ TOP , 'primary' ] , [ BOTTOM , 'secondary' ] ].map( ( [ position , color ] ) => (
                    <div className="flex flex-wrap gap-12 py-10" key={ position }>
                        { alignments.map( align => (
                            <Tooltip align={ align } color={ color } key={ align } open position={ position } tip={ alignment[ align ] }>
                                <button className="btn w-64" type="button">{ position } · { align }</button>
                            </Tooltip>
                        ) ) }
                    </div>
                ) ) }
            </ExampleCard>

            <ExampleCard text={ button.text } title={ button.title }>
                <div className="flex flex-wrap gap-12 pt-4">
                    { alignments.map( align => (
                        <Button className="w-64" color="primary" key={ align } tooltip={ alignment[ align ] } tooltipAlign={ align } tooltipPosition={ TOP }>
                            { TOP } · { align }
                        </Button>
                    ) ) }
                </div>
            </ExampleCard>

            <ExampleCard text={ disabled.text } title={ disabled.title }>
                <div className="flex flex-wrap items-center gap-12 p-4">
                    <Tooltip position={ TOP } tip={ disabled.tip }>
                        <button className="btn" disabled type="button">Tooltip</button>
                    </Tooltip>
                    <Tooltip position={ TOP } show={ false } tip={ disabled.never }>
                        <button className="btn" disabled type="button">{ HIDE_SNIPPET }</button>
                    </Tooltip>
                    <Button color="primary" disabled tooltip={ disabled.never } tooltipPosition={ TOP }>Button</Button>
                </div>
            </ExampleCard>

            <ExampleCard title={ colors }>
                <div className="flex flex-wrap items-center gap-6 p-4">
                    { COLORS.map( color => (
                        <Tooltip color={ color } key={ color } position={ TOP } tip={ color }>
                            <button className="btn" type="button">{ color }</button>
                        </Tooltip>
                    ) ) }
                </div>
            </ExampleCard>

            <ExampleCard text={ floating.text } title={ floating.title }>
                <div className="grid gap-6 lg:grid-cols-2">
                    { [ false , true ].map( float => (
                        <Sample key={ String( float ) } title={ float ? floating.with : floating.without }>
                            <div className="h-40 overflow-auto rounded-box border border-base-300 bg-base-100 p-2">
                                { floating.rooms.map( room => (
                                    <Tooltip
                                        as        = "button"
                                        className = "btn btn-ghost btn-sm w-full justify-start"
                                        color     = "primary"
                                        float     = { float }
                                        key       = { room }
                                        position  = { TOP }
                                        tip       = { format( floating.tip , room ) }
                                        type      = "button"
                                    >
                                        { room }
                                    </Tooltip>
                                ) ) }
                            </div>
                        </Sample>
                    ) ) }
                </div>
                <p className="text-xs text-base-content/70"><RichText>{ floating.note }</RichText></p>
            </ExampleCard>

            <ExampleCard text={ places.text } title={ places.title }>
                <FloatingPlaces className="btn w-full"      color="primary"   places={ getPlaces( TOP , BOTTOM ) } />
                <FloatingPlaces className="btn h-24 w-full" color="secondary" places={ getPlaces( LEFT , RIGHT ) } />
            </ExampleCard>

            <AnchorExample t={ anchor } />

            <ModalExample t={ modal } />

            <ExampleCard title={ rich.title }>
                <div className="flex flex-wrap items-center gap-6 p-4">
                    <Tooltip color="neutral" position={ TOP }>
                        <button className="btn" type="button">{ rich.over }</button>
                        <div className="tooltip-content">
                            <p className="text-sm"><RichText>{ rich.text }</RichText></p>
                        </div>
                    </Tooltip>
                </div>
            </ExampleCard>

        </div>
    ) ;
} ;

TooltipDemo.displayName = 'TooltipDemo' ;

export default TooltipDemo ;
