const circular =
{
    fr :
    {
        months : [ 'Janv' , 'Févr' , 'Mars' , 'Avr' , 'Mai' , 'Juin' , 'Juil' , 'Août' , 'Sept' , 'Oct' , 'Nov' , 'Déc' ] ,

        budget :
        {
            rent      : 'Loyer' ,
            groceries : 'Courses' ,
            transport : 'Transport' ,
            savings   : 'Épargne' ,
            other     : 'Divers' ,
        } ,
        channels : { supermarket : 'Supermarché' , corner : 'Supérette' , online : 'En ligne' } ,
        products : { vegetables : 'légumes' , fruits : 'fruits' , meat : 'viande' } ,
        tastes : { fruity : 'fruité' , bitter : 'amer' , heavy : 'lourd' , strong : 'fort' , sunny : 'solaire' } ,

        pie :
        {
            title : 'Anneau (`PieChart`)' ,
            text  : 'Un anneau par défaut (`innerRadius` à 0,5), avec les noms reliés à l’extérieur. `legend={{ values : true }}` écrit la valeur de chaque part à côté de son nom.' ,
            aria  : 'Répartition des lignes de code par langage' ,
        } ,

        full :
        {
            title : 'Camembert plein, sans noms reliés' ,
            text  : 'Avec `innerRadius={ 0 }` et `arcLinkLabels={ false }`, la marge se libère et le cercle grandit.' ,
            aria  : 'Répartition des lignes de code par langage, en camembert plein' ,
        } ,

        radial :
        {
            title : 'Barres en anneaux (`RadialBarChart`)' ,
            text  : 'Un anneau par série, coloré par catégorie.' ,
            aria  : 'Ventes par produit et par canal de distribution' ,
        } ,

        radar :
        {
            title : 'Radar (`RadarChart`)' ,
            text  : 'Il compare des profils sur les mêmes critères. Au survol, toute la branche s’affiche d’un coup.' ,
            aria  : 'Profil de goût de trois vins sur cinq critères' ,
        } ,

        linear :
        {
            title : 'Radar à grille droite (`gridShape="linear"`)' ,
            text  : 'La grille suit le polygone au lieu d’être ronde.' ,
            aria  : 'Profil de goût de trois vins, sur une grille droite' ,
        } ,

        chord :
        {
            title : 'Échanges (`ChordChart`)' ,
            text  : 'Il montre des échanges entre des personnes ou des lieux. `data` est un tableau carré : `data[ i ][ j ]` est ce qui va de `keys[ i ]` vers `keys[ j ]`. Survolez un arc pour un total, un ruban pour l’échange dans les deux sens.' ,
            aria  : 'Échanges entre cinq personnes' ,
        } ,

        polar :
        {
            title : 'Barres autour d’un cercle (`PolarBarChart`)' ,
            text  : 'Les mêmes données qu’un `BarChart`, enroulées autour d’un cercle : décembre touche janvier, ce qu’une ligne droite ne montre pas. `RadialBarChart`, lui, dessine un anneau par série. `arcLabels` écrit la valeur dans l’arc, et `arcLabelsSkipRadius` laisse de côté les bandes trop fines.' ,
            aria  : 'Budget mensuel en cinq postes de dépense, sur douze mois' ,
        } ,

        half :
        {
            title : 'Un demi-cercle' ,
            text  : '`startAngle` et `endAngle` ouvrent l’arc, et l’axe suit. La place vide sous l’arc se reprend avec `height` et une marge négative en bas (`margin`).' ,
            aria  : 'Budget mensuel en demi-cercle, cinq postes de dépense' ,
        } ,
    } ,

    en :
    {
        months : [ 'Jan' , 'Feb' , 'Mar' , 'Apr' , 'May' , 'Jun' , 'Jul' , 'Aug' , 'Sep' , 'Oct' , 'Nov' , 'Dec' ] ,

        budget :
        {
            rent      : 'Rent' ,
            groceries : 'Groceries' ,
            transport : 'Transport' ,
            savings   : 'Savings' ,
            other     : 'Other' ,
        } ,
        channels : { supermarket : 'Supermarket' , corner : 'Corner shop' , online : 'Online' } ,
        products : { vegetables : 'vegetables' , fruits : 'fruits' , meat : 'meat' } ,
        tastes : { fruity : 'fruity' , bitter : 'bitter' , heavy : 'heavy' , strong : 'strong' , sunny : 'sunny' } ,

        pie :
        {
            title : 'Ring (`PieChart`)' ,
            text  : 'A ring by default (`innerRadius` at 0.5), with the names linked outside. `legend={{ values : true }}` writes the value of each part beside its name.' ,
            aria  : 'Lines of code by language' ,
        } ,

        full :
        {
            title : 'Full pie, without linked names' ,
            text  : 'With `innerRadius={ 0 }` and `arcLinkLabels={ false }`, the margin is freed and the circle grows.' ,
            aria  : 'Lines of code by language, as a full pie' ,
        } ,

        radial :
        {
            title : 'Bars as rings (`RadialBarChart`)' ,
            text  : 'One ring by series, coloured by category.' ,
            aria  : 'Sales by product and by channel' ,
        } ,

        radar :
        {
            title : 'Radar (`RadarChart`)' ,
            text  : 'It compares profiles on the same criteria. On hover, the whole branch shows at once.' ,
            aria  : 'Taste profile of three wines on five criteria' ,
        } ,

        linear :
        {
            title : 'Radar with a straight grid (`gridShape="linear"`)' ,
            text  : 'The grid follows the polygon instead of being round.' ,
            aria  : 'Taste profile of three wines, on a straight grid' ,
        } ,

        chord :
        {
            title : 'Exchanges (`ChordChart`)' ,
            text  : 'It shows exchanges between people or places. `data` is a square table: `data[ i ][ j ]` is what goes from `keys[ i ]` to `keys[ j ]`. Hover an arc for a total, a ribbon for the exchange in both directions.' ,
            aria  : 'Exchanges between five people' ,
        } ,

        polar :
        {
            title : 'Bars around a circle (`PolarBarChart`)' ,
            text  : 'The same data as a `BarChart`, rolled around a circle: December touches January, which a straight line does not show. `RadialBarChart` draws one ring by series instead. `arcLabels` writes the value in the arc, and `arcLabelsSkipRadius` leaves out the bands that are too thin.' ,
            aria  : 'Monthly budget in five kinds of spending, over twelve months' ,
        } ,

        half :
        {
            title : 'A half circle' ,
            text  : '`startAngle` and `endAngle` open the arc, and the axis follows. The empty room under the arc is taken back with `height` and a negative bottom margin (`margin`).' ,
            aria  : 'Monthly budget as a half circle, five kinds of spending' ,
        } ,
    } ,
} ;

export default circular ;
