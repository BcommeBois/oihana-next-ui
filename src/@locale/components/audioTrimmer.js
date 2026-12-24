/**
 * Default copy of `AudioTrimmer` and `AudioTrimmerModal`.
 *
 * `extract` takes the length of the extract and the one of the sound (`{0}`, `{1}`) ;
 * the keys of `errors` are the reasons of a `SoundTrimError`.
 */
const audioTrimmer =
{
    fr :
    {
        cancel    : 'Annuler' ,
        end       : 'Fin' ,
        endHere   : 'Finir ici' ,
        errors    :
        {
            address : 'Ce son n’a pas pu être récupéré, ou son serveur ne permet pas à cette page de s’en servir.' ,
            decode  : 'Ce navigateur ne sait pas lire ce son.' ,
            engine  : 'L’outil qui coupe les sons n’a pas pu être chargé.' ,
            format  : 'Seul un son peut être coupé ici : MP4, Ogg, WebM, MP3, WAV, FLAC ou AAC.' ,
            range   : 'Cet extrait est trop court.' ,
        } ,
        extract   : 'Extrait : {0} sur {1}' ,
        listen    : 'Écouter l’extrait' ,
        pause     : 'Pause' ,
        region    : 'Couper le son' ,
        reset     : 'Tout le son' ,
        start     : 'Début' ,
        startHere : 'Commencer ici' ,
        title     : 'Couper le son' ,
        trim      : 'Couper' ,
        trimming  : 'Découpe…' ,
    } ,
    en :
    {
        cancel    : 'Cancel' ,
        end       : 'End' ,
        endHere   : 'End here' ,
        errors    :
        {
            address : 'This sound could not be fetched, or its server does not allow this page to use it.' ,
            decode  : 'This browser cannot read the sound.' ,
            engine  : 'The tool that cuts a sound could not be loaded.' ,
            format  : 'Only a sound can be cut here : MP4, Ogg, WebM, MP3, WAV, FLAC or AAC.' ,
            range   : 'This extract is too short.' ,
        } ,
        extract   : 'Extract : {0} of {1}' ,
        listen    : 'Listen to the extract' ,
        pause     : 'Pause' ,
        region    : 'Cut the sound' ,
        reset     : 'The whole sound' ,
        start     : 'Start' ,
        startHere : 'Start here' ,
        title     : 'Cut the sound' ,
        trim      : 'Cut' ,
        trimming  : 'Cutting…' ,
    } ,
} ;

export default audioTrimmer ;
