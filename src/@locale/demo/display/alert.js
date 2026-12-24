const alert =
{
    fr :
    {
        levels :
        {
            title   : 'Les niveaux (`level`)' ,
            text    : 'Le niveau donne le sens : il choisit l’icône et la couleur.' ,
            error   : 'L’enregistrement a échoué.' ,
            info    : 'Votre session se termine dans 15 minutes.' ,
            success : 'Les modifications sont enregistrées.' ,
            warning : 'L’espace de stockage est presque plein.' ,
            reset   : 'Remettre les alertes' ,
        } ,

        colors :
        {
            title : 'Les couleurs (`color`)' ,
            text  : '`color` change la couleur sans changer le sens.' ,
            mixed : 'Le niveau `info` garde son icône, avec la couleur `primary`.' ,
        } ,
        styles : { title : 'Les styles (`style`)' , close : 'La croix suit la couleur du texte.' } ,

        direction :
        {
            title      : 'Le sens (`direction`)' ,
            see        : 'Voir' ,
            vertical   : 'Le texte passe sous l’icône.' ,
            horizontal : 'Tout reste sur une ligne, même sur un petit écran.' ,
        } ,

        align :
        {
            title  : 'L’alignement (`align`)' ,
            center : 'Par défaut, l’icône et la croix sont au milieu de la hauteur. Avec un texte sur plusieurs lignes, elles se retrouvent loin de la première phrase. Relisez ce message avant d’envoyer le document.' ,
            start  : 'Avec `align="start"`, l’icône et la croix sont sur la première ligne, là où la lecture commence. Relisez ce message avant d’envoyer le document.' ,
        } ,

        free :
        {
            title   : 'Une couleur libre (`containerStyle`)' ,
            text    : 'La variable CSS `--alert-color` accepte n’importe quelle couleur.' ,
            solid   : 'Un violet plein : choisissez aussi la couleur du texte.' ,
            soft    : 'Le même violet en `soft` : le fond, la bordure et le texte suivent.' ,
            outline : 'Une couleur `oklch` en `outline`.' ,
        } ,

        options :
        {
            title      : 'Les options' ,
            persistent : 'Sans bouton pour fermer (`showCloseButton={ false }`)' ,
            plain      : 'Sans icône (`showIcon={ false }`)' ,
            html       : 'Un contenu <strong>HTML</strong> avec un <a href="#" class="underline">lien</a>' ,
            action     : 'Une action à la place de la croix (`option`)' ,
            retry      : 'Réessayer' ,
        } ,

        long :
        {
            title : 'Un texte long' ,
            text  : 'Ce message est assez long pour passer à la ligne. L’icône reste à gauche, les boutons restent à droite, et le texte garde de l’espace autour de lui. Il reste facile à lire sur un petit écran.' ,
            list  : '<ul><li>Premier point vérifié</li><li>Second point vérifié</li></ul>' ,
        } ,
    } ,

    en :
    {
        levels :
        {
            title   : 'The levels (`level`)' ,
            text    : 'The level gives the meaning: it chooses the icon and the colour.' ,
            error   : 'The save failed.' ,
            info    : 'Your session ends in 15 minutes.' ,
            success : 'The changes are saved.' ,
            warning : 'The storage space is almost full.' ,
            reset   : 'Put the alerts back' ,
        } ,

        colors :
        {
            title : 'The colours (`color`)' ,
            text  : '`color` changes the colour without changing the meaning.' ,
            mixed : 'The `info` level keeps its icon, with the `primary` colour.' ,
        } ,
        styles : { title : 'The styles (`style`)' , close : 'The cross follows the colour of the text.' } ,

        direction :
        {
            title      : 'The direction (`direction`)' ,
            see        : 'View' ,
            vertical   : 'The text goes under the icon.' ,
            horizontal : 'Everything stays on one line, even on a small screen.' ,
        } ,

        align :
        {
            title  : 'The alignment (`align`)' ,
            center : 'By default, the icon and the cross are in the middle of the height. With a text on several lines, they end up far from the first sentence. Read this message again before you send the document.' ,
            start  : 'With `align="start"`, the icon and the cross are on the first line, where the reading starts. Read this message again before you send the document.' ,
        } ,

        free :
        {
            title   : 'A free colour (`containerStyle`)' ,
            text    : 'The CSS variable `--alert-color` takes any colour.' ,
            solid   : 'A solid violet: choose the colour of the text as well.' ,
            soft    : 'The same violet in `soft`: the background, the border and the text follow.' ,
            outline : 'An `oklch` colour in `outline`.' ,
        } ,

        options :
        {
            title      : 'The options' ,
            persistent : 'Without a button to close (`showCloseButton={ false }`)' ,
            plain      : 'Without an icon (`showIcon={ false }`)' ,
            html       : 'An <strong>HTML</strong> content with a <a href="#" class="underline">link</a>' ,
            action     : 'An action in place of the cross (`option`)' ,
            retry      : 'Try again' ,
        } ,

        long :
        {
            title : 'A long text' ,
            text  : 'This message is long enough to go to the next line. The icon stays on the left, the buttons stay on the right, and the text keeps some space around it. It stays easy to read on a small screen.' ,
            list  : '<ul><li>First point checked</li><li>Second point checked</li></ul>' ,
        } ,
    } ,
} ;

export default alert ;
