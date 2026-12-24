/**
 * Labels of the lab's demo that cuts a sound.
 */
const audioTrimmer =
{
    fr :
    {
        title    : 'AudioTrimmer' ,
        page     :
        {
            title       : 'Dans la page' ,
            description : 'Un extrait d’un son : les parties enlevées restent visibles, en pâle. Tirez les deux poignées, ou écoutez et appuyez sur « Commencer ici » et « Finir ici ». Les flèches déplacent une poignée d’un dixième de seconde, d’une seconde avec Majuscule. Le fichier d’origine n’est pas touché, et rien n’est encodé à nouveau : la qualité reste la même.' ,
            choose      : 'Choisir un son de votre appareil' ,
            helper      : 'MP4, Ogg, WebM, MP3, WAV, FLAC ou AAC. Rien ne quitte votre appareil.' ,
            cut         : 'Couper' ,
            example     : 'Revenir à l’exemple' ,
            failed      : 'La découpe a échoué : {0}' ,
            result      : 'Le nouveau son, et ce que donne trim()' ,
            empty       : 'Rien n’est encore coupé.' ,
            credit      : 'Son : Big Buck Bunny, © 2008 Blender Foundation, www.bigbuckbunny.org, sous licence Creative Commons Attribution 3.0.' ,
        } ,
        dialog   :
        {
            title       : 'Dans une fenêtre' ,
            description : 'AudioTrimmerModal, avec ses boutons. L’original est gardé avec le début et la fin : la fenêtre se rouvre sur le même extrait.' ,
            open        : 'Couper le son' ,
        } ,
        refused  :
        {
            title       : 'Ce qui n’est pas un son' ,
            description : 'Une vidéo est refusée, avec une phrase qui le dit.' ,
        } ,
    } ,
    en :
    {
        title    : 'AudioTrimmer' ,
        page     :
        {
            title       : 'In the page' ,
            description : 'An extract of a sound : the parts that go stay in sight, dimmed. Drag the two handles, or listen and press « Start here » and « End here ». The arrows move a handle by a tenth of a second, by a second with Shift. The original file is not touched, and nothing is encoded again : the quality stays the same.' ,
            choose      : 'Choose a sound of your device' ,
            helper      : 'MP4, Ogg, WebM, MP3, WAV, FLAC or AAC. Nothing leaves your device.' ,
            cut         : 'Cut' ,
            example     : 'Back to the example' ,
            failed      : 'The cut failed : {0}' ,
            result      : 'The new sound, and what trim() gives' ,
            empty       : 'Nothing is cut yet.' ,
            credit      : 'Sound : Big Buck Bunny, © 2008 Blender Foundation, www.bigbuckbunny.org, under the Creative Commons Attribution 3.0 licence.' ,
        } ,
        dialog   :
        {
            title       : 'In a dialog' ,
            description : 'AudioTrimmerModal, with its buttons. The original is kept with the start and the end : the dialog opens again on the same extract.' ,
            open        : 'Cut the sound' ,
        } ,
        refused  :
        {
            title       : 'What is not a sound' ,
            description : 'A video is refused, with a sentence that says so.' ,
        } ,
    } ,
} ;

export default audioTrimmer ;
