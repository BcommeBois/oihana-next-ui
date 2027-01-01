/**
 * Labels of the text viewer demo.
 */
const text =
{
    fr :
    {
        title   : 'Lire un fichier texte' ,
        intro   : 'TextViewer met en forme un Markdown, montre un CSV en tableau et un JSON en couleurs ; tout autre texte est montré tel quel. Le premier bouton revient au texte brut. La taille et le contraste ne changent que le texte (showTextSize, showContrast).' ,
        choice  : 'Le fichier' ,
        samples :
        {
            csv      : 'CSV' ,
            json     : 'JSON' ,
            log      : 'Journal' ,
            long     : 'CSV long' ,
            markdown : 'Markdown' ,
        } ,
        notes :
        {
            csv      : 'Enregistré comme le fait Excel sous Windows : des points-virgules, et des accents dans un autre encodage. La première ligne reste en vue.' ,
            json     : 'Seule la présentation change : un très grand nombre garde tous ses chiffres.' ,
            log      : 'Tel quel. Le premier bouton coupe les longues lignes, ou les laisse filer.' ,
            long     : 'Cinq mille lignes : les mille premières sont montrées, et c’est écrit.' ,
            markdown : 'Le HTML du fichier est ignoré et ses images sont des liens : lire un fichier reçu ne prévient personne.' ,
        } ,
        dropped :
        {
            title  : 'Un fichier de votre ordinateur' ,
            text   : 'Il est lu dans la page, sans être envoyé.' ,
            label  : 'Déposer un fichier texte' ,
            helper : 'Markdown, CSV, JSON, journal, XML…' ,
        } ,
    } ,
    en :
    {
        title   : 'Reading a text file' ,
        intro   : 'TextViewer lays out a Markdown, shows a CSV as a table and a JSON in colours ; any other text is shown as it is. The first button goes back to the plain text. The size and the contrast change the text alone (showTextSize, showContrast).' ,
        choice  : 'The file' ,
        samples :
        {
            csv      : 'CSV' ,
            json     : 'JSON' ,
            log      : 'Log' ,
            long     : 'Long CSV' ,
            markdown : 'Markdown' ,
        } ,
        notes :
        {
            csv      : 'Saved the way Excel does on Windows : semicolons, and accents in another encoding. The first line stays in sight.' ,
            json     : 'Only the layout changes : a very large number keeps all its digits.' ,
            log      : 'As it is. The first button wraps the long lines, or lets them run.' ,
            long     : 'Five thousand lines : the first thousand are shown, and it is said.' ,
            markdown : 'The HTML of the file is left out and its images are links : reading a file somebody sent tells nobody.' ,
        } ,
        dropped :
        {
            title  : 'A file from your computer' ,
            text   : 'It is read in the page, and sent nowhere.' ,
            label  : 'Drop a text file' ,
            helper : 'Markdown, CSV, JSON, log, XML…' ,
        } ,
    } ,
} ;

export default text ;
