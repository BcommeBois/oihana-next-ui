const animation =
{
    fr :
    {
        replay : 'Rejouer' ,
        usual  : 'Par défaut' ,
        fade : { title : 'Apparition en fondu (`FadeIn`)' , slow : 'Lente (2 s)' , tween : 'Régulière (`tween`)' } ,

        jump :
        {
            title  : 'Apparition avec un rebond (`Jump`)' ,
            bounce : 'Plus de rebond' ,
            scale  : 'En grandissant' ,
        } ,
        slide : { title : 'Glissement (`SlideDown`, `SlideUp`, `SlideLeft` et `SlideRight`)' } ,

        motion :
        {
            title : 'Au survol et au clic (`Motion`)' ,
            text  : 'Passez la souris sur une carte, puis cliquez.' ,
            grow  : 'Grandit' ,
            turn  : 'Tourne' ,
            float : 'Se soulève' ,
        } ,

        tilt :
        {
            title  : 'Inclinaison sous la souris (`Tilt`)' ,
            usual  : 'Par défaut (15°)' ,
            subtle : 'Légère (8°)' ,
            strong : 'Forte (25°)' ,
        } ,

        stagger :
        {
            title : 'L’un après l’autre (`StaggerList`)' ,
            text  : 'Chaque enfant arrive après le précédent. Aucune boîte n’est ajoutée autour d’eux : les `li` restent ceux de la liste, les étiquettes restent dans les cases de la grille. `stagger` est en millisecondes.' ,
            list  : 'Une liste' ,
            grid  : 'Une grille' ,
            item  : 'Élément {0}' ,
        } ,

        text :
        {
            title      : 'Un texte qui se dévoile (`LetterReveal` et `WordReveal`)' ,
            letters    : 'Lettre par lettre' ,
            letterText : 'Bienvenue sur Oihana Next UI' ,
            words      : 'Mot par mot' ,
            wordText   : 'Des composants modernes pour vos interfaces' ,
        } ,

        scroll :
        {
            title : 'En arrivant à l’écran (`ScrollReveal`)' ,
            text  : 'Faites défiler la page vers le bas pour lancer les animations.' ,
            up    : 'Monte (par défaut)' ,
            left  : 'Vient de la gauche' ,
            right : 'Vient de la droite' ,
            again : 'Rejoue à chaque passage (`once={ false }`)' ,
        } ,
    } ,

    en :
    {
        replay : 'Replay' ,
        usual  : 'By default' ,
        fade : { title : 'Fading in (`FadeIn`)' , slow : 'Slow (2 s)' , tween : 'Steady (`tween`)' } ,
        jump : { title : 'Appearing with a bounce (`Jump`)' , bounce : 'More bounce' , scale : 'Growing' } ,
        slide : { title : 'Sliding (`SlideDown`, `SlideUp`, `SlideLeft` and `SlideRight`)' } ,

        motion :
        {
            title : 'On hover and on click (`Motion`)' ,
            text  : 'Move the mouse over a card, then click.' ,
            grow  : 'Grows' ,
            turn  : 'Turns' ,
            float : 'Rises' ,
        } ,

        tilt :
        {
            title  : 'Leaning under the mouse (`Tilt`)' ,
            usual  : 'By default (15°)' ,
            subtle : 'Light (8°)' ,
            strong : 'Strong (25°)' ,
        } ,

        stagger :
        {
            title : 'One after the other (`StaggerList`)' ,
            text  : 'Each child arrives after the one before it. No box is added around them: the `li` stay those of the list, the badges stay in the cells of the grid. `stagger` is in milliseconds.' ,
            list  : 'A list' ,
            grid  : 'A grid' ,
            item  : 'Item {0}' ,
        } ,

        text :
        {
            title      : 'A text that shows itself (`LetterReveal` and `WordReveal`)' ,
            letters    : 'Letter by letter' ,
            letterText : 'Welcome to Oihana Next UI' ,
            words      : 'Word by word' ,
            wordText   : 'Modern components for your interfaces' ,
        } ,

        scroll :
        {
            title : 'When coming on screen (`ScrollReveal`)' ,
            text  : 'Scroll the page down to start the animations.' ,
            up    : 'Goes up (by default)' ,
            left  : 'Comes from the left' ,
            right : 'Comes from the right' ,
            again : 'Plays again each time (`once={ false }`)' ,
        } ,
    } ,
} ;

export default animation ;
