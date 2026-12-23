import DAILYMOTION from './embeds/dailymotion' ;
import SOUNDCLOUD  from './embeds/soundCloud' ;
import VIMEO       from './embeds/vimeo' ;
import YOUTUBE     from './embeds/youtube' ;

/**
 * What an address says of a video or of a sound that lives elsewhere.
 *
 * @typedef {Object} Embed
 * @property {string} [aspectRatio] - Of a video, `16/9` otherwise.
 * @property {number} [height] - Of a player whose height does not follow its width, in pixels.
 * @property {string} [id]
 * @property {'audio'|'video'} kind
 * @property {string} [page] - Where it can be seen on the site of the service.
 * @property {string} service - The `name` of the service.
 * @property {number} [start] - In seconds.
 */

/**
 * A service that has a player to put in a page.
 *
 * @typedef {Object} EmbedService
 * @property {Function} address - `( embed , { autoPlay , locale } ) => string`, the address of the frame, on its `origin`. Built from the checked parts of `embed`, never from the address given.
 * @property {boolean} [advertising=false] - Its trackers are used for advertising too : the reader is told.
 * @property {string} label - Its name, as the reader knows it.
 * @property {string} name - Its name in the code, the one given to `consent`.
 * @property {string} origin - Where its frame comes from.
 * @property {string} [owner] - The company behind it, when its name does not say so.
 * @property {string} [policy] - The address of its privacy policy.
 * @property {Function} read - `( url , service ) => Object|null`, the parts of an {@link Embed} out of a `URL`, `null` when it is not one of its own. `kind` is `video` when it is left out.
 */

/**
 * The services read when no other list is given. Yours can go with them, or
 * replace them.
 *
 * @type {ReadonlyArray<EmbedService>}
 *
 * @example
 * ```js
 * const services =
 * [
 *     ...EMBED_SERVICES ,
 *     {
 *         address : ( { id } ) => `https://player.example.com/${ id }` ,
 *         label   : 'Example' ,
 *         name    : 'example' ,
 *         origin  : 'https://player.example.com' ,
 *         policy  : 'https://example.com/privacy' ,
 *         read    : url => ( url.hostname === 'example.com' && /^\/\d+$/.test( url.pathname ) ? { id : url.pathname.slice( 1 ) , page : url.href } : null ) ,
 *     } ,
 * ] ;
 * ```
 */
export const EMBED_SERVICES = Object.freeze( [ YOUTUBE , VIMEO , SOUNDCLOUD , DAILYMOTION ] ) ;

/**
 * What a Content Security Policy has to allow in `frame-src`, by service. Only open
 * it for those you use.
 *
 * @type {Readonly<Object<string, string>>}
 */
export const EMBED_ORIGINS = Object.freeze( Object.fromEntries( EMBED_SERVICES.map( ( { name , origin } ) => [ name , origin ] ) ) ) ;

export { DAILYMOTION , SOUNDCLOUD , VIMEO , YOUTUBE } ;
