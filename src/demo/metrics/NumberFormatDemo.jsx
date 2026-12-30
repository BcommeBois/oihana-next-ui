'use client' ;

/**
 * NumberFormatDemo — `useNumberFormat` on the language on screen, and the three
 * helpers side by side on a few locales.
 *
 * The first table follows the language switch of the navbar : `fr` gives
 * `fr-FR`, `en` gives `en-GB`, through the `intl.locales` table of the lab's
 * configuration. The second one is independent of it.
 *
 * Every compact number is drawn after hydration only : its abbreviations are
 * engine data, and in `en-GB` Node and the browser do not write them the same
 * way (see {@link module:helpers/numbers/formatCompact}).
 *
 * @module demo/metrics/NumberFormatDemo
 */

import useI18n from '@/contexts/locale/useI18n' ;

import RichText from '@/demo/RichText' ;

import useIsHydrated   from '@/hooks/useIsHydrated' ;
import useNumberFormat from '@/hooks/useNumberFormat' ;

import formatCompact from '@/helpers/numbers/formatCompact' ;
import formatNumber  from '@/helpers/numbers/formatNumber' ;
import formatPercent from '@/helpers/numbers/formatPercent' ;

/**
 * The options every ratio of the demo is formatted with : whole percentages,
 * two decimals under 10 %.
 * @type {Object}
 */
const SHARE = { maximumFractionDigits : 0 , smallBelow : 0.1 } ;

/**
 * The same options without `smallBelow`, to compare.
 * @type {Object}
 */
const WHOLE = { maximumFractionDigits : 0 } ;

/**
 * Ratios, small and large, negative ones included.
 * @type {number[]}
 */
const RATIOS = [ 0.254 , 0.0042 , -0.042 , -0.1234 , -0.5678 , 0 ] ;

/**
 * Amounts from a few euros to tens of millions.
 * @type {number[]}
 */
const AMOUNTS = [ 12.5 , 168000 , 163174.19 , 85011246.93 ] ;

/**
 * Locales compared in the second table.
 * @type {string[]}
 */
const LOCALES = [ 'fr-FR' , 'en-GB' , 'en-US' , 'de-DE' ] ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.metrics.numberFormat'] - Dot notation path to the demo locale.
 */
const NumberFormatDemo = ( { path = 'demo.metrics.numberFormat' } ) =>
{
    const t = useI18n( path ) ;

    const { formatCompact : compact , formatNumber : number , formatPercent : percent , locale } = useNumberFormat() ;

    const hydrated = useIsHydrated() ;

    return (
        <div className="card w-full max-w-4xl bg-base-200 shadow-xl">
            <div className="card-body gap-6">

                <header className="flex flex-col gap-1">
                    <h2 className="card-title block"><RichText>{ t.title }</RichText></h2>
                    <p className="text-sm text-base-content/65"><RichText values={ [ locale ] }>{ t.text }</RichText></p>
                </header>

                <div className="overflow-x-auto">
                    <table className="table table-sm">
                        <thead>
                            <tr>
                                <th>{ t.ratio }</th>
                                <th>formatPercent</th>
                                <th className="text-base-content/65"><RichText>{ t.usual }</RichText></th>
                            </tr>
                        </thead>
                        <tbody>
                            { RATIOS.map( ratio => (
                                <tr key={ ratio }>
                                    <td><code>{ ratio }</code></td>
                                    <td className="tabular-nums">{ percent( ratio , SHARE ) }</td>
                                    <td className="tabular-nums text-base-content/65">{ percent( ratio , WHOLE ) }</td>
                                </tr>
                            ) ) }
                        </tbody>
                    </table>
                </div>

                <p className="text-sm text-base-content/65"><RichText>{ t.note }</RichText></p>

                <div className="overflow-x-auto">
                    <table className="table table-sm">
                        <thead>
                            <tr>
                                <th>{ t.amount }</th>
                                <th>formatNumber (EUR)</th>
                                <th>formatCompact (EUR)</th>
                                <th>formatCompact</th>
                            </tr>
                        </thead>
                        <tbody>
                            { AMOUNTS.map( amount => (
                                <tr key={ amount }>
                                    <td><code>{ amount }</code></td>
                                    <td className="tabular-nums">{ number( amount , { currency : 'EUR' , style : 'currency' } ) }</td>
                                    <td className="tabular-nums">{ hydrated ? compact( amount , { currency : 'EUR' } ) : null }</td>
                                    <td className="tabular-nums">{ hydrated ? compact( amount ) : null }</td>
                                </tr>
                            ) ) }
                        </tbody>
                    </table>
                </div>

                { hydrated && (
                    <div className="overflow-x-auto">
                        <table className="table table-sm">
                            <thead>
                                <tr>
                                    <th>{ t.locale }</th>
                                    <th>formatNumber( 1234567.891 )</th>
                                    <th>formatPercent( -0.042 )</th>
                                    <th>formatCompact( 168000 , EUR )</th>
                                </tr>
                            </thead>
                            <tbody>
                                { LOCALES.map( tag => (
                                    <tr key={ tag }>
                                        <td><code>{ tag }</code></td>
                                        <td className="tabular-nums">{ formatNumber( 1234567.891 , tag ) }</td>
                                        <td className="tabular-nums">{ formatPercent( -0.042 , tag , SHARE ) }</td>
                                        <td className="tabular-nums">{ formatCompact( 168000 , tag , { currency : 'EUR' } ) }</td>
                                    </tr>
                                ) ) }
                            </tbody>
                        </table>
                    </div>
                ) }

            </div>
        </div>
    ) ;
} ;

NumberFormatDemo.displayName = 'NumberFormatDemo' ;

export default NumberFormatDemo ;
