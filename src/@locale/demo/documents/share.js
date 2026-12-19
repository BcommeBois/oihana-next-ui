/**
 * Labels of the file share demo.
 */
const share =
{
    fr :
    {
        title       : 'Envoyer un fichier' ,
        intro       : 'useFileShare envoie le fichier lui-même, pas un lien, par le menu de partage du système (Mail, Messages, AirDrop…). Le navigateur n’ouvre ce menu que juste après un geste du lecteur : le fichier est donc lu d’avance (Préparer — dans une vraie interface, à l’ouverture du menu qui porte l’entrée), et le clic sur Envoyer ne fait que le remettre. À essayer sur un téléphone : beaucoup de navigateurs d’ordinateur n’ont pas ce menu.' ,
        available   : 'Ce navigateur partage des fichiers' ,
        unavailable : 'Ce navigateur ne partage pas de fichiers : l’entrée serait masquée' ,
        pdf         : 'Le PDF d’exemple, derrière un en-tête' ,
        pdfTitle    : 'Document d’exemple' ,
        noteLabel   : 'Une note écrite ici' ,
        noteTitle   : 'Note' ,
        note        : 'Une note écrite dans la page, envoyée comme un fichier texte.' ,
        noteHelp    : 'Modifier le texte oublie le fichier préparé : il faut le préparer de nouveau.' ,
        prepare     : 'Préparer' ,
        prepared    : 'Prêt' ,
        send        : 'Envoyer…' ,
        errors      :
        {
            read    : 'Le fichier n’a pas pu être lu.' ,
            refused : 'Le navigateur refuse de partager ce fichier.' ,
            failed  : 'Le partage a échoué.' ,
        } ,
    } ,
    en :
    {
        title       : 'Send a file' ,
        intro       : 'useFileShare sends the file itself, not a link, through the system\'s share sheet (Mail, Messages, AirDrop…). The browser opens that sheet only right after a gesture of the reader : so the file is read ahead (Prepare — in a real interface, when the menu holding the entry opens), and the click on Send only hands it over. Try it on a phone : many desktop browsers have no such sheet.' ,
        available   : 'This browser shares files' ,
        unavailable : 'This browser does not share files : the entry would be left out' ,
        pdf         : 'The sample PDF, behind a header' ,
        pdfTitle    : 'Sample document' ,
        noteLabel   : 'A note written here' ,
        noteTitle   : 'Note' ,
        note        : 'A note written in the page, sent as a text file.' ,
        noteHelp    : 'Changing the text forgets the prepared file : prepare it again.' ,
        prepare     : 'Prepare' ,
        prepared    : 'Ready' ,
        send        : 'Send…' ,
        errors      :
        {
            read    : 'The file could not be read.' ,
            refused : 'The browser refuses to share this file.' ,
            failed  : 'The share failed.' ,
        } ,
    } ,
} ;

export default share ;
