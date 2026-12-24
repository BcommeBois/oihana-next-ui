import cn from '@/themes/helpers/cn' ;

/**
 * A coloured box, to see how a layout places its children.
 *
 * @module demo/layouts/Box
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {string} [props.className]
 * @param {number} [props.height] - A minimum height, in pixels.
 */
const Box = ( { children , className , height } ) => (
    <div
        className = { cn( 'rounded-lg border-2 border-primary bg-primary/20 p-4 text-center font-semibold' , className ) }
        style     = { height ? { minHeight : `${ height }px` } : undefined }
    >
        { children }
    </div>
) ;

Box.displayName = 'Box' ;

export default Box ;
