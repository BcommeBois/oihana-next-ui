const segmented =
{
    fr :
    {
        title  : 'Choix par segments (`SegmentedControl`)' ,
        text   : 'Quelques boutons collés pour changer la façon de lire un même contenu. Ce ne sont pas des onglets : aucun panneau ne change. Chaque bouton porte `aria-pressed`, pour que le choix soit annoncé à qui ne voit pas la couleur.' ,
        chosen : 'Choix : {0}' ,

        two :
        {
            title      : 'Deux choix' ,
            label      : 'Lecture de la comparaison' ,
            cumulative : 'Cumul' ,
            monthly    : 'Par mois' ,
        } ,
        sizes  : 'Trois choix, et les tailles (`size`)' ,
        scales : { day : 'Jour' , week : 'Semaine' , month : 'Mois' } ,
        colors : 'La couleur du choix (`activeColor`)' ,

        icons :
        {
            title : 'Des icônes seules' ,
            text  : 'Un segment sans texte prend son nom dans `title` : il s’affiche au survol et il est annoncé par les lecteurs d’écran.' ,
        } ,

        disabled :
        {
            title    : 'Un choix visible, mais indisponible (`disabled`)' ,
            all      : 'Tout' ,
            mine     : 'Les miens' ,
            archived : 'Archivés' ,
        } ,

        empty :
        {
            title : 'Aucun choix' ,
            text  : 'Avec une liste vide, rien n’est dessiné : il n’y a pas de groupe sous cette ligne.' ,
        } ,
    } ,

    en :
    {
        title  : 'Segmented control (`SegmentedControl`)' ,
        text   : 'A few joined buttons that change how the same content is read. They are not tabs: no panel changes. Each button carries `aria-pressed`, so the choice is announced to a reader who cannot see the colour.' ,
        chosen : 'Choice: {0}' ,

        two :
        {
            title      : 'Two choices' ,
            label      : 'How the comparison is read' ,
            cumulative : 'Running total' ,
            monthly    : 'By month' ,
        } ,
        sizes  : 'Three choices, and the sizes (`size`)' ,
        scales : { day : 'Day' , week : 'Week' , month : 'Month' } ,
        colors : 'The colour of the choice (`activeColor`)' ,

        icons :
        {
            title : 'Icons alone' ,
            text  : 'A segment without a text takes its name from `title`: it shows on hover and screen readers announce it.' ,
        } ,

        disabled :
        {
            title    : 'A choice shown, but not available (`disabled`)' ,
            all      : 'All' ,
            mine     : 'Mine' ,
            archived : 'Archived' ,
        } ,

        empty :
        {
            title : 'No choice' ,
            text  : 'With an empty list, nothing is drawn: there is no group under this line.' ,
        } ,
    } ,
} ;

export default segmented ;
