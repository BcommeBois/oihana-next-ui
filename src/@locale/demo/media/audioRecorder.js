/**
 * Labels of the lab's voice recorder demo.
 */
const audioRecorder =
{
    fr :
    {
        title       : 'AudioRecorder' ,
        description : 'Une note vocale, dans un formulaire. La forme d’onde se dessine pendant qu’on parle : plate pendant trois secondes, une phrase le signale. Une fois terminée, la note se réécoute, se coupe (trim), se refait ou se supprime ; rien ne part tout seul. Refaire garde l’ancienne note tant que la nouvelle n’est pas terminée.' ,
        label       : 'Note vocale' ,
        helper      : 'Cinq minutes au plus. L’enregistrement continue quand on change d’onglet.' ,
        status      : 'Le dernier état reçu par onStatus :' ,
        received    : 'Ce que reçoit onChange' ,
        short       : 'maxDuration={ 10 } : la note se termine toute seule' ,
    } ,
    en :
    {
        title       : 'AudioRecorder' ,
        description : 'A voice note, in a form. The waveform is drawn while one speaks : flat for three seconds, a sentence says so. Once finished, the note is listened to, cut (trim), done again or removed ; nothing leaves by itself. Doing it again keeps the former note until the new one is finished.' ,
        label       : 'Voice note' ,
        helper      : 'Five minutes at most. The recording goes on in another tab.' ,
        status      : 'The last status given to onStatus :' ,
        received    : 'What onChange gets' ,
        short       : 'maxDuration={ 10 } : the note ends by itself' ,
    } ,
} ;

export default audioRecorder ;
