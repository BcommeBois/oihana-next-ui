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
            full          : 'Avec une affiche et des sous-titres' ,
            bare          : 'Sans affiche' ,
            known         : 'Une durée déjà connue' ,
            resume        : 'Reprendre là où on s’était arrêté' ,
            narrow        : 'Dans une colonne étroite' ,
            error         : 'Un fichier qui ne se lit pas' ,
            assembly      : 'Un assemblage à soi' ,
            presentations : 'Trois présentations' ,
            background    : 'En fond de page' ,
        } ,

        full :
        {
            description : 'Un clic lance ou met en pause, un double clic passe en plein écran ; au doigt, une tape montre ou cache les commandes, et deux tapes à gauche ou à droite de l’image reculent ou avancent de 10 secondes. Les commandes s’effacent après trois secondes de lecture sans geste.' ,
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

        known :
        {
            description : 'Avec duration et preload="none", la durée s’affiche et la barre de temps fonctionne avant la lecture, sans rien demander au serveur. Déplacez la barre, puis lancez la vidéo : elle part de là.' ,
        } ,

        resume :
        {
            description : 'Mettez en pause vers quinze secondes, puis rechargez la page : la vidéo attend au même endroit. Rien n’est retenu dans les dix premières secondes ni dans les dix dernières. La position reste sur l’appareil.' ,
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

        presentations :
        {
            description : 'Le même lecteur dans une boîte de dialogue : au centre de l’écran, en panneau sur le côté, ou sur toute la fenêtre. La vidéo n’est demandée qu’à l’ouverture, et s’arrête à la fermeture. Échap ferme d’abord le menu ouvert, puis la boîte.' ,
            fullscreen  : 'Plein écran' ,
            modal       : 'Au centre' ,
            panel       : 'En panneau' ,
        } ,

        background :
        {
            description : 'La vidéo est muette et recommence à la fin. Elle ne démarre pas si l’appareil demande moins d’animations. Le bouton dans le coin la met en pause.' ,
            heading     : 'Un gros lapin' ,
            text        : 'Et trois rongeurs qui auraient dû se méfier.' ,
        } ,
    } ,
    en :
    {
        title : 'VideoPlayer' ,

        film : 'Big Buck Bunny, the trailer' ,

        sections :
        {
            full          : 'With a poster and captions' ,
            bare          : 'Without a poster' ,
            known         : 'A length already known' ,
            resume        : 'Starting again where it was left' ,
            narrow        : 'In a narrow column' ,
            error         : 'A file that cannot be played' ,
            assembly      : 'An assembly of your own' ,
            presentations : 'Three presentations' ,
            background    : 'Behind a page' ,
        } ,

        full :
        {
            description : 'A click plays or pauses, a double click goes full screen ; with a finger, a tap shows or hides the controls, and two taps on the left or the right of the image go back or forward 10 seconds. The controls fade after three seconds of playing without a gesture.' ,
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

        known :
        {
            description : 'With duration and preload="none", the length shows and the time bar works before the video plays, and nothing is asked of the server. Move the bar, then play : it starts from there.' ,
        } ,

        resume :
        {
            description : 'Pause around fifteen seconds, then reload the page : the video waits at the same place. Nothing is kept in the first ten seconds nor in the last ten. The position stays on the device.' ,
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

        presentations :
        {
            description : 'The same player in a dialog : in the middle of the screen, as a panel on the side, or over the whole window. The video is only asked for when it opens, and stops when it closes. Escape closes the open menu first, then the dialog.' ,
            fullscreen  : 'Full screen' ,
            modal       : 'Centred' ,
            panel       : 'As a panel' ,
        } ,

        background :
        {
            description : 'The video is silent and starts again at the end. It does not start when the device asks for less motion. The button in the corner pauses it.' ,
            heading     : 'One big rabbit' ,
            text        : 'And three rodents who should have known better.' ,
        } ,
    } ,
} ;

export default videoPlayer ;
