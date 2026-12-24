const gridItem =
{
    fr :
    {
        spans :
        {
            title : 'La taille d’une cellule (`colSpan`, `rowSpan`)' ,
            text  : '`colSpan` va de 1 à 12, `rowSpan` de 1 à 6. Les deux acceptent aussi `full` et `auto`.' ,
        } ,

        place :
        {
            title   : 'La place d’une cellule (`colStart`, `rowStart`)' ,
            text    : '`colStart` compte les traits de la grille, pas les colonnes : douze colonnes ont treize traits.' ,
            sidebar : 'Une colonne fixée à droite' ,
            overlap : 'Deux cellules qui se recouvrent' ,
            main    : 'Contenu' ,
            aside   : 'Colonne' ,
            note    : '**L’ordre de lecture.** Une cellule placée ailleurs à l’écran garde sa place dans la page : le lecteur d’écran et la touche Tab suivent l’ordre de la page. Changez plutôt l’ordre des éléments quand c’est possible.' ,
        } ,

        responsive :
        {
            title : 'Selon la largeur de l’écran' ,
            text  : 'Chaque option accepte un objet, avec une valeur par largeur d’écran. Réduisez la fenêtre pour voir les cellules changer.' ,
        } ,

        dense :
        {
            title  : 'Combler les trous (`flow="dense"`)' ,
            text   : 'Une cellule trop large passe à la ligne et laisse un trou. Avec `dense`, une cellule plus petite vient le remplir.' ,
            usual  : 'Par défaut : le trou reste' ,
            filled : '`flow="dense"` : la cellule 6 le remplit' ,
        } ,

        align :
        {
            title : 'L’alignement d’une cellule (`alignSelf`, `justifySelf`)' ,
            text  : 'Ces options changent l’alignement d’une seule cellule. Celles de la grille valent pour toutes.' ,
        } ,

        bento :
        {
            title      : 'Une mosaïque de cartes (`as={ Card }`)' ,
            text       : '`as` accepte un composant : la cellule est alors la carte elle-même.' ,
            lead       : 'À la une' ,
            leadText   : 'Deux colonnes et deux lignes.' ,
            wide       : 'Large' ,
            wideText   : 'Deux colonnes.' ,
            one        : 'Une' ,
            oneText    : 'Une seule cellule.' ,
            two        : 'Deux' ,
            twoText    : 'Une autre.' ,
            footer     : 'En bas' ,
            footerText : 'Toute la largeur, quel que soit le nombre de colonnes.' ,
        } ,

        container :
        {
            title      : 'Un contenu qui suit sa cellule (`container`)' ,
            text       : 'Avec `container`, le contenu s’adapte à la largeur de sa cellule et non à celle de l’écran, avec `@md:` au lieu de `md:`. Désactivé par défaut.' ,
            wide       : 'Côte à côte' ,
            wideText   : 'la cellule est large' ,
            narrow     : 'L’un sous l’autre' ,
            narrowText : 'la cellule est étroite' ,
        } ,

        surface :
        {
            title : 'L’ombre et le motif d’une cellule (`shadow`, `backgroundPattern`)' ,
            text  : 'Sur la grille, ces options valent pour l’ensemble. Sur une cellule, elles la font ressortir. Survolez la plus grande.' ,
            lead  : 'La plus grande' ,
        } ,

        props :
        {
            alignSelf   : 'L’alignement vertical de cette cellule.' ,
            as          : 'La balise ou le composant dessiné. Par défaut, `div`.' ,
            colSpan     : 'Le nombre de colonnes occupées.' ,
            colStart    : 'Le trait où la cellule commence.' ,
            container   : 'Le contenu peut suivre la largeur de la cellule.' ,
            justifySelf : 'L’alignement horizontal de cette cellule.' ,
            placeSelf   : 'Les deux alignements à la fois.' ,
            rowSpan     : 'Le nombre de lignes occupées.' ,
            rowStart    : 'Le trait où la cellule commence.' ,
            spacing     : 'Les espaces intérieurs et extérieurs.' ,
            size        : 'Les dimensions.' ,
            color       : 'Les couleurs et les coins.' ,
            pattern     : 'Le nom d’un motif, ou un objet pour choisir ses couleurs.' ,
            shadow      : 'La force de l’ombre, ou un objet pour la changer au survol.' ,
            stack       : 'Le débordement, la position et la superposition.' ,
        } ,
    } ,

    en :
    {
        spans :
        {
            title : 'The size of a cell (`colSpan`, `rowSpan`)' ,
            text  : '`colSpan` goes from 1 to 12, `rowSpan` from 1 to 6. Both also take `full` and `auto`.' ,
        } ,

        place :
        {
            title   : 'The place of a cell (`colStart`, `rowStart`)' ,
            text    : '`colStart` counts the lines of the grid, not the columns: twelve columns have thirteen lines.' ,
            sidebar : 'A column fixed on the right' ,
            overlap : 'Two cells that overlap' ,
            main    : 'Content' ,
            aside   : 'Column' ,
            note    : '**The reading order.** A cell placed elsewhere on screen keeps its place in the page: the screen reader and the Tab key follow the order of the page. Change the order of the items instead whenever you can.' ,
        } ,

        responsive :
        {
            title : 'By screen width' ,
            text  : 'Every option takes an object, with a value by screen width. Narrow the window to see the cells change.' ,
        } ,

        dense :
        {
            title  : 'Filling the holes (`flow="dense"`)' ,
            text   : 'A cell that is too wide goes to the next row and leaves a hole. With `dense`, a smaller cell comes to fill it.' ,
            usual  : 'By default: the hole stays' ,
            filled : '`flow="dense"`: cell 6 fills it' ,
        } ,

        align :
        {
            title : 'The alignment of a cell (`alignSelf`, `justifySelf`)' ,
            text  : 'These options change the alignment of a single cell. Those of the grid apply to all of them.' ,
        } ,

        bento :
        {
            title      : 'A mosaic of cards (`as={ Card }`)' ,
            text       : '`as` takes a component: the cell is then the card itself.' ,
            lead       : 'Featured' ,
            leadText   : 'Two columns and two rows.' ,
            wide       : 'Wide' ,
            wideText   : 'Two columns.' ,
            one        : 'One' ,
            oneText    : 'A single cell.' ,
            two        : 'Two' ,
            twoText    : 'Another one.' ,
            footer     : 'At the bottom' ,
            footerText : 'The whole width, whatever the number of columns.' ,
        } ,

        container :
        {
            title      : 'A content that follows its cell (`container`)' ,
            text       : 'With `container`, the content adapts to the width of its cell and not to that of the screen, with `@md:` instead of `md:`. Off by default.' ,
            wide       : 'Side by side' ,
            wideText   : 'the cell is wide' ,
            narrow     : 'One under the other' ,
            narrowText : 'the cell is narrow' ,
        } ,

        surface :
        {
            title : 'The shadow and the pattern of a cell (`shadow`, `backgroundPattern`)' ,
            text  : 'On the grid, these options apply to the whole. On a cell, they make it stand out. Hover the largest one.' ,
            lead  : 'The largest' ,
        } ,

        props :
        {
            alignSelf   : 'The vertical alignment of this cell.' ,
            as          : 'The tag or the component drawn. By default, `div`.' ,
            colSpan     : 'The number of columns taken.' ,
            colStart    : 'The line where the cell starts.' ,
            container   : 'The content can follow the width of the cell.' ,
            justifySelf : 'The horizontal alignment of this cell.' ,
            placeSelf   : 'Both alignments at once.' ,
            rowSpan     : 'The number of rows taken.' ,
            rowStart    : 'The line where the cell starts.' ,
            spacing     : 'The inner and outer spaces.' ,
            size        : 'The dimensions.' ,
            color       : 'The colours and the corners.' ,
            pattern     : 'The name of a pattern, or an object to choose its colours.' ,
            shadow      : 'The strength of the shadow, or an object to change it on hover.' ,
            stack       : 'The overflow, the position and the stacking.' ,
        } ,
    } ,
} ;

export default gridItem ;
