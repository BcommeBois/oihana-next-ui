/**
 * IconTile — a drawing given by its address, in black or white on a shape of a
 * colour.
 *
 * 🔑 **The shape carries the colour, never the drawing** : painted in its own
 * colour, a pale icon vanishes on a light theme and a dark one on a dark theme.
 * See {@link module:components/icons/IconDrawing} for what a file may be.
 *
 * | `src` | `color` | Shown |
 * |:--|:--|:--|
 * | yes | yes | the shape and its drawing |
 * | yes | no  | the same, in the greys of the theme |
 * | no  | yes | a dot of the colour |
 * | no  | no  | a dashed dot |
 *
 * Without a drawing, the dot stays in the MIDDLE of a box of the same size : in
 * a list where only some rows have an icon, the names stay aligned.
 *
 * 🔑 **`plain` drops the shape**, for a menu, a button or a tight list : the
 * drawing takes the colour of the TEXT around it, and the box keeps its size.
 *
 * A file that cannot be read leaves the shape empty, or nothing when `plain` :
 * `fallback` takes its place there. `fade` shows the drawing softly when it arrives.
 *
 * Decorative (`aria-hidden`) : the name stands beside it.
 *
 * @module components/icons/IconTile
 *
 * @param {Object} props
 * @param {string} [props.className] - Extra classes of the box.
 * @param {?string} [props.color] - The colour of the shape : any CSS colour.
 * @param {boolean} [props.fade=false] - Fade the drawing in when its file arrives. See `IconDrawing`.
 * @param {React.ReactNode} [props.fallback] - Shown in place of the drawing when its file cannot be read.
 * @param {string} [props.ink] - The colour of the drawing, instead of the one `iconInkOn` gives, or of the text when `plain`. A `var( --… )` colour needs it : its contrast cannot be computed.
 * @param {boolean} [props.plain=false] - The drawing alone, without its shape.
 * @param {import('../../themes/components/iconTile').IconTileShape} [props.shape='circle'] - The shape behind the drawing.
 * @param {import('../../themes/components/iconTile').IconTileSize} [props.size='md'] - 16, 20, 24, 32 or 48 pixels.
 * @param {?string} [props.src] - The address of the drawing : SVG, PNG or WebP.
 * @param {Object} [props.style] - Extra inline styles of the box.
 *
 * @example
 * ```jsx
 * <span className="flex items-center gap-2">
 *     <IconTile color={ category.color } shape="squircle" src={ category.icon } />
 *     { category.name }
 * </span>
 * ```
 *
 * @example
 * ```jsx
 * <IconTile plain size="sm" src={ category.icon } />
 * ```
 */

import iconInkOn from '../../helpers/colors/iconInkOn' ;

import { getIconTileClassNames , getIconTileScale } from '../../themes/components/iconTile' ;

import ColorIndicator from '../colors/ColorIndicator' ;

import IconDrawing from './IconDrawing' ;

const IconTile =
({
    className ,
    color ,
    fade ,
    fallback ,
    ink ,
    plain = false ,
    shape ,
    size ,
    src ,
    style ,
    ...rest
}) =>
{
    const { alone , dot , drawing } = getIconTileScale( size ) ;

    const shaped  = !plain && !!src ;
    const colored = shaped && !!color ;

    const colors = colored ? { backgroundColor : color , color : ink ?? iconInkOn( color ) } : { color : ink } ;

    return (
        <span
            aria-hidden = "true"
            className   = { getIconTileClassNames( { className , colored , shape : shaped ? shape : null , size } ) }
            style       = { { ...colors , ...style } }
            { ...rest }
        >
            { src
                ? <IconDrawing className={ plain ? alone : drawing } fade={ fade } fallback={ fallback } src={ src } />
                : <ColorIndicator bordered={ false } color={ color || undefined } empty="dashed" shape="circle" size={ dot } />
            }
        </span>
    ) ;
} ;

IconTile.displayName = 'IconTile' ;

export default IconTile ;
