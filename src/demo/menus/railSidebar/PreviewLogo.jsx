import { useId } from 'react' ;

/**
 * A logo of three bars, with its name beside the open menu. Drawn twice in the page, so its
 * gradient has an id of its own each time.
 *
 * @module demo/menus/railSidebar/PreviewLogo
 *
 * @param {Object}  props
 * @param {boolean} [props.compact=false] - For the menu in icons.
 */
const PreviewLogo = ( { compact = false } ) =>
{
    const id = useId() ;

    return (
        <span className="group/logo flex items-center gap-3">
            <svg aria-hidden className="size-9 flex-none *:transition-transform motion-reduce:*:transition-none" viewBox="0 0 36 36">
                <defs>
                    <linearGradient id={ id } x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0" stopColor="var(--color-primary)" />
                        <stop offset="1" stopColor="var(--color-secondary)" />
                    </linearGradient>
                </defs>
                <rect className="group-hover/logo:-translate-y-1" fill={ `url(#${ id })` } height="28" rx="4" width="8" x="2" y="4" />
                <rect fill={ `url(#${ id })` } height="20" rx="4" width="8" x="14" y="12" />
                <rect className="group-hover/logo:-translate-y-1" fill={ `url(#${ id })` } height="24" rx="4" width="8" x="26" y="8" />
            </svg>
            { !compact && <span className="font-heading text-xl font-bold">Studio</span> }
        </span>
    ) ;
} ;

export default PreviewLogo ;
