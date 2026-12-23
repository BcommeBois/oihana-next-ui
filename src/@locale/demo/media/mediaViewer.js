/**
 * Labels of the lab's demo of the viewer of every file.
 *
 * `files` names each file of the album. The credit is the one its licence asks
 * for, and is the same in every language : it stays in the demo.
 */
const mediaViewer =
{
    fr :
    {
        title : 'MediaViewer' ,

        download : 'Télécharger' ,

        captions :
        {
            image : 'Le gros lapin, au réveil.' ,
            sound : 'La musique de la bande-annonce.' ,
        } ,

        descriptions :
        {
            archive  : 'Un document PDF, dans une archive.' ,
            film     : 'Le film entier, sur YouTube : rien ne lui est demandé avant « Lire ».' ,
            image    : 'Une image de la bande-annonce, tirée du début.' ,
            notes    : 'Un fichier Markdown, mis en forme.' ,
            table    : 'Un fichier CSV, en tableau.' ,
            video    : 'La bande-annonce d’un court métrage d’animation sous licence libre.' ,
        } ,

        keywords :
        {
            image : [ 'animation' , 'lapin' ] ,
            video : [ 'animation' , 'court métrage' ] ,
        } ,

        files :
        {
            archive  : 'Archive du projet.zip' ,
            document : 'Un document PDF' ,
            film     : 'Big Buck Bunny, le film' ,
            image    : 'Big Buck Bunny, une image' ,
            notes    : 'Des notes de voyage' ,
            sound    : 'Big Buck Bunny, le son' ,
            table    : 'Un tableau de villes' ,
            video    : 'Big Buck Bunny, la bande-annonce' ,
        } ,

        kinds :
        {
            audio : 'Son' ,
            embed : 'Média externe' ,
            file  : 'Fichier sans lecteur' ,
            image : 'Image' ,
            pdf   : 'PDF' ,
            text  : 'Texte' ,
            video : 'Vidéo' ,
        } ,

        sections :
        {
            album         : 'Un album mêlé' ,
            info          : 'Choisir les informations' ,
            presentations : 'Trois présentations' ,
            alone         : 'Un fichier seul' ,
        } ,

        album :
        {
            description : 'Les flèches ← et → passent toujours au fichier suivant ou précédent, même sur une vidéo ; J et L y avancent de 10 secondes. Quitter une vidéo l’arrête. Le bouton Télécharger suit le fichier affiché, et l’archive, qui ne peut pas être montrée, a sa fiche et se télécharge comme les autres. Sous le fichier, son nom et l’essentiel ; le bouton « i », ou la touche I, ouvre le reste. La touche « ? » montre les raccourcis du fichier affiché. Le badge suit le fichier avec onIndexChange, et dit son type et le composant qui le montre.' ,
            info        : 'Informations du fichier' ,
            large       : 'Grands boutons sur les côtés' ,
            skip        : 'Passer les fichiers qui ne peuvent pas être montrés' ,
        } ,

        info :
        {
            description : 'Une liste par type de média, avec info={ { fields } } : ici les dimensions, le poids et le copyright d’une image, la durée et la licence d’une vidéo.' ,
            license     : 'Licence' ,
        } ,

        presentations :
        {
            description : 'Le même album dans une boîte de dialogue. Rien n’est demandé avant l’ouverture.' ,
            fullscreen  : 'Plein écran' ,
            modal       : 'Au centre' ,
            panel       : 'En panneau' ,
        } ,

        alone :
        {
            description : 'Sans album, les flèches reviennent à la vidéo : elles y avancent de 5 secondes. Espace la lance sans cliquer dessus, dès que la visionneuse a le clavier.' ,
        } ,
    } ,
    en :
    {
        title : 'MediaViewer' ,

        download : 'Download' ,

        captions :
        {
            image : 'The big rabbit, waking up.' ,
            sound : 'The music of the trailer.' ,
        } ,

        descriptions :
        {
            archive  : 'A PDF document, in an archive.' ,
            film     : 'The whole film, on YouTube : nothing is asked of it before « Play ».' ,
            image    : 'An image of the trailer, taken near the beginning.' ,
            notes    : 'A Markdown file, laid out.' ,
            table    : 'A CSV file, as a table.' ,
            video    : 'The trailer of a short animated film under a free licence.' ,
        } ,

        keywords :
        {
            image : [ 'animation' , 'rabbit' ] ,
            video : [ 'animation' , 'short film' ] ,
        } ,

        files :
        {
            archive  : 'Project archive.zip' ,
            document : 'A PDF document' ,
            film     : 'Big Buck Bunny, the film' ,
            image    : 'Big Buck Bunny, an image' ,
            notes    : 'Travel notes' ,
            sound    : 'Big Buck Bunny, the sound' ,
            table    : 'A table of cities' ,
            video    : 'Big Buck Bunny, the trailer' ,
        } ,

        kinds :
        {
            audio : 'Sound' ,
            embed : 'External media' ,
            file  : 'File without a viewer' ,
            image : 'Image' ,
            pdf   : 'PDF' ,
            text  : 'Text' ,
            video : 'Video' ,
        } ,

        sections :
        {
            album         : 'A mixed album' ,
            info          : 'Choosing what is said' ,
            presentations : 'Three presentations' ,
            alone         : 'A file alone' ,
        } ,

        album :
        {
            description : 'The arrows ← and → always go to the next or the previous file, on a video too ; J and L skip 10 seconds there. Leaving a video stops it. The Download button follows the file shown, and the archive, which cannot be shown, has its card and downloads like the others. Under the file, its name and the essentials ; the « i » button, or the I key, opens the rest. The « ? » key shows the shortcuts of the file shown. The badge follows the file with onIndexChange, and says its kind and the component that shows it.' ,
            info        : 'Information on the file' ,
            large       : 'Large buttons on the sides' ,
            skip        : 'Pass over the files that cannot be shown' ,
        } ,

        info :
        {
            description : 'One list per kind of media, with info={ { fields } } : here the dimensions, the size and the copyright of an image, the duration and the licence of a video.' ,
            license     : 'Licence' ,
        } ,

        presentations :
        {
            description : 'The same album in a dialog. Nothing is asked for before it opens.' ,
            fullscreen  : 'Full screen' ,
            modal       : 'Centred' ,
            panel       : 'As a panel' ,
        } ,

        alone :
        {
            description : 'Without an album, the arrows go back to the video : they skip 5 seconds there. Space plays it without a click, as soon as the viewer has the keyboard.' ,
        } ,
    } ,
} ;

export default mediaViewer ;
