'use client' ;

import Flex from './Flex' ;
import Grid from './Grid' ;
import useDisplay from '../../contexts/display/useDisplay' ;
import useBreakpoints, { XXL } from '../../themes/hooks/useBreakpoints' ;
import resolveColumnCount from '../../themes/helpers/resolveColumnCount' ;

import distributeByHeight from '../../helpers/grids/distributeByHeight' ;

/**
 * Whether a child renders nothing — `{ condition && <Card /> }`.
 *
 * @param {React.ReactNode} child
 * @returns {boolean}
 */
const isNothing = child => child === null || child === undefined || typeof child === 'boolean' ;

/**
 * Masonry layout component that distributes children across responsive columns.
 * Automatically adjusts column count based on viewport breakpoints.
 *
 * By default the children are dealt in turn, whatever their heights : the first to
 * the first column, the second to the next one. With `itemHeights`, each goes to the
 * column that is the shortest so far, and the columns end at about the same height —
 * for photos of mixed proportions. Nothing is measured : the heights are given, and
 * only their proportions count. Children added at the end leave the others in place.
 *
 * @param {Object} props
 * @param {React.ElementType} [props.as='div'] - HTML element or component to render
 * @param {string} [props.backgroundColor] - Background color utility class
 * @param {string|Object} [props.backgroundPattern] - Background pattern name, or { pattern , baseColor , color , withColor }
 * @param {React.ReactNode} [props.children] - Child elements to distribute across columns
 * @param {string} [props.className] - Additional class names for the container
 * @param {string} [props.columnClassName] - Additional class names for each column
 * @param {number|Object} [props.columns={ xs: 2, md: 3, xxl: 4 }] - Number of columns or responsive object
 * @param {number|string|Object} [props.gap=4] - Gap between columns and items
 * @param {number|string|Object} [props.gapX] - Horizontal gap between columns
 * @param {number|string|Object} [props.gapY] - Vertical gap between items in columns
 * @param {Array<number>} [props.itemHeights] - The height of each child, in the order of `children` and in one unit — `height / width` for an image, plus the share of its caption. A height that is unknown counts as a square (`1`).
 * @param {string|number|Object} [props.margin] - Margin (all sides)
 * @param {string|number|Object} [props.marginBottom] - Bottom margin
 * @param {string|number|Object} [props.marginEnd] - End margin (RTL aware)
 * @param {string|number|Object} [props.marginLeft] - Left margin
 * @param {string|number|Object} [props.marginRight] - Right margin
 * @param {string|number|Object} [props.marginStart] - Start margin (RTL aware)
 * @param {string|number|Object} [props.marginTop] - Top margin
 * @param {string|number|Object} [props.marginX] - Horizontal margin
 * @param {string|number|Object} [props.marginY] - Vertical margin
 * @param {string|number|Object} [props.padding] - Padding (all sides)
 * @param {string|number|Object} [props.paddingBottom] - Bottom padding
 * @param {string|number|Object} [props.paddingEnd] - End padding (RTL aware)
 * @param {string|number|Object} [props.paddingLeft] - Left padding
 * @param {string|number|Object} [props.paddingRight] - Right padding
 * @param {string|number|Object} [props.paddingStart] - Start padding (RTL aware)
 * @param {string|number|Object} [props.paddingTop] - Top padding
 * @param {string|number|Object} [props.paddingX] - Horizontal padding
 * @param {string|number|Object} [props.paddingY] - Vertical padding
 * @param {'none'|'2xs'|'xs'|'sm'|'md'|'lg'|'xl'|'2xl'|true} [props.shadow] - Box shadow depth
 * @param {string|number|Object} [props.width] - Width utility
 * @param {React.Ref<HTMLElement>} [props.ref] - Forwarded ref
 * @param {Object} [props.rest] - Additional props forwarded to the Grid component
 *
 * @example
 * // Simple masonry with 3 columns
 * <Masonry columns={3}>
 *     <Card>Item 1</Card>
 *     <Card>Item 2</Card>
 *     <Card>Item 3</Card>
 * </Masonry>
 *
 * @example
 * // Responsive masonry
 * <Masonry
 *     columns={{ xs: 1, sm: 2, md: 3, lg: 4 }}
 *     gap={4}
 * >
 *     <Card>Item 1</Card>
 *     <Card>Item 2</Card>
 *     <Card>Item 3</Card>
 * </Masonry>
 *
 * @example
 * // Photos of mixed proportions, in balanced columns
 * <Masonry
 *     columns     = {{ xs: 2, md: 3, xl: 4 }}
 *     itemHeights = { photos.map( ( { height , width } ) => height / width ) }
 * >
 *     { photos.map( photo => <img key={ photo.id } { ...photo } /> ) }
 * </Masonry>
 *
 * @example
 * // Custom column styling
 * <Masonry
 *     columns={3}
 *     columnClassName="bg-base-200 rounded-lg p-4"
 *     gap={6}
 * >
 *     <div>Content 1</div>
 *     <div>Content 2</div>
 *     <div>Content 3</div>
 * </Masonry>
 *
 * @example
 * // Gallery with different gaps
 * <Masonry
 *     columns={{ xs: 2, md: 3, xl: 4 }}
 *     gapX={4}
 *     gapY={6}
 *     padding={8}
 * >
 *     <img src="photo1.jpg" alt="Photo 1" />
 *     <img src="photo2.jpg" alt="Photo 2" />
 *     <img src="photo3.jpg" alt="Photo 3" />
 * </Masonry>
 */
