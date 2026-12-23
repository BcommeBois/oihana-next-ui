/**
 * Labels of the lab's audio player demo.
 *
 * The credit is the one its licence asks for, and is the same in every
 * language : it stays in the demo.
 */
const audioPlayer =
{
    fr :
    {
        title : 'AudioPlayer' ,

        sound       : 'Big Buck Bunny, le son de la bande-annonce' ,
        soundDetail : 'Musique et bruitages' ,

        sections :
        {
            full     : 'Avec une image et une description' ,
            waveform : 'La forme d’onde' ,
            bare     : 'Sans titre' ,
            compact  : 'Dans une liste' ,
            error    : 'Un fichier qui ne se lit pas' ,
            free     : 'En même temps qu’un autre' ,
        } ,

        full :
        {
            description : 'Le volume choisi est retenu sur l’appareil, et partagé avec le lecteur vidéo.' ,
            download    : 'Télécharger' ,
            keys        : 'Au clavier, une fois dans le lecteur :' ,
            shortcuts   :
            {
                play   : 'Lecture' ,
                skip   : '5 secondes' ,
                jump   : '10 secondes' ,
                volume : 'Volume' ,
                mute   : 'Son' ,
                tenths : 'Aller à un dixième' ,
            } ,
        } ,

        waveform :
        {
            description : 'Des barres à la place de la barre de temps, hautes quand le son est fort. Un clic ou un glissement va à cet endroit.' ,
            given       : 'Fournie par l’application, avec peaks' ,
            read        : 'Calculée par le navigateur à la première lecture, avec waveform' ,
            row         : 'Sur une ligne' ,
        } ,

        bare :
        {
            description : 'Les commandes seules, sans le choix de la vitesse.' ,
        } ,

        compact :
        {
            description : 'Rien n’est chargé avant la première lecture : la durée affichée vient de l’application. Le bouton du son n’apparaît que si le son est coupé.' ,
            rows        :
            [
                'Le début' ,
                'Le milieu' ,
                'La fin' ,
            ] ,
        } ,

        error :
        {
            description : 'Le message prend la place des commandes, avec un bouton pour réessayer et les actions de l’application.' ,
        } ,

        free :
        {
            description : 'Avec exclusive={ false }, ce lecteur ne met pas les autres en pause, et les autres ne l’arrêtent pas.' ,
        } ,
    } ,
    en :
    {
        title : 'AudioPlayer' ,

        sound       : 'Big Buck Bunny, the sound of the trailer' ,
        soundDetail : 'Music and sound effects' ,

        sections :
        {
            full     : 'With an image and a description' ,
            waveform : 'The waveform' ,
            bare     : 'Without a title' ,
            compact  : 'In a list' ,
            error    : 'A file that cannot be played' ,
            free     : 'At the same time as another' ,
        } ,

        full :
        {
            description : 'The volume chosen is kept on the device, and shared with the video player.' ,
            download    : 'Download' ,
            keys        : 'With the keyboard, once in the player :' ,
            shortcuts   :
            {
                play   : 'Play' ,
                skip   : '5 seconds' ,
                jump   : '10 seconds' ,
                volume : 'Volume' ,
                mute   : 'Sound' ,
                tenths : 'Go to a tenth' ,
            } ,
        } ,

        waveform :
        {
            description : 'Bars in place of the time bar, high where the sound is loud. A click or a drag goes there.' ,
            given       : 'Given by the application, with peaks' ,
            read        : 'Worked out by the browser at the first play, with waveform' ,
            row         : 'In one row' ,
        } ,

        bare :
        {
            description : 'The controls alone, without the choice of the speed.' ,
        } ,

        compact :
        {
            description : 'Nothing is loaded before the first play : the duration shown comes from the application. The sound button only appears when the sound is muted.' ,
            rows        :
            [
                'The beginning' ,
                'The middle' ,
                'The end' ,
            ] ,
        } ,

        error :
        {
            description : 'The message takes the place of the controls, with a button to try again and the actions of the application.' ,
        } ,

        free :
        {
            description : 'With exclusive={ false }, this player does not pause the others, and the others do not stop it.' ,
        } ,
    } ,
} ;

export default audioPlayer ;
