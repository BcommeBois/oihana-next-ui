'use client' ;

import Button from '../../Button' ;

import cn from '../../../themes/helpers/cn' ;

/**
 * A button of a player : an icon on the image, its name read aloud and shown
 * as its tooltip. It takes the colour of the text around it : light on an image,
 * the theme's in the page.
 *
 * The one to use for a button of your own in the `actions` of a player.
 *
 * @module components/players/controls/MediaButton
 *
 * @param {Object} props
 * @param {string} [props.className]
 * @param {string} props.label - Its name.
 * @param {Object} [props.rest] - Any other prop of {@link module:components/Button}, `as="a"` and `href` included.
 * @returns {React.JSX.Element}
 *
 * @example
 * ```jsx
 * <VideoPlayer
 *     actions = { <MediaButton as="a" download href={ url } icon={ MdDownload } label="Download" /> }
 *     src     = { url }
 * />
 * ```
 */
const MediaButton = ( { className , label , ...rest } ) => (
    <Button
        className       = { cn( 'text-current hover:bg-current/20 focus-visible:outline-current border-transparent shadow-none' , className ) }
        shape           = "square"
        size            = "sm"
        style           = "ghost"
        title           = { label }
        tooltip         = { label }
        tooltipPosition = "top"
        { ...rest }
    />
) ;

export default MediaButton ;
