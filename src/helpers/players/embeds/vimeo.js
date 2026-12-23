import parseStartTime from '../parseStartTime' ;

const HOSTS = Object.freeze( [ 'vimeo.com' , 'player.vimeo.com' ] ) ;

const ORIGIN = 'https://player.vimeo.com' ;

/**
 * A video alone, or in a channel, a group or a showcase. The key of an unlisted
 * video follows its number.
 * @type {RegExp}
 */
const PATH = /^\/(?:channels\/[\w-]+\/|groups\/[\w-]+\/videos\/|(?:album|showcase)\/\d+\/video\/|video\/)?(\d+)(?:\/([\da-z]+))?\/?$/i ;

const KEY = /^[\da-z]+$/i ;

/**
 * Vimeo, for {@link module:helpers/players/readEmbed}. Its player is always asked
 * not to follow the reader (`dnt`) : it keeps the cookies it needs to work.
 *
 * @module helpers/players/embeds/vimeo
 *
 * @type {import('../embedServices').EmbedService}
 */
const VIMEO = Object.freeze(
{
    label  : 'Vimeo' ,
    name   : 'vimeo' ,
    origin : ORIGIN ,
    policy : 'https://vimeo.com/privacy' ,

    address : ( { id , key , start } , { autoPlay } = {} ) =>
    {
        const params = new URLSearchParams( { ...( key && { h : key } ) , dnt : '1' , ...( autoPlay && { autoplay : '1' } ) } ) ;

        return `${ ORIGIN }/video/${ id }?${ params }${ start ? `#t=${ start }s` : '' }` ;
    } ,

    read : url =>
    {
        const [ , id , after ] = HOSTS.includes( url.hostname.replace( /^www\./ , '' ) ) ? PATH.exec( url.pathname ) ?? [] : [] ;

        if ( !id )
        {
            return null ;
        }

        const asked = after ?? url.searchParams.get( 'h' ) ;

        const key = KEY.test( asked ?? '' ) ? asked : undefined ;

        return {
            id ,
            key ,
            page  : `https://vimeo.com/${ id }${ key ? `/${ key }` : '' }` ,
            start : parseStartTime( new URLSearchParams( url.hash.slice( 1 ) ).get( 't' ) ) ,
        } ;
    } ,
} ) ;

export default VIMEO ;
