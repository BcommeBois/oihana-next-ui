import parseWebAddress from '../net/parseWebAddress' ;

import { EMBED_SERVICES } from './embedServices' ;

/**
 * The address of the frame that plays what {@link module:helpers/players/readEmbed}
 * has read.
 *
 * @module helpers/players/embedAddress
 *
 * @param {?import('./embedServices').Embed} embed
 * @param {Object} [options]
 * @param {boolean} [options.autoPlay=false] - It starts at once, where the service and the browser allow it.
 * @param {string} [options.locale] - The language of its controls, `'en'`, where the service takes one.
 * @param {ReadonlyArray<import('./embedServices').EmbedService>} [options.services=EMBED_SERVICES]
 * @returns {?string} `null` when the service is not in the list, or when the address it gives is not on its own origin.
 *
 * @example
 * ```js
 * embedAddress( readEmbed( 'https://vimeo.com/1084537' ) , { autoPlay : true } ) ;
 * // 'https://player.vimeo.com/video/1084537?dnt=1&autoplay=1'
 * ```
 */
const embedAddress = ( embed , { autoPlay = false , locale , services = EMBED_SERVICES } = {} ) =>
{
    const service = embed ? services.find( ( { name } ) => name === embed.service ) : null ;

    const address = service?.address( embed , { autoPlay , locale } ) ;

    return address && parseWebAddress( address )?.origin === service.origin ? address : null ;
} ;

export default embedAddress ;
