'use client' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Select    from '@/components/selects/Select' ;
import Container from '@/display/Container' ;

/**
 * Palette selector, shared by every demo page that colours a set of categories.
 *
 * It started on the charts pages and now serves the scheduler too : both resolve
 * the same palettes through the same hook, so both are worth comparing on real
 * data, in light and in dark.
 *
 * @param {Object} props
 * @param {string} props.value - The selected palette.
 * @param {Function} props.onChange - Called with the new palette name.
 * @param {string} [props.hint] - The line under the selector. Defaults to the charts wording.
 * @param {string} [props.path='demo.charts.palette'] - Dot notation path to its locale.
 */
const PalettePicker = ( { value , onChange , hint , path = 'demo.charts.palette' } ) =>
{
    const t = useI18n( path ) ;

    return (
        <Container className="flex flex-wrap items-end gap-4" maxWidth="max-w-full">
            <Select
                label    = { t.label }
                size     = "sm"
                value    = { value }
                onChange = { ( event ) => onChange( event.target.value ) }
            >
                <option value="nivo">{ t.nivo }</option>
                <option value="brand">{ t.brand }</option>
                <option value="theme">{ t.theme }</option>
            </Select>

            <p className="text-sm text-base-content/60">
                { hint ?? t.hint }
            </p>
        </Container>
    ) ;
} ;

export default PalettePicker ;
