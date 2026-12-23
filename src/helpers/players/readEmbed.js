import parseWebAddress from '../net/parseWebAddress' ;

import { EMBED_SERVICES } from './embedServices' ;

const SECURE = 'https:' ;

const VIDEO = 'video' ;

/**
 * What the address of a video or of a sound on YouTube, Vimeo, SoundCloud or
 * Dailymotion stands for. The page people share and the address of the player
 * are both read.
 *
 * @module helpers/players/readEmbed
 *
 * @param {*} address
 * @param {Object} [options]
 * @param {ReadonlyArray<import('./embedServices').EmbedService>} [options.services=EMBED_SERVICES]
 * @returns {?import('./embedServices').Embed} `null` when no service knows it.
 *
 * @example
 * ```js
 * readEmbed( 'https://youtu.be/aqz-KE-bpKQ?t=90' ) ;
 * // { id : 'aqz-KE-bpKQ' , kind : 'video' , page : 'https://www.youtube.com/watch?v=…' , service : 'youtube' , start : 90 }
 * ```
 */
const readEmbed = ( address , { services = EMBED_SERVICES } = {} ) =>
{
    const url = parseWebAddress( address ) ;

    if ( url?.protocol !== SECURE )
    {
        return null ;
    }

    for ( const service of services )
    {
        const embed = service.read( url , service ) ;

        if ( embed )
        {
            return { kind : VIDEO , ...embed , service : service.name } ;
        }
    }

    return null ;
} ;

export default readEmbed ;
