const toast =
{
    fr :
    {
        levels :
        {
            title   : 'Les niveaux' ,
            error   : 'Une erreur est survenue.' ,
            info    : 'Une information importante.' ,
            success : 'L’opération a réussi.' ,
            warning : 'Vérifiez vos données.' ,
        } ,
        names : { error : 'Erreur' , info : 'Information' , success : 'Succès' , warning : 'Attention' } ,

        options :
        {
            title          : 'Les options' ,
            plain          : 'Sans icône (`showIcon`)' ,
            plainText      : 'Un message sans icône' ,
            persistent     : 'Sans bouton pour fermer (`showCloseButton`)' ,
            persistentText : 'Un message sans bouton pour fermer' ,
            html           : 'Avec du HTML (`html`)' ,
            htmlText       : 'Un message avec des mots <strong>en gras</strong> et <em>en italique</em>' ,
            alert          : 'Une majuscule au début (`alert`)' ,
            alertText      : 'ce message commence sans majuscule dans le code' ,
            frame          : 'Une ombre plus forte (`className`)' ,
            frameText      : 'Un message avec une ombre plus forte' ,
            content        : 'Un texte plus grand (`contentClassName`)' ,
            contentText    : 'Un message en grand' ,
            delay          : 'Dix secondes (`delay`)' ,
            delayText      : 'Ce message reste dix secondes' ,
        } ,

        action :
        {
            title  : 'Un bouton (`action`)' ,
            text   : 'Le message reste huit secondes. Le temps s’arrête tant que le pointeur est dessus.' ,
            open   : 'Afficher un message avec un bouton' ,
            ready  : 'Le fichier est prêt.' ,
            label  : 'Ouvrir' ,
            opened : 'Le fichier est ouvert.' ,
        } ,

        undo :
        {
            title   : 'Annuler ce qui vient d’être fait (`useUndo`)' ,
            text    : 'Retirez des fruits, puis annulez avec le bouton du message ou avec **{0}**. Dans le champ, le raccourci reste celui du champ.' ,
            items   : [ 'Abricot' , 'Banane' , 'Cerise' , 'Figue' , 'Mangue' ] ,
            remove  : 'Retirer {0}' ,
            removed : '« {0} » retiré' ,
            empty   : 'La liste est vide.' ,
            field   : 'Un champ de texte' ,
        } ,

        several :
        {
            title   : 'Plusieurs messages' ,
            row     : 'L’un après l’autre' ,
            once    : 'En même temps' ,
            mixed   : 'De chaque niveau' ,
            message : 'Message n° {0}' ,
        } ,

        long :
        {
            title       : 'Un message long' ,
            text        : 'Un texte long' ,
            message     : 'Ce message est assez long pour prendre plusieurs lignes. Il passe à la ligne tout seul et reste facile à lire, même sur un petit écran.' ,
            html        : 'Des paragraphes et une liste' ,
            htmlMessage : '<p>Un message avec <strong>une mise en forme</strong>.</p><ul><li>Premier point</li><li>Second point</li></ul>' ,
        } ,
    } ,

    en :
    {
        levels :
        {
            title   : 'The levels' ,
            error   : 'An error occurred.' ,
            info    : 'An important piece of information.' ,
            success : 'The operation worked.' ,
            warning : 'Check your data.' ,
        } ,
        names : { error : 'Error' , info : 'Information' , success : 'Success' , warning : 'Warning' } ,

        options :
        {
            title          : 'The options' ,
            plain          : 'Without an icon (`showIcon`)' ,
            plainText      : 'A message without an icon' ,
            persistent     : 'Without a button to close (`showCloseButton`)' ,
            persistentText : 'A message without a button to close' ,
            html           : 'With HTML (`html`)' ,
            htmlText       : 'A message with words <strong>in bold</strong> and <em>in italics</em>' ,
            alert          : 'A capital at the start (`alert`)' ,
            alertText      : 'this message starts without a capital in the code' ,
            frame          : 'A stronger shadow (`className`)' ,
            frameText      : 'A message with a stronger shadow' ,
            content        : 'A larger text (`contentClassName`)' ,
            contentText    : 'A message in large' ,
            delay          : 'Ten seconds (`delay`)' ,
            delayText      : 'This message stays ten seconds' ,
        } ,

        action :
        {
            title  : 'A button (`action`)' ,
            text   : 'The message stays eight seconds. The time stops while the pointer is on it.' ,
            open   : 'Show a message with a button' ,
            ready  : 'The file is ready.' ,
            label  : 'Open' ,
            opened : 'The file is open.' ,
        } ,

        undo :
        {
            title   : 'Take back what was just done (`useUndo`)' ,
            text    : 'Remove some fruits, then undo with the button of the message or with **{0}**. In the field, the shortcut stays the one of the field.' ,
            items   : [ 'Apricot' , 'Banana' , 'Cherry' , 'Fig' , 'Mango' ] ,
            remove  : 'Remove {0}' ,
            removed : '“{0}” removed' ,
            empty   : 'The list is empty.' ,
            field   : 'A text field' ,
        } ,

        several :
        {
            title   : 'Several messages' ,
            row     : 'One after the other' ,
            once    : 'At the same time' ,
            mixed   : 'One of each level' ,
            message : 'Message no. {0}' ,
        } ,

        long :
        {
            title       : 'A long message' ,
            text        : 'A long text' ,
            message     : 'This message is long enough to take several lines. It goes to the next line on its own and stays easy to read, even on a small screen.' ,
            html        : 'Paragraphs and a list' ,
            htmlMessage : '<p>A message with <strong>some formatting</strong>.</p><ul><li>First point</li><li>Second point</li></ul>' ,
        } ,
    } ,
} ;

export default toast ;
