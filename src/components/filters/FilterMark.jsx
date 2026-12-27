/**
 * FilterMark — what stands before the name of a filter option : its icon on its
 * colour, else a dot of that colour, else nothing.
 *
 * @module components/filters/FilterMark
 *
 * @param {Object}  props
 * @param {?string} [props.color]           - A CSS colour.
 * @param {Object}  [props.iconProps]       - How the icons of the data are drawn : `fade`, `fallback`, `plain`, `shape`… See `IconTile`.
 * @param {?string} [props.iconSrc]         - The address of an icon : SVG, PNG or WebP. See `IconTile`.
 * @param {boolean} [props.iconSpace=false] - Keep the space of an icon when there is none, for a list where others have one.
 * @param {import('../../themes/components/iconTile').IconTileSize} [props.size='sm'] - The size of the icon.
 */

import ColorIndicator from '../colors/ColorIndicator' ;
import IconTile       from '../icons/IconTile' ;

const FilterMark = ( { color , iconProps , iconSrc , iconSpace = false , size = 'sm' } ) =>
{
    if ( iconSrc || iconSpace )
    {
        return <IconTile { ...iconProps } color={ color } size={ size } src={ iconSrc } /> ;
    }

    return color ? <ColorIndicator bordered={ false } className="size-2.5" color={ color } shape="circle" /> : null ;
} ;

FilterMark.displayName = 'FilterMark' ;

export default FilterMark ;
