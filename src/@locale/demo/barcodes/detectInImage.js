const detectInImage =
{
    fr :
    {
        title    : 'Lire les codes d’une photo (`detectInImage`)' ,
        text     : 'La même lecture que la caméra, sur une image : la photo d’une étiquette, une capture d’écran. Une étiquette penchée est redressée, pour lire tous ses codes. L’image reste sur l’appareil.' ,
        label    : 'Une photo avec un code' ,
        helper   : 'Vous pouvez aussi la coller.' ,
        photo    : 'La photo lue' ,
        samples  : { label : 'Ou une étiquette d’exemple :' , straight : 'Droite' , tilted : 'Penchée' } ,
        formats  :
        {
            label : 'Codes cherchés :' ,
            usual : 'Par défaut' ,
            all   : 'Tous' ,
            help  : 'Une étiquette de transporteur porte souvent un Data Matrix, qui n’est pas dans le choix par défaut.' ,
        } ,
        none     : 'Aucun code lu dans cette photo.' ,
        small    : 'Cette image est petite ({0} × {1} pixels) : un code peut manquer, ou être mal lu. Essayez l’original.' ,
        duration : 'Lu en {0} ms, moteur compris.' ,
        errors   :
        {
            noEngine   : 'Le lecteur de codes n’a pas pu être chargé.' ,
            unreadable : 'Le navigateur ne peut pas ouvrir cette image.' ,
        } ,
    } ,

    en :
    {
        title    : 'Reading the codes of a photo (`detectInImage`)' ,
        text     : 'The same reading as the camera, on an image: the photo of a label, a screenshot. A tilted label is straightened, to read all its codes. The image stays on the device.' ,
        label    : 'A photo with a code' ,
        helper   : 'You can paste it too.' ,
        photo    : 'The photo read' ,
        samples  : { label : 'Or a sample label:' , straight : 'Straight' , tilted : 'Tilted' } ,
        formats  :
        {
            label : 'Codes looked for:' ,
            usual : 'Default' ,
            all   : 'All' ,
            help  : 'The label of a carrier often holds a Data Matrix, which is not in the default choice.' ,
        } ,
        none     : 'No code read in this photo.' ,
        small    : 'This image is small ({0} × {1} pixels): a code may be missing, or misread. Try the original.' ,
        duration : 'Read in {0} ms, the engine included.' ,
        errors   :
        {
            noEngine   : 'The code reader could not be loaded.' ,
            unreadable : 'The browser cannot open this image.' ,
        } ,
    } ,
} ;

export default detectInImage ;
