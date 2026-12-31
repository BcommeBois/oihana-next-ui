/**
 * What is asked of the browser for one picture of the screen.
 *
 * The size is the one of the page in real pixels : left out, the browser may give a
 * smaller picture, which is blurred ; a larger one would be enlarged for nothing.
 *
 * The options a browser does not know are ignored : only Chrome and Edge put the tab
 * first, and leave the whole screen out.
 *
 * @module helpers/media/screen/screenConstraints
 *
 * @param {boolean} [wholeScreen=false] - Propose the whole screen too.
 * @returns {DisplayMediaStreamOptions}
 */
const screenConstraints = ( wholeScreen = false ) =>
{
    const { devicePixelRatio = 1 , innerHeight , innerWidth } = globalThis ;

    return {
        audio               : false ,
        monitorTypeSurfaces : wholeScreen ? 'include' : 'exclude' ,
        preferCurrentTab    : true ,
        surfaceSwitching    : 'exclude' ,
        video               :
        {
            height : { ideal : Math.round( innerHeight * devicePixelRatio ) } ,
            width  : { ideal : Math.round( innerWidth  * devicePixelRatio ) } ,
        } ,
    } ;
} ;

export default screenConstraints ;
