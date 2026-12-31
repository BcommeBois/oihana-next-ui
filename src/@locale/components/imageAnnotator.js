/**
 * Default copy of `ImageAnnotator` and `ImageAnnotatorModal`.
 *
 * `added`, `changed` and `removed` take the name of a tool (`{0}`), read aloud ; `named` the tool and
 * the words of a text, or what a stamp says (`{0}`, `{1}`) ; `percent` the zoom.
 */
const imageAnnotator =
{
    fr :
    {
        added       : 'Ajout : {0}' ,
        annotations : 'Annotations' ,
        board       : 'L’image et ses annotations' ,
        cancel      : 'Annuler' ,
        changed     : 'Modification : {0}' ,
        clear       : 'Tout effacer' ,
        cleared     : 'Tout est effacé' ,
        color       : 'Couleur' ,
        colors      :
        {
            black  : 'Noir' ,
            blue   : 'Bleu' ,
            green  : 'Vert' ,
            orange : 'Orange' ,
            red    : 'Rouge' ,
            white  : 'Blanc' ,
            yellow : 'Jaune' ,
        } ,
        errors      :
        {
            address : 'Cette image n’a pas pu être récupérée, ou son serveur ne permet pas à cette page de s’en servir.' ,
            decode  : 'Ce navigateur ne sait pas lire cette image.' ,
            type    : 'Seule une image fixe peut être annotée : ni un GIF, ni un SVG.' ,
        } ,
        failed      : 'L’image n’a pas pu être écrite. Réessayez.' ,
        filled      : 'Forme pleine' ,
        fit         : 'Voir toute l’image' ,
        grips       :
        {
            bottomLeft  : 'Coin en bas à gauche' ,
            bottomRight : 'Coin en bas à droite' ,
            end         : 'Arrivée' ,
            size        : 'Taille' ,
            start       : 'Départ' ,
            topLeft     : 'Coin en haut à gauche' ,
            topRight    : 'Coin en haut à droite' ,
            turn        : 'Pointe' ,
        } ,
        help        : 'Entrée pose l’outil choisi au milieu. Les flèches déplacent l’annotation sélectionnée, plus vite avec Maj.' ,
        look        : 'Façon de masquer' ,
        looks       :
        {
            plain : 'Plein' ,
            tiles : 'Carrés' ,
        } ,
        named       : '{0} : {1}' ,
        percent     : '{0} %' ,
        realSize    : 'Taille d’origine' ,
        redo        : 'Rétablir' ,
        redone      : 'Rétabli' ,
        region      : 'Annoter l’image' ,
        remove      : 'Supprimer' ,
        removed     : 'Suppression : {0}' ,
        save        : 'Garder cette image' ,
        saving      : 'Un instant…' ,
        shapes      :
        {
            ellipse   : 'Cercle' ,
            line      : 'Ligne' ,
            rectangle : 'Rectangle' ,
        } ,
        size        : 'Épaisseur' ,
        sizes       :
        {
            medium : 'Moyen' ,
            thick  : 'Épais' ,
            thin   : 'Fin' ,
        } ,
        stamps      :
        {
            check       : 'Coche' ,
            cross       : 'Croix' ,
            exclamation : 'Point d’exclamation' ,
            number      : 'Numéro' ,
            question    : 'Point d’interrogation' ,
        } ,
        textField   : 'Texte à poser sur l’image' ,
        title       : 'Annoter l’image' ,
        toolbar     : 'Outils' ,
        tools       :
        {
            arrow  : 'Flèche' ,
            hide   : 'Masquer' ,
            marker : 'Surligneur' ,
            pen    : 'Crayon' ,
            select : 'Sélectionner' ,
            shape  : 'Formes' ,
            stamp  : 'Tampon' ,
            text   : 'Texte' ,
        } ,
        undo        : 'Annuler la dernière action' ,
        undone      : 'Annulé' ,
        zoom        : 'Zoom' ,
        zoomIn      : 'Agrandir' ,
        zoomOut     : 'Réduire' ,
    } ,
    en :
    {
        added       : 'Added : {0}' ,
        annotations : 'Annotations' ,
        board       : 'The image and its annotations' ,
        cancel      : 'Cancel' ,
        changed     : 'Changed : {0}' ,
        clear       : 'Remove everything' ,
        cleared     : 'Everything is removed' ,
        color       : 'Colour' ,
        colors      :
        {
            black  : 'Black' ,
            blue   : 'Blue' ,
            green  : 'Green' ,
            orange : 'Orange' ,
            red    : 'Red' ,
            white  : 'White' ,
            yellow : 'Yellow' ,
        } ,
        errors      :
        {
            address : 'This image could not be fetched, or its server does not allow this page to use it.' ,
            decode  : 'This browser cannot read the image.' ,
            type    : 'Only a still image can be annotated : not a GIF, not an SVG.' ,
        } ,
        failed      : 'The image could not be written. Try again.' ,
        filled      : 'Filled' ,
        fit         : 'See the whole image' ,
        grips       :
        {
            bottomLeft  : 'Bottom left corner' ,
            bottomRight : 'Bottom right corner' ,
            end         : 'End' ,
            size        : 'Size' ,
            start       : 'Start' ,
            topLeft     : 'Top left corner' ,
            topRight    : 'Top right corner' ,
            turn        : 'Point' ,
        } ,
        help        : 'Enter puts the chosen tool in the middle. The arrows move the selected annotation, faster with Shift.' ,
        look        : 'How it hides' ,
        looks       :
        {
            plain : 'Plain' ,
            tiles : 'Squares' ,
        } ,
        named       : '{0} : {1}' ,
        percent     : '{0} %' ,
        realSize    : 'Real size' ,
        redo        : 'Redo' ,
        redone      : 'Done again' ,
        region      : 'Annotate the image' ,
        remove      : 'Remove' ,
        removed     : 'Removed : {0}' ,
        save        : 'Keep this image' ,
        saving      : 'One moment…' ,
        shapes      :
        {
            ellipse   : 'Circle' ,
            line      : 'Line' ,
            rectangle : 'Rectangle' ,
        } ,
        size        : 'Thickness' ,
        sizes       :
        {
            medium : 'Medium' ,
            thick  : 'Thick' ,
            thin   : 'Thin' ,
        } ,
        stamps      :
        {
            check       : 'Check mark' ,
            cross       : 'Cross' ,
            exclamation : 'Exclamation mark' ,
            number      : 'Number' ,
            question    : 'Question mark' ,
        } ,
        textField   : 'Text to put on the image' ,
        title       : 'Annotate the image' ,
        toolbar     : 'Tools' ,
        tools       :
        {
            arrow  : 'Arrow' ,
            hide   : 'Hide' ,
            marker : 'Highlighter' ,
            pen    : 'Pen' ,
            select : 'Select' ,
            shape  : 'Shapes' ,
            stamp  : 'Stamp' ,
            text   : 'Text' ,
        } ,
        undo        : 'Undo' ,
        undone      : 'Undone' ,
        zoom        : 'Zoom' ,
        zoomIn      : 'Zoom in' ,
        zoomOut     : 'Zoom out' ,
    } ,
} ;

export default imageAnnotator ;