const Masonry =
({
    as ,
    backgroundColor ,
    backgroundPattern ,
    children ,
    className ,
    columnClassName ,
    columns = { xs: 2, md: 3, xxl: 4 } ,
    gap = 4 ,
    gapX ,
    gapY ,
    itemHeights ,
    margin ,
    marginBottom ,
    marginEnd ,
    marginLeft ,
    marginRight ,
    marginStart ,
    marginTop ,
    marginX ,
    marginY ,
    padding ,
    paddingBottom ,
    paddingEnd ,
    paddingLeft ,
    paddingRight ,
    paddingStart ,
    paddingTop ,
    paddingX ,
    paddingY ,
    shadow ,
    width ,

    ref ,

    ...rest
}) =>
{
    const { scale } = useDisplay() ;

    const { lg , md , sm , xl , [ XXL ] : xxl } = useBreakpoints( { scaled : true } ) ;

    // --------- Determine current column count based on breakpoint

    const currentColumns = resolveColumnCount( columns , { sm , md , lg , xl , xxl } ) ;

    // The classes by breakpoint look at the screen alone : with larger texts, the grid is told how many were filled.
    const drawnColumns = scale > 1 ? currentColumns : columns ;

    // --------- Distribute children across columns

    const renderColumns = () =>
    {
        if ( !children || children.length === 0 || currentColumns <= 0 )
        {
            return children ;
        }

        const balanced = Array.isArray( itemHeights ) ;

        // Dealt in turn, a list given among other children stays whole, as it always did.
        const items = balanced ? [ children ].flat( Infinity ) : [ children ].flat() ;

        // A child that renders nothing takes no room.
        const placed = balanced ? distributeByHeight( items.map( ( item , index ) => isNothing( item ) ? 0 : itemHeights[ index ] ) , currentColumns ) : null ;

        const columnsArray = [] ;

        for ( let i = 0 ; i < currentColumns ; i++ )
        {
            columnsArray.push(
                <Flex
                    className = { columnClassName }
                    direction = "col"
                    gap       = { gap }
                    gapX      = { gapX }
                    gapY      = { gapY }
                    key       = { `column-${i}` }
                >
                    { placed ? placed[ i ].map( index => items[ index ] ) : items.filter( ( _, index ) => index % currentColumns === i ) }
                </Flex>
            ) ;
        }

        return columnsArray ;
    } ;

    // --------- Render Grid container with columns

    return (
        <Grid
            as                = { as }
            backgroundColor   = { backgroundColor }
            backgroundPattern = { backgroundPattern }
            className         = { className }
            cols              = { drawnColumns }
            gap               = { gap }
            gapX              = { gapX }
            gapY              = { gapY }
            margin            = { margin }
            marginBottom      = { marginBottom }
            marginEnd         = { marginEnd }
            marginLeft        = { marginLeft }
            marginRight       = { marginRight }
            marginStart       = { marginStart }
            marginTop         = { marginTop }
            marginX           = { marginX }
            marginY           = { marginY }
            padding           = { padding }
            paddingBottom     = { paddingBottom }
            paddingEnd        = { paddingEnd }
            paddingLeft       = { paddingLeft }
            paddingRight      = { paddingRight }
            paddingStart      = { paddingStart }
            paddingTop        = { paddingTop }
            paddingX          = { paddingX }
            paddingY          = { paddingY }
            ref               = { ref }
            shadow            = { shadow }
            width             = { width }
            { ...rest }
        >
            { renderColumns() }
        </Grid>
    ) ;
} ;

Masonry.displayName = 'Masonry' ;

export default Masonry ;