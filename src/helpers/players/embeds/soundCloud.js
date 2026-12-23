import parseWebAddress from '../../net/parseWebAddress' ;

const HOSTS = Object.freeze( [ 'soundcloud.com' , 'm.soundcloud.com' ] ) ;

const ORIGIN = 'https://w.soundcloud.com' ;

const SITE = 'https://soundcloud.com' ;

const API_HOST = 'api.soundcloud.com' ;

const API_PATH = /^\/(playlists|tracks)\/((?:soundcloud(?::|%3A)(?:playlists|tracks)(?::|%3A))?\d+)$/i ;

const PLAYLISTS = 'playlists' ;

const SLUG = /^[\w-]+$/ ;

const SECRET = /^s-[\w-]+$/ ;

const SETS = 'sets' ;

/**
 * The pages of the site, which are nobody's name.
 * @type {ReadonlyArray<string>}
 */
const SITE_PAGES = Object.freeze( [ 'charts' , 'discover' , 'feed' , 'imprint' , 'pages' , 'search' , 'settings' , 'stations' , 'stream' , 'tags' , 'terms-of-use' , 'upload' , 'you' ] ) ;

/**
 * The pages of somebody, which are not a track.
 * @type {ReadonlyArray<string>}
 */
const PROFILE_PAGES = Object.freeze( [ 'albums' , 'comments' , 'followers' , 'following' , 'likes' , 'popular-tracks' , 'reposts' , SETS , 'spotlight' , 'toptracks' , 'tracks' ] ) ;

/**
 * The heights of the player, in pixels.
 */
const HEIGHTS = Object.freeze( { LIST : 450 , TRACK : 166 } ) ;

const AUDIO = 'audio' ;

const soundOf = ( id , list , page ) => ( { height : list ? HEIGHTS.LIST : HEIGHTS.TRACK , id , kind : AUDIO , page } ) ;

/**
 * SoundCloud, for {@link module:helpers/players/readEmbed} : the page of a track or
 * of a set. The short addresses of `on.soundcloud.com` are not read : only
 * SoundCloud knows where they lead.
 *
 * @module helpers/players/embeds/soundCloud
 *
 * @type {import('../embedServices').EmbedService}
 */
const SOUNDCLOUD = Object.freeze(
{
    advertising : true ,
    label       : 'SoundCloud' ,
    name        : 'soundcloud' ,
    origin      : ORIGIN ,
    policy      : 'https://soundcloud.com/pages/privacy' ,

    address : ( { id } , { autoPlay } = {} ) => `${ ORIGIN }/player/?${ new URLSearchParams( { url : id , ...( autoPlay && { auto_play : 'true' } ) , hide_related : 'true' } ) }` ,

    read : url =>
    {
        // The address of the player holds the one of the sound.
        const inner = url.origin === ORIGIN ? parseWebAddress( url.searchParams.get( 'url' ) ) : url ;

        if ( inner?.hostname === API_HOST )
        {
            const [ , family , number ] = API_PATH.exec( inner.pathname ) ?? [] ;

            return number ? soundOf( `https://${ API_HOST }/${ family }/${ number }` , family.toLowerCase() === PLAYLISTS ) : null ;
        }

        if ( !inner || !HOSTS.includes( inner.hostname.replace( /^www\./ , '' ) ) )
        {
            return null ;
        }

        const parts = inner.pathname.split( '/' ).filter( Boolean ) ;

        const [ author , second , third ] = parts ;

        const list = second === SETS && Boolean( third ) ;

        const size = list ? 3 : 2 ;

        const secret = parts[ size ] ;

        const known = parts.length >= size
            && parts.every( part => SLUG.test( part ) )
            && !SITE_PAGES.includes( author )
            && ( list || !PROFILE_PAGES.includes( second ) )
            && ( parts.length === size || ( parts.length === size + 1 && SECRET.test( secret ) ) ) ;

        if ( !known )
        {
            return null ;
        }

        const page = `${ SITE }/${ parts.join( '/' ) }` ;

        return soundOf( page , list , page ) ;
    } ,
} ) ;

export default SOUNDCLOUD ;
