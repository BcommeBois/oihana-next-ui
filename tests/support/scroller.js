/**
 * A frame that scrolls, and the parts of its content, for what runs without a page.
 *
 * `install()` puts the globals a scroll needs, and gives back what takes them away.
 */
const NAMES = [ 'cancelAnimationFrame' , 'document' , 'getComputedStyle' , 'history' , 'location' , 'matchMedia' , 'MutationObserver' , 'requestAnimationFrame' , 'ResizeObserver' , 'window' ] ;

/** Waits for the page to be said still. */
export const settle = ( ms = 170 ) => new Promise( resolve => { setTimeout( resolve , ms ) ; } ) ;

/** An element with a height, at a place of the content of a frame. */
export const makePart = ( frame , id , at , { hidden = false , ...rest } = {} ) =>
{
    const attributes = new Set() ;

    const part =
    {
        addEventListener      : () => {} ,
        at ,
        // The closed block that holds it.
        block                 : null ,
        closest               : () => ( part.block?.open === false ? part.block : null ) ,
        focus                 : () => { document.activeElement = part ; } ,
        scrollIntoView        : options => { frame.asked.push( { ...options , part : id } ) ; } ,
        getBoundingClientRect : () => ( { height : 20 , top : frame.place + part.at - frame.scrollTop } ) ,
        checkVisibility       : () => part.block?.open !== false ,
        getClientRects        : () => ( part.hidden ? [] : [ 1 ] ) ,
        hasAttribute          : name => attributes.has( name ) ,
        hidden ,
        id ,
        style                 : {} ,
        get tabIndex() { return -1 ; } ,
        set tabIndex( _ ) { attributes.add( 'tabindex' ) ; } ,
        ...rest ,
    } ;

    return part ;
} ;

/** What scrolls : 100 high, at 50 of the window. */
export const makeFrame = ( { children = [] , clientHeight = 100 , scrollHeight = 1000 , ...rest } = {} ) =>
{
    const listeners = {} ;

    const frame =
    {
        addEventListener      : ( type , run ) => { listeners[ type ] = new Set( [ ...( listeners[ type ] ?? [] ) , run ] ) ; } ,
        asked                 : [] ,
        contains              : () => true ,
        children ,
        clientHeight ,
        clientTop             : 0 ,
        fire                  : ( type , event ) => { for ( const run of [ ...( listeners[ type ] ?? [] ) ] ) { run( { type , ...event } ) ; } } ,
        getBoundingClientRect : () => ( { height : clientHeight , top : frame.place } ) ,
        place                 : 50 ,
        querySelector         : () => null ,
        removeEventListener   : ( type , run ) => { listeners[ type ]?.delete( run ) ; } ,
        scrollHeight ,
        scrollTop             : 0 ,
        // As the reader does.
        go                    : top => { frame.scrollTop = top ; frame.fire( 'scroll' ) ; } ,
        // As the page does, at once.
        scrollTo              : options => { frame.asked.push( options ) ; frame.go( options.top ) ; } ,
        ...rest ,
    } ;

    return frame ;
} ;

export const install = () =>
{
    const kept = NAMES.map( name => [ name , Object.getOwnPropertyDescriptor( globalThis , name ) ] ) ;

    const host = { calm : false , changes : new Set() , heard : {} , parts : new Map() , sizes : new Set() , written : [] } ;

    const matchMedia = () => ( { matches : host.calm } ) ;

    const observer = list => class
    {
        constructor( run ) { this.run = run ; }
        disconnect() { list.delete( this.run ) ; }
        observe() { list.add( this.run ) ; }
    } ;

    const history  = { replaceState : ( ...args ) => { host.written.push( args.at( -1 ) ) ; } } ;
    const location = { hash : '' , href : 'https://site.test/' } ;

    const values =
    {
        cancelAnimationFrame  : () => {} ,
        document              : { activeElement : null , getElementById : id => host.parts.get( id ) ?? null , querySelector : () => null , querySelectorAll : () => [] , scrollingElement : null } ,
        getComputedStyle      : ( { css } ) => ( { overflowY : 'auto' , position : 'static' , scrollMarginTop : '0px' , top : 'auto' , ...css } ) ,
        history ,
        location ,
        matchMedia ,
        MutationObserver      : observer( host.changes ) ,
        requestAnimationFrame : run => { run() ; return 1 ; } ,
        ResizeObserver        : observer( host.sizes ) ,
        window                : { addEventListener : ( type , run ) => { host.heard[ type ] = run ; } , history , location , matchMedia , removeEventListener : () => {} } ,
    } ;

    for ( const [ name , value ] of Object.entries( values ) )
    {
        Object.defineProperty( globalThis , name , { configurable : true , value , writable : true } ) ;
    }

    host.location = location ;

    host.restore = () => kept.forEach( ( [ name , before ] ) =>
    {
        delete globalThis[ name ] ;
        if ( before ) { Object.defineProperty( globalThis , name , before ) ; }
    } ) ;

    return host ;
} ;
