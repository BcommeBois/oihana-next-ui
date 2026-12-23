import parseStartTime from '../parseStartTime' ;

const HOST = 'dailymotion.com' ;

const SHORT_HOST = 'dai.ly' ;

const ORIGIN = 'https://geo.dailymotion.com' ;

const ID = /^[a-z\d]+$/i ;

/**
 * The page of a video, whose title may follow its number.
 * @type {RegExp}
 */
const PAGE = /^\/(?:embed\/)?video\/([a-z\d]+)(?:_[^/]*)?\/?$/i ;

/**
 * The address of a player, with its own number.
 * @type {RegExp}
 */
const PLAYER = /^\/player\/([a-z\d]+)\.html$/i ;

/**
 * Dailymotion, for {@link module:helpers/players/readEmbed}.
 *
 * ⚠️ **It wants the number of a player**, made in a Dailymotion Studio account :
 * without one its frame is refused, and stays blank. An address copied from the
 * Studio has it ; for the page of a video, give yours in `player`. A video without
 * one is not read here, so a link takes its place.
 *
 * Whether the video starts by itself is a setting of that player.
 *
 * @module helpers/players/embeds/dailymotion
 *
 * @type {import('../embedServices').EmbedService}
 *
 * @example
 * ```js
 * const services = [ YOUTUBE , { ...DAILYMOTION , player : 'x1abc' } ] ;
 * ```
 */
const DAILYMOTION = Object.freeze(
{
    advertising : true ,
    label       : 'Dailymotion' ,
    name        : 'dailymotion' ,
    origin      : ORIGIN ,
    policy      : 'https://legal.dailymotion.com/fr/politique-de-confidentialite/' ,

    address : ( { id , player , start } ) => `${ ORIGIN }/player/${ player }.html?${ new URLSearchParams( { video : id , ...( start && { startTime : String( start ) } ) } ) }` ,

    read : ( url , { player : own } = {} ) =>
    {
        const host = url.hostname.replace( /^www\./ , '' ) ;

        const framed = url.origin === ORIGIN ;

        let id ;

        if ( framed )
        {
            id = url.searchParams.get( 'video' ) ;
        }
        else if ( host === SHORT_HOST )
        {
            id = url.pathname.split( '/' ).filter( Boolean )[ 0 ] ;
        }
        else if ( host === HOST )
        {
            id = PAGE.exec( url.pathname )?.[ 1 ] ;
        }

        const player = ( framed ? PLAYER.exec( url.pathname )?.[ 1 ] : undefined ) ?? own ;

        if ( !ID.test( id ?? '' ) || !ID.test( player ?? '' ) )
        {
            return null ;
        }

        return {
            id ,
            page  : `https://www.${ HOST }/video/${ id }` ,
            player ,
            start : parseStartTime( url.searchParams.get( 'startTime' ) ?? url.searchParams.get( 'start' ) ) ,
        } ;
    } ,
} ) ;

export default DAILYMOTION ;
