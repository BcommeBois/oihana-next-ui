import parseStartTime from '../parseStartTime' ;

const HOSTS = Object.freeze( [ 'youtube.com' , 'm.youtube.com' , 'music.youtube.com' , 'youtube-nocookie.com' ] ) ;

const SHORT_HOST = 'youtu.be' ;

const ORIGIN = 'https://www.youtube-nocookie.com' ;

const SITE = 'https://www.youtube.com' ;

const VIDEO_ID = /^[\w-]{11}$/ ;

const LIST_ID = /^[\w-]{2,64}$/ ;

/**
 * The first part of the paths that name a video in the second one.
 * @type {ReadonlyArray<string>}
 */
const VIDEO_PATHS = Object.freeze( [ 'embed' , 'live' , 'shorts' , 'v' ] ) ;

const SHORTS = 'shorts' ;

const PORTRAIT = '9/16' ;

/**
 * What the player shows for a list without a video.
 * @type {string}
 */
const LIST_PLAYER = 'videoseries' ;

/**
 * YouTube, for {@link module:helpers/players/readEmbed}. Its player is the one of
 * `youtube-nocookie.com`.
 *
 * It refuses to play when the page hides its own address (« error 153 »), and asks
 * for a player of 200 × 200 pixels at least with nothing drawn over it.
 *
 * @module helpers/players/embeds/youtube
 *
 * @type {import('../embedServices').EmbedService}
 */
const YOUTUBE = Object.freeze(
{
    advertising : true ,
    label       : 'YouTube' ,
    name        : 'youtube' ,
    origin      : ORIGIN ,
    owner       : 'Google' ,
    policy      : 'https://policies.google.com/privacy' ,

    address : ( { id , list , start } , { autoPlay , locale } = {} ) =>
    {
        const params = new URLSearchParams( { playsinline : '1' , rel : '0' } ) ;

        if ( autoPlay )
        {
            params.set( 'autoplay' , '1' ) ;
        }

        if ( list )
        {
            params.set( 'list' , list ) ;
        }

        if ( locale )
        {
            params.set( 'hl' , locale ) ;
        }

        if ( start )
        {
            params.set( 'start' , String( start ) ) ;
        }

        return `${ ORIGIN }/embed/${ id ?? LIST_PLAYER }?${ params }` ;
    } ,

    read : url =>
    {
        const host = url.hostname.replace( /^www\./ , '' ) ;

        const [ first , second ] = url.pathname.split( '/' ).filter( Boolean ) ;

        let id ;

        if ( host === SHORT_HOST )
        {
            id = first ;
        }
        else if ( HOSTS.includes( host ) )
        {
            id = VIDEO_PATHS.includes( first ) ? second : url.searchParams.get( 'v' ) ;
        }
        else
        {
            return null ;
        }

        const asked = url.searchParams.get( 'list' ) ;

        const list  = LIST_ID.test( asked ?? '' ) ? asked : undefined ;
        const video = VIDEO_ID.test( id ?? '' ) && id !== LIST_PLAYER ? id : undefined ;

        if ( !video && !list )
        {
            return null ;
        }

        const start = parseStartTime( url.searchParams.get( 't' ) ?? url.searchParams.get( 'start' ) ) ;

        return {
            aspectRatio : video && first === SHORTS ? PORTRAIT : undefined ,
            id          : video ,
            list ,
            page        : video
                ? `${ SITE }/watch?${ new URLSearchParams( { v : video , ...( list && { list } ) , ...( start && { t : `${ start }s` } ) } ) }`
                : `${ SITE }/playlist?${ new URLSearchParams( { list } ) }` ,
            start ,
        } ;
    } ,
} ) ;

export default YOUTUBE ;
