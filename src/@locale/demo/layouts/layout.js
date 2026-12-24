const layout =
{
    fr :
    {
        modes :
        {
            title   : 'Les affichages de `Layout` (`display`)' ,
            flex    : '`FLEX`, par défaut' ,
            grid    : '`GRID` : une grille' ,
            masonry : '`MASONRY` : des colonnes, chaque élément garde sa hauteur' ,
            none    : '`NONE` : un bloc simple' ,
        } ,

        flex :
        {
            title   : 'En ligne ou en colonne' ,
            wrap    : '`wrap` : le retour à la ligne' ,
            column  : '`direction="col"` : en colonne' ,
            center  : 'Au centre' ,
            between : '`justifyContent="between"` : l’espace entre les éléments' ,
        } ,

        grid :
        {
            title  : 'En grille' ,
            two    : '`cols={ 2 }`' ,
            four   : '`cols={ 4 }`' ,
            rows   : '`cols={ 3 }` et `rows={ 2 }`' ,
            center : '`placeItems="center"` : au centre des cellules' ,
        } ,

        masonry :
        {
            title      : 'En mosaïque' ,
            fixed      : '`columns={ 3 }`' ,
            responsive : 'De une à quatre colonnes, selon la largeur de l’écran' ,
            column     : '`columnClassName` : un style par colonne' ,
        } ,

        compare :
        {
            title   : 'La grille et la mosaïque, avec les mêmes éléments' ,
            grid    : 'En grille : une même hauteur par ligne' ,
            masonry : 'En mosaïque : chacun sa hauteur' ,
        } ,

        responsive :
        {
            title     : 'Selon la largeur de l’écran' ,
            text      : 'Réduisez la fenêtre pour voir les blocs changer.' ,
            grid      : 'Le nombre de colonnes (`cols`)' ,
            direction : 'En colonne sur un téléphone, en ligne ensuite (`direction`)' ,
            space     : 'Des espaces plus grands sur un grand écran (`gap`, `padding`)' ,
        } ,

        pages :
        {
            title    : 'Pour une page' ,
            page     : 'Une page entière' ,
            cards    : 'Des cartes, stylées depuis leur parent' ,
            auto     : 'Des colonnes d’au moins 200 pixels (`autoCols`)' ,
            header   : 'En-tête' ,
            aside    : 'Colonne' ,
            main     : 'Contenu principal' ,
            content  : 'Contenu' ,
            footer   : 'Pied' ,
            card     : 'Carte {0}' ,
            cardText : 'Un texte court.' ,
        } ,
    } ,

    en :
    {
        modes :
        {
            title   : 'The displays of `Layout` (`display`)' ,
            flex    : '`FLEX`, by default' ,
            grid    : '`GRID`: a grid' ,
            masonry : '`MASONRY`: columns, each item keeps its height' ,
            none    : '`NONE`: a plain block' ,
        } ,

        flex :
        {
            title   : 'In a row or in a column' ,
            wrap    : '`wrap`: onto the next row' ,
            column  : '`direction="col"`: in a column' ,
            center  : 'In the centre' ,
            between : '`justifyContent="between"`: the space between the items' ,
        } ,

        grid :
        {
            title  : 'As a grid' ,
            two    : '`cols={ 2 }`' ,
            four   : '`cols={ 4 }`' ,
            rows   : '`cols={ 3 }` and `rows={ 2 }`' ,
            center : '`placeItems="center"`: in the centre of the cells' ,
        } ,

        masonry :
        {
            title      : 'As a mosaic' ,
            fixed      : '`columns={ 3 }`' ,
            responsive : 'From one to four columns, by screen width' ,
            column     : '`columnClassName`: a style by column' ,
        } ,

        compare :
        {
            title   : 'The grid and the mosaic, with the same items' ,
            grid    : 'As a grid: one height by row' ,
            masonry : 'As a mosaic: each its own height' ,
        } ,

        responsive :
        {
            title     : 'By screen width' ,
            text      : 'Narrow the window to see the blocks change.' ,
            grid      : 'The number of columns (`cols`)' ,
            direction : 'In a column on a phone, then in a row (`direction`)' ,
            space     : 'Larger spaces on a large screen (`gap`, `padding`)' ,
        } ,

        pages :
        {
            title    : 'For a page' ,
            page     : 'A whole page' ,
            cards    : 'Cards, styled from their parent' ,
            auto     : 'Columns of at least 200 pixels (`autoCols`)' ,
            header   : 'Header' ,
            aside    : 'Column' ,
            main     : 'Main content' ,
            content  : 'Content' ,
            footer   : 'Footer' ,
            card     : 'Card {0}' ,
            cardText : 'A short text.' ,
        } ,
    } ,
} ;

export default layout ;
