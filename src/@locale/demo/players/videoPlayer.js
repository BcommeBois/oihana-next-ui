/**
 * Labels of the lab's video player demo.
 *
 * `film` names the video for a screen reader. The credit is the one its licence
 * asks for, and is the same in every language : it stays in the demo.
 */
const videoPlayer =
{
    fr :
    {
        title : 'VideoPlayer' ,

        film : 'Big Buck Bunny, la bande-annonce' ,

        sections :
        {
            full     : 'Avec une affiche et des sous-titres' ,
            bare     : 'Sans affiche' ,
            narrow   : 'Dans une colonne étroite' ,
            error    : 'Un fichier qui ne se lit pas' ,
            assembly : 'Un assemblage à soi' ,
        } ,

        full :
        {
            description : 'Un clic lance ou met en pause, un double clic passe en plein écran ; au doigt, une tape montre ou cache les commandes. Elles s’effacent après trois secondes de lecture sans geste.' ,
            download    : 'Télécharger' ,
            keys        : 'Au clavier, une fois dans le lecteur :' ,
            shortcuts   :
            {
                play       : 'Lecture' ,
                skip       : '5 secondes' ,
                jump       : '10 secondes' ,
                volume     : 'Volume' ,
                mute       : 'Son' ,
                fullscreen : 'Plein écran' ,
                captions   : 'Sous-titres' ,
                tenths     : 'Aller à un dixième' ,
            } ,
        } ,

        bare :
        {
            description : 'Le lecteur montre l’image où la vidéo commence : ici, à neuf secondes. Il est aussi sans le choix de la vitesse ni l’image dans l’image.' ,
        } ,

        narrow :
        {
            description : 'Le curseur de volume s’efface sous une certaine largeur du lecteur, pas de l’écran ; le bouton qui coupe le son reste.' ,
        } ,

        error :
        {
            description : 'Le message prend la place de l’image, avec un bouton pour réessayer et les actions de l’application.' ,
        } ,

        assembly :
        {
            description : 'Le hook et deux commandes suffisent : la barre de temps et le bouton de lecture, sous l’image plutôt que dessus.' ,
        } ,
    } ,
    en :
    {
        title : 'VideoPlayer' ,

        film : 'Big Buck Bunny, the trailer' ,

        sections :
        {
            full     : 'With a poster and captions' ,
            bare     : 'Without a poster' ,
            narrow   : 'In a narrow column' ,
            error    : 'A file that cannot be played' ,
            assembly : 'An assembly of your own' ,
        } ,

        full :
        {
            description : 'A click plays or pauses, a double click goes full screen ; with a finger, a tap shows or hides the controls. They fade after three seconds of playing without a gesture.' ,
            download    : 'Download' ,
            keys        : 'With the keyboard, once in the player :' ,
            shortcuts   :
            {
                play       : 'Play' ,
                skip       : '5 seconds' ,
                jump       : '10 seconds' ,
                volume     : 'Volume' ,
                mute       : 'Sound' ,
                fullscreen : 'Full screen' ,
                captions   : 'Captions' ,
                tenths     : 'Go to a tenth' ,
            } ,
        } ,

        bare :
        {
            description : 'The player shows the image where the video starts : here, at nine seconds. It is also without the choice of the speed nor the picture in picture.' ,
        } ,

        narrow :
        {
            description : 'The volume slider goes away below a width of the player, not of the screen ; the button that mutes stays.' ,
        } ,

        error :
        {
            description : 'The message takes the place of the image, with a button to try again and the actions of the application.' ,
        } ,

        assembly :
        {
            description : 'The hook and two controls are enough : the time bar and the play button, under the image rather than on it.' ,
        } ,
    } ,
} ;

export default videoPlayer ;
