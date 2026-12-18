/**
 * Labels of the lab's image viewer demo.
 *
 * 🔑 The `code` badges naming a prop or its value (`navigation`,
 * `presentation="panel"`, `onReachEnd`) are API and stay in the demo.
 *
 * Keys ending in `alt` are alternative texts : never seen, always read aloud.
 * Those taking `{0}` (and `{1}`) are formatted with `fastformat`.
 */
const imageViewer =
{
    fr :
    {
        title : 'La visionneuse d’images' ,

        sections :
        {
            single        : 'Une image à regarder de près' ,
            levels        : 'Des niveaux de zoom au choix' ,
            album         : 'Un album à parcourir' ,
            presentations : 'Trois présentations' ,
            paged         : 'Un album chargé par pages' ,
        } ,

        single :
        {
            description : 'La molette ou un pincement zoome là où se trouve le pointeur ; un double clic passe à ×2 et revient ; une fois zoomée, l’image se déplace en la faisant glisser.' ,
            title       : 'Un paysage' ,
        } ,

        levels :
        {
            description : 'La liste de la barre remplace le pourcentage : on y choisit un niveau. Ici le zoom va de la moitié de l’image ajustée à trois fois sa taille ; « Taille réelle » montre un pixel de la photo pour un pixel de l’écran. Un double clic ramène à l’image ajustée.' ,
        } ,

        album :
        {
            description : 'Les boutons sur les côtés, les flèches ← et →, Début et Fin, ou un glissé du doigt tant que l’image n’est pas zoomée. Le compteur dit où l’on en est.' ,
            keys        : 'Cliquez d’abord dans la visionneuse pour lui donner le clavier.' ,
        } ,

        presentations :
        {
            description : 'La même visionneuse dans une boîte de dialogue : au centre de l’écran, en panneau sur le côté, ou sur toute la fenêtre. Sous la largeur d’un téléphone, les deux premières couvrent l’écran entier.' ,
            fullscreen  : 'Plein écran' ,
            modal       : 'Au centre' ,
            panel       : 'En panneau' ,
        } ,

        paged :
        {
            description : 'L’album commence avec quelques images ; arrivé à la dernière, la visionneuse prévient l’hôte, qui en ajoute d’autres.' ,
            loaded      : '{0} images chargées sur {1}' ,
        } ,

        photo :
        {
            alt     : 'Image {0} de l’album' ,
            caption : 'Une photographie au hasard, numéro {0}.' ,
            title   : 'Photo {0}' ,
        } ,
    } ,
    en :
    {
        title : 'The image viewer' ,

        sections :
        {
            single        : 'An image to look at closely' ,
            levels        : 'Zoom levels to pick from' ,
            album         : 'An album to browse' ,
            presentations : 'Three presentations' ,
            paged         : 'An album loaded by pages' ,
        } ,

        single :
        {
            description : 'The wheel or a pinch zooms where the pointer is ; a double click goes to ×2 and back ; once zoomed, the image moves when dragged.' ,
            title       : 'A landscape' ,
        } ,

        levels :
        {
            description : 'The list in the bar replaces the percentage : a level is picked there. Here the zoom goes from half the fitted image to three times its size ; « Real size » shows one pixel of the photograph for one pixel of the screen. A double click brings the fitted image back.' ,
        } ,

        album :
        {
            description : 'The buttons on the sides, the ← and → keys, Home and End, or a swipe of the finger while the image is not zoomed. The counter says where you are.' ,
            keys        : 'Click in the viewer first to give it the keyboard.' ,
        } ,

        presentations :
        {
            description : 'The same viewer in a dialog : in the middle of the screen, as a panel on the side, or over the whole window. Below the width of a phone, the first two cover the whole screen.' ,
            fullscreen  : 'Full screen' ,
            modal       : 'Centred' ,
            panel       : 'As a panel' ,
        } ,

        paged :
        {
            description : 'The album starts with a few images ; on the last one, the viewer tells its host, which adds more.' ,
            loaded      : '{0} images loaded out of {1}' ,
        } ,

        photo :
        {
            alt     : 'Image {0} of the album' ,
            caption : 'A random photograph, number {0}.' ,
            title   : 'Photo {0}' ,
        } ,
    } ,
} ;

export default imageViewer ;
