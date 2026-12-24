const filePreparation =
{
    fr :
    {
        title : 'Connaître et voir un fichier avant de l’envoyer' ,
        intro : 'readMediaInfo lit sur l’appareil la durée d’une vidéo ou d’un son, ses dimensions, une image de la vidéo ou de la première page d’un PDF, et la forme d’onde. Un appui sur un fichier de la liste l’ouvre dans la visionneuse, et un son se coupe (trim). Rien n’est envoyé pour cela.' ,

        files :
        {
            label   : 'Vidéos, sons, images et PDF' ,
            helper  : 'Tout type, autant de fichiers que voulu' ,
            samples : 'Prendre les exemples' ,
            clear   : 'Vider' ,
            found   : 'Ce qui a été lu' ,
            empty   : 'rien pour l’instant' ,
            peaks   : '{0} valeurs' ,
        } ,

        captions :
        {
            title  : 'Des sous-titres .srt' ,
            intro  : 'Un navigateur ne lit que le format WebVTT. toVttFile convertit un fichier .srt, garde le gras, l’italique et le souligné, et lit les accents d’un ancien fichier Windows.' ,
            label  : 'Sous-titres' ,
            helper : 'Un fichier .srt ou .vtt' ,
            sample : 'Prendre l’exemple' ,
            none   : 'Aucun sous-titre lisible dans « {0} ».' ,
        } ,
    } ,

    en :
    {
        title : 'Know and see a file before it is sent' ,
        intro : 'readMediaInfo reads on the device the length of a video or of a sound, its size, an image of the video or of the first page of a PDF, and the waveform. Press a file of the list to open it in the viewer ; a sound can be cut (trim). Nothing is sent for that.' ,

        files :
        {
            label   : 'Videos, sounds, images and PDF' ,
            helper  : 'Any type, as many files as wanted' ,
            samples : 'Take the examples' ,
            clear   : 'Empty' ,
            found   : 'What was read' ,
            empty   : 'nothing yet' ,
            peaks   : '{0} values' ,
        } ,

        captions :
        {
            title  : '.srt captions' ,
            intro  : 'A browser only reads the WebVTT format. toVttFile converts an .srt file, keeps bold, italic and underline, and reads the accents of an old Windows file.' ,
            label  : 'Captions' ,
            helper : 'One .srt or .vtt file' ,
            sample : 'Take the example' ,
            none   : 'No readable caption in “{0}”.' ,
        } ,
    } ,
} ;

export default filePreparation ;
