/**
 * Labels of the lab's page of the gallery.
 */
const mediaGallery =
{
    fr :
    {
        title : 'MediaGallery' ,

        sections :
        {
            album  : 'Photos, vidéos et document' ,
            narrow : 'Dans peu de place' ,
            chosen : 'Choisie par la page' ,
            few    : 'Une image, ou aucune' ,
        } ,

        album :
        {
            description : 'Faites défiler au doigt, avec les boutons ou avec ← et →. Un appui sur l’image ouvre la visionneuse au même fichier ; en la fermant, la galerie est sur le dernier fichier vu. Une vidéo se lit dans la visionneuse. Au-delà de huit vignettes, la dernière dit combien il en reste.' ,
            place       : 'Place des vignettes' ,
            places      : { bottom : 'Dessous' , start : 'Sur le côté' , none : 'Aucune' } ,
        } ,

        narrow :
        {
            description : 'Sous 28 rem de large, un compteur remplace les vignettes. C’est la largeur de la galerie qui compte, pas celle de l’écran.' ,
        } ,

        chosen :
        {
            description : 'Avec index et onIndexChange, la page choisit l’image et sait laquelle est montrée. Ici, sans visionneuse.' ,
            choice      : 'Vue du fauteuil' ,
        } ,

        few :
        {
            description : 'Une image seule n’a ni vignettes, ni boutons, ni compteur. Sans image, une icône garde la place, ou ce que vous donnez dans fallback.' ,
        } ,

        views :
        {
            fabric : 'Le tissu' ,
            film   : 'Big Buck Bunny, le film' ,
            front  : 'De face' ,
            notice : 'La notice' ,
            room   : 'Dans le salon' ,
            side   : 'De profil' ,
            video  : 'Big Buck Bunny, l’extrait' ,
        } ,
    } ,

    en :
    {
        title : 'MediaGallery' ,

        sections :
        {
            album  : 'Photos, videos and a document' ,
            narrow : 'In little room' ,
            chosen : 'Chosen by the page' ,
            few    : 'One image, or none' ,
        } ,

        album :
        {
            description : 'Swipe it, or use the buttons, or ← and →. Pressing the image opens the viewer at the same file ; once closed, the gallery is on the last file seen. A video plays in the viewer. Past eight thumbnails, the last one says how many are left.' ,
            place       : 'Place of the thumbnails' ,
            places      : { bottom : 'Under' , start : 'Beside' , none : 'None' } ,
        } ,

        narrow :
        {
            description : 'Under 28 rem wide, a counter takes the place of the thumbnails. The width of the gallery counts, not the one of the screen.' ,
        } ,

        chosen :
        {
            description : 'With index and onIndexChange, the page chooses the image and knows which one is shown. Here, without the viewer.' ,
            choice      : 'View of the armchair' ,
        } ,

        few :
        {
            description : 'A single image has no thumbnails, no buttons, no counter. Without one, an icon keeps the room, or what you give in fallback.' ,
        } ,

        views :
        {
            fabric : 'The fabric' ,
            film   : 'Big Buck Bunny, the film' ,
            front  : 'From the front' ,
            notice : 'The instructions' ,
            room   : 'In the living room' ,
            side   : 'From the side' ,
            video  : 'Big Buck Bunny, the extract' ,
        } ,
    } ,
} ;

export default mediaGallery ;
