/**
 * Default copy of `ImageCropper` and `ImageCropperModal`.
 *
 * `size` takes the width and the height of the result (`{0}`, `{1}`) ; `said` is what is
 * read aloud once the frame rests, with its place after its size (`{2}`, `{3}`).
 */
const imageCropper =
{
    fr :
    {
        aspect    : 'Proportions' ,
        cancel    : 'Annuler' ,
        crop      : 'Recadrer' ,
        cropping  : 'Recadrage…' ,
        errors    :
        {
            address : 'Cette image n’a pas pu être récupérée, ou son serveur ne permet pas à cette page de s’en servir.' ,
            decode  : 'Ce navigateur ne sait pas lire cette image.' ,
            type    : 'Seule une image fixe peut être recadrée : ni un GIF, ni un SVG.' ,
        } ,
        exact     : 'Position et taille exactes' ,
        failed    : 'L’image n’a pas pu être écrite. Réessayez.' ,
        fields    :
        {
            height : 'Hauteur' ,
            legend : 'Position et taille, en pixels' ,
            width  : 'Largeur' ,
            x      : 'Gauche' ,
            y      : 'Haut' ,
        } ,
        frame     : 'Cadre de recadrage' ,
        free      : 'Libre' ,
        handles   :
        {
            bottom      : 'Côté bas' ,
            bottomLeft  : 'Coin en bas à gauche' ,
            bottomRight : 'Coin en bas à droite' ,
            left        : 'Côté gauche' ,
            right       : 'Côté droit' ,
            top         : 'Côté haut' ,
            topLeft     : 'Coin en haut à gauche' ,
            topRight    : 'Coin en haut à droite' ,
        } ,
        mirror    : 'Retourner en miroir' ,
        move      : 'Déplacer le cadre avec les flèches' ,
        region    : 'Recadrer l’image' ,
        reset     : 'Revenir à l’image entière' ,
        said      : '{0} par {1} pixels, à {2} de la gauche et {3} du haut' ,
        size      : '{0} × {1} px' ,
        title     : 'Recadrer l’image' ,
        toolbar   : 'Outils de recadrage' ,
        turnLeft  : 'Pivoter à gauche' ,
        turnRight : 'Pivoter à droite' ,
    } ,
    en :
    {
        aspect    : 'Proportions' ,
        cancel    : 'Cancel' ,
        crop      : 'Crop' ,
        cropping  : 'Cropping…' ,
        errors    :
        {
            address : 'This image could not be fetched, or its server does not allow this page to use it.' ,
            decode  : 'This browser cannot read the image.' ,
            type    : 'Only a still image can be cropped : not a GIF, not an SVG.' ,
        } ,
        exact     : 'Exact place and size' ,
        failed    : 'The image could not be written. Try again.' ,
        fields    :
        {
            height : 'Height' ,
            legend : 'Place and size, in pixels' ,
            width  : 'Width' ,
            x      : 'Left' ,
            y      : 'Top' ,
        } ,
        frame     : 'Crop frame' ,
        free      : 'Free' ,
        handles   :
        {
            bottom      : 'Bottom side' ,
            bottomLeft  : 'Bottom left corner' ,
            bottomRight : 'Bottom right corner' ,
            left        : 'Left side' ,
            right       : 'Right side' ,
            top         : 'Top side' ,
            topLeft     : 'Top left corner' ,
            topRight    : 'Top right corner' ,
        } ,
        mirror    : 'Mirror' ,
        move      : 'Move the frame with the arrows' ,
        region    : 'Crop the image' ,
        reset     : 'Back to the whole image' ,
        said      : '{0} by {1} pixels, {2} from the left, {3} from the top' ,
        size      : '{0} × {1} px' ,
        title     : 'Crop the image' ,
        toolbar   : 'Crop tools' ,
        turnLeft  : 'Turn left' ,
        turnRight : 'Turn right' ,
    } ,
} ;

export default imageCropper ;
