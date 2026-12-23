/**
 * Default copy of the viewer of every file (`MediaViewer`, `MediaViewerModal`).
 *
 * The keys of `imageViewer`, which draws the frame, said of a file rather than of
 * an image. `noPreview` is said under the name of a file nothing here can show,
 * and `file` stands for the name it does not have.
 */
const mediaViewer =
{
    fr :
    {
        actualSize     : 'Taille réelle' ,
        counter        : '{0} / {1}' ,
        exitFullscreen : 'Quitter le plein écran' ,
        failed         : 'Cette image n’a pas pu être lue.' ,
        file           : 'Fichier' ,
        fit            : 'Ajuster au cadre' ,
        fullscreen     : 'Plein écran' ,
        next           : 'Fichier suivant' ,
        noPreview      : 'Ce type de fichier ne peut pas être affiché ici.' ,
        previous       : 'Fichier précédent' ,
        region         : 'Visionneuse' ,
        toolbar        : 'Outils de la visionneuse' ,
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
        file           : 'File' ,
        fit            : 'Fit to the frame' ,
        fullscreen     : 'Full screen' ,
        next           : 'Next file' ,
        noPreview      : 'This type of file cannot be shown here.' ,
        previous       : 'Previous file' ,
        region         : 'Viewer' ,
        toolbar        : 'Viewer tools' ,
        zoom           : '{0}%' ,
        zoomIn         : 'Zoom in' ,
        zoomLevel      : 'Zoom level' ,
        zoomOut        : 'Zoom out' ,
    } ,
} ;

export default mediaViewer ;
