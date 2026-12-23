/**
 * Default copy of the viewer of every file (`MediaViewer`, `MediaViewerModal`).
 *
 * The keys of `imageViewer`, which draws the frame, said of a file rather than of
 * an image. `noPreview` is said under the name of a file nothing here can show,
 * and `file` stands for the name it does not have. `fields` names what `info`
 * can say of a file.
 */
const mediaViewer =
{
    fr :
    {
        actualSize     : 'Taille réelle' ,
        counter        : '{0} / {1}' ,
        exitFullscreen : 'Quitter le plein écran' ,
        failed         : 'Cette image n’a pas pu être lue.' ,
        fields         :
        {
            author          : 'Auteur' ,
            camera          : 'Appareil' ,
            caption         : 'Légende' ,
            contentLocation : 'Position' ,
            copyright       : 'Copyright' ,
            created         : 'Ajouté le' ,
            dateCreated     : 'Prise de vue' ,
            description     : 'Description' ,
            dimensions      : 'Dimensions' ,
            duration        : 'Durée' ,
            keywords        : 'Mots-clés' ,
            modified        : 'Modifié le' ,
            size            : 'Poids' ,
            title           : 'Nom' ,
            type            : 'Format' ,
        } ,
        file           : 'Fichier' ,
        fit            : 'Ajuster au cadre' ,
        fullscreen     : 'Plein écran' ,
        info           : 'Informations' ,
        next           : 'Fichier suivant' ,
        noInfo         : 'Rien de plus n’est connu de ce fichier.' ,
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
        fields         :
        {
            author          : 'Author' ,
            camera          : 'Camera' ,
            caption         : 'Caption' ,
            contentLocation : 'Position' ,
            copyright       : 'Copyright' ,
            created         : 'Added on' ,
            dateCreated     : 'Taken on' ,
            description     : 'Description' ,
            dimensions      : 'Dimensions' ,
            duration        : 'Duration' ,
            keywords        : 'Keywords' ,
            modified        : 'Changed on' ,
            size            : 'Size' ,
            title           : 'Name' ,
            type            : 'Type' ,
        } ,
        file           : 'File' ,
        fit            : 'Fit to the frame' ,
        fullscreen     : 'Full screen' ,
        info           : 'Information' ,
        next           : 'Next file' ,
        noInfo         : 'Nothing more is known of this file.' ,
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
