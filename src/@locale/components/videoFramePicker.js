/**
 * Default copy of `VideoFramePicker`.
 *
 * `position` takes the instant and the length of the video (`{0}`, `{1}`), `frame` the
 * instant of a proposed image.
 */
const videoFramePicker =
{
    fr :
    {
        back       : 'Reculer d’un dixième de seconde' ,
        forward    : 'Avancer d’un dixième de seconde' ,
        frame      : 'Image à {0}' ,
        loading    : 'Ouverture de la vidéo' ,
        moment     : 'Moment' ,
        position   : '{0} sur {1}' ,
        proposed   : 'Images proposées' ,
        region     : 'Choisir une image de la vidéo' ,
        unreadable : 'Cette vidéo ne peut pas être lue ici.' ,
    } ,
    en :
    {
        back       : 'A tenth of a second back' ,
        forward    : 'A tenth of a second forward' ,
        frame      : 'Image at {0}' ,
        loading    : 'Opening the video' ,
        moment     : 'Moment' ,
        position   : '{0} of {1}' ,
        proposed   : 'Proposed images' ,
        region     : 'Choose an image of the video' ,
        unreadable : 'This video cannot be read here.' ,
    } ,
} ;

export default videoFramePicker ;
