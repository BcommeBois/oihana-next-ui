/**
 * Default copy of the image viewer (`ImageViewer`, `ImageViewerModal`).
 *
 * `counter` takes the image's rank and the number of images (`{0}`, `{1}`) ;
 * `zoom` the zoom in percent of the fitted image (`{0}`). `region` names the
 * viewer when the image has no `title` ; `toolbar` names its toolbar ;
 * `zoomLevel` the list of levels (`toolbarProps.showZoomLevels`), `actualSize`
 * its level at the image's real size. The rest
 * name a button — read aloud, and shown as its tooltip.
 */
const imageViewer =
{
    fr :
    {
        actualSize     : 'Taille réelle' ,
        counter        : '{0} / {1}' ,
        exitFullscreen : 'Quitter le plein écran' ,
        failed         : 'Cette image n’a pas pu être lue.' ,
        fit            : 'Ajuster au cadre' ,
        fullscreen     : 'Plein écran' ,
        next           : 'Image suivante' ,
        previous       : 'Image précédente' ,
        region         : 'Visionneuse d’images' ,
        toolbar        : 'Outils de l’image' ,
        zoom           : '{0} %' ,
        zoomIn         : 'Zoomer' ,
        zoomLevel      : 'Niveau de zoom' ,
        zoomOut        : 'Dézoomer' ,
    } ,
    en :
    {
        actualSize     : 'Real size' ,
        counter        : '{0} / {1}' ,
        exitFullscreen : 'Leave full screen' ,
        failed         : 'This image could not be read.' ,
        fit            : 'Fit to the frame' ,
        fullscreen     : 'Full screen' ,
        next           : 'Next image' ,
        previous       : 'Previous image' ,
        region         : 'Image viewer' ,
        toolbar        : 'Image tools' ,
        zoom           : '{0}%' ,
        zoomIn         : 'Zoom in' ,
        zoomLevel      : 'Zoom level' ,
        zoomOut        : 'Zoom out' ,
    } ,
} ;

export default imageViewer ;
