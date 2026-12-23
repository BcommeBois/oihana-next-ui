/**
 * Default copy of the reader of texts (`TextViewer`). `{0}` is a weight in
 * `truncated`, and a number of lines in `truncatedRows`.
 */
const textViewer =
{
    fr :
    {
        copied        : 'Copié' ,
        copy          : 'Copier' ,
        download      : 'Télécharger' ,
        empty         : 'Ce fichier est vide.' ,
        failed        : 'Ce fichier n’a pas pu être lu.' ,
        line          : 'Ligne' ,
        noFile        : 'Aucun fichier' ,
        plain         : 'Texte brut' ,
        region        : 'Texte' ,
        toolbar       : 'Outils du texte' ,
        truncated     : 'Ce fichier est long : seul son début est affiché ({0}). Téléchargez-le pour tout lire.' ,
        truncatedRows : 'Seules les {0} premières lignes sont affichées. Téléchargez le fichier pour tout lire.' ,
        wrap          : 'Retour à la ligne' ,
    } ,
    en :
    {
        copied        : 'Copied' ,
        copy          : 'Copy' ,
        download      : 'Download' ,
        empty         : 'This file is empty.' ,
        failed        : 'This file could not be read.' ,
        line          : 'Line' ,
        noFile        : 'No file' ,
        plain         : 'Plain text' ,
        region        : 'Text' ,
        toolbar       : 'Text tools' ,
        truncated     : 'This file is long : only its beginning is shown ({0}). Download it to read the rest.' ,
        truncatedRows : 'Only the first {0} lines are shown. Download the file to read the rest.' ,
        wrap          : 'Wrap the lines' ,
    } ,
} ;

export default textViewer ;
