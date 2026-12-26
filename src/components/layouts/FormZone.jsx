import { Children , useId } from 'react' ;

import cn from '../../themes/helpers/cn' ;

/**
 * A framed zone of a form : a header with its icon, its title and what sits at
 * its end (a switch, a button), then its fields. Without a field, only the
 * header is drawn.
 *
 * For a form that holds several subjects : one zone each. A form of a single
 * subject keeps its fields alone.
 *
 * A screen reader announces the title with the fields of the zone.
 *
 * ⚠️ A child that draws nothing by itself still counts as a field : hide it from
 * the outside, `{ open && <Fields /> }`.
 *
 * @module components/layouts/FormZone
 *
 * @param {Object} props
 * @param {React.ReactNode} [props.children] - The fields. `false` and `null` do not count.
 * @param {string} [props.className] - Additional classes on the frame.
 * @param {React.ReactNode} [props.detail] - A short word after the title, such as a count.
 * @param {React.ElementType} [props.icon] - The icon before the title.
 * @param {React.Ref} [props.ref] - Forwarded to the frame.
 * @param {React.ReactNode} props.title - The title.
 * @param {React.ElementType} [props.titleAs='h3'] - Heading level of the title.
 * @param {React.ReactNode} [props.titleEnd] - What sits at the far end of the header.
 *
 * @example
 * ```jsx
 * <FormZone
 *     icon     = { MdNotifications }
 *     title    = "Reminders"
 *     titleEnd = { <Toggle aria-label="Reminders" checked={ on } inline onChange={ toggle } size="sm" /> }
 * >
 *     { on && <Input label="Email" type="email" /> }
 * </FormZone>
 * ```
 */
const FormZone =
({
    children ,
    className ,
    detail ,
    icon : Icon ,
    ref ,
    title ,
    titleAs : Title = 'h3' ,
    titleEnd ,
    ...rest
}) =>
{
    const titleId = useId() ;

    const hasFields = Children.toArray( children ).length > 0 ;

    return (
        // biome-ignore lint/a11y/useSemanticElements: the <legend> of a <fieldset> cannot share its line with a switch.
        <div
            aria-labelledby = { titleId }
            className       = { cn( 'overflow-hidden rounded-box border border-base-300 bg-base-200/40' , className ) }
            ref             = { ref }
            role            = "group"
            { ...rest }
        >
            <div className={ cn( 'flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-1 bg-base-200 px-4 py-2' , hasFields && 'border-b border-base-300' ) }>

                <div className="flex min-w-0 items-center gap-2">
                    { Icon && <Icon aria-hidden className="shrink-0 text-base-content/60" size={ 18 } /> }
                    <Title className="text-sm font-semibold" id={ titleId }>{ title }</Title>
                    { detail && <span className="shrink-0 text-xs text-base-content/70 tabular-nums">{ detail }</span> }
                </div>

                { titleEnd && <div className="ms-auto">{ titleEnd }</div> }

            </div>

            { hasFields && <div className="flex flex-col gap-4 p-4">{ children }</div> }

        </div>
    ) ;
} ;

FormZone.displayName = 'FormZone' ;

export default FormZone ;
