/**
 * Labels of the lab's demo that chooses an image of a video.
 */
const videoFramePicker =
{
    fr :
    {
        title    : 'VideoFramePicker' ,
        page     :
        {
            title       : 'Choisir une image' ,
            description : 'L’image qui représente une vidéo : appuyez sur une image proposée, ou tirez le curseur et lâchez-le. Les flèches avancent d’un dixième de seconde, d’une seconde avec Majuscule. Rien n’est choisi au départ, et l’image rendue est celle que l’on voit, entière.' ,
            choose      : 'Choisir une vidéo de votre appareil' ,
            helper      : 'Horizontale, verticale, courte… Rien ne quitte votre appareil.' ,
            example     : 'Revenir à l’exemple' ,
            save        : 'Enregistrer' ,
            status      : 'onStatus : {0}' ,
            result      : 'L’image choisie, et ce que donne onChange' ,
            empty       : 'Rien n’est encore choisi.' ,
            alt         : 'L’image choisie' ,
            saved       : 'Image gardée : {0}' ,
            credit      : 'Vidéo : Big Buck Bunny, © 2008 Blender Foundation, www.bigbuckbunny.org, sous licence Creative Commons Attribution 3.0.' ,
        } ,
        narrow   :
        {
            title       : 'Étroit, et rouvert au même endroit' ,
            description : 'Dans 340 pixels, les images passent sur deux lignes. Avec defaultValue, le choix d’avant est montré, et onChange ne dit rien.' ,
        } ,
        states   :
        {
            title       : 'Éteint, et illisible' ,
            description : 'Avec disabled, on regarde sans choisir. Une adresse qui ne répond pas le dit, et onStatus donne « unreadable ».' ,
        } ,
        frames   :
        {
            title       : 'Sans le composant' ,
            description : 'readVideoFrames ouvre la vidéo une fois et donne les images une par une.' ,
            read        : 'Lire six images' ,
            stop        : 'Arrêter' ,
            took        : '{0} images en {1} s' ,
            failed      : 'La lecture a échoué : {0}' ,
        } ,
    } ,
    en :
    {
        title    : 'VideoFramePicker' ,
        page     :
        {
            title       : 'Choosing an image' ,
            description : 'The image that stands for a video : press a proposed one, or drag the slider and let it go. The arrows move by a tenth of a second, by a second with Shift. Nothing is chosen at first, and the image given is the one on the screen, whole.' ,
            choose      : 'Choose a video of your device' ,
            helper      : 'Wide, upright, short… Nothing leaves your device.' ,
            example     : 'Back to the example' ,
            save        : 'Save' ,
            status      : 'onStatus : {0}' ,
            result      : 'The image chosen, and what onChange gives' ,
            empty       : 'Nothing is chosen yet.' ,
            alt         : 'The image chosen' ,
            saved       : 'Image kept : {0}' ,
            credit      : 'Video : Big Buck Bunny, © 2008 Blender Foundation, www.bigbuckbunny.org, under the Creative Commons Attribution 3.0 licence.' ,
        } ,
        narrow   :
        {
            title       : 'Narrow, and opened again at the same instant' ,
            description : 'Within 340 pixels, the images take two lines. With defaultValue, the choice of before is shown, and onChange says nothing.' ,
        } ,
        states   :
        {
            title       : 'Off, and unreadable' ,
            description : 'With disabled, one looks without choosing. An address that does not answer says so, and onStatus gives « unreadable ».' ,
        } ,
        frames   :
        {
            title       : 'Without the component' ,
            description : 'readVideoFrames opens the video once and gives the images one by one.' ,
            read        : 'Read six images' ,
            stop        : 'Stop' ,
            took        : '{0} images in {1} s' ,
            failed      : 'The reading failed : {0}' ,
        } ,
    } ,
} ;

export default videoFramePicker ;
