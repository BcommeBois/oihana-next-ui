const zones =
{
    fr :
    {
        shapes :
        {
            title : 'Trois zones, trois formes' ,
            text  : 'Un polygone tracé à la main, un rectangle, et un rayon autour d’un entrepôt. Les trois sont décrits en `GeoShape`, le format de schema.org.' ,
            fill  : 'Remplir' ,
            label : 'Trois zones de livraison' ,
            note  : '`GeoShape.circle` est un centre et un rayon : le cercle est approché par un polygone en coordonnées réelles. Il grandit donc avec le zoom et suit une rotation, ce qu’un disque en pixels ne ferait pas.' ,
        } ,

        draw :
        {
            title : 'Dessiner et modifier' ,
            text  : 'Les trois modes sont les trois formes de `GeoShape` : polygone, rectangle, cercle. Le moteur de dessin en connaît d’autres, mais l’enregistrement les perdrait.' ,
            label : 'Dessin de zones' ,
            one   : 'Ce qui serait enregistré : {0} zone' ,
            many  : 'Ce qui serait enregistré : {0} zones' ,
            note  : 'Dessinez un cercle et regardez ce qui sort : `circle`, avec un centre et un rayon, pas un polygone de soixante-quatre points. Le mode flèche reprend une forme existante, sommet par sommet ou en entier.' ,
        } ,

        trip :
        {
            title  : 'L’aller et le retour' ,
            text   : '`toGeoShape` écrit ce que `parseGeoShape` a lu : une zone affichée peut ainsi être enregistrée.' ,
            before : 'La donnée reçue' ,
            after  : 'Après un aller-retour' ,
            note   : 'Deux différences sont attendues, et rien n’est perdu. Le premier point est répété à la fin, parce que GeoJSON demande un anneau fermé. Et les zéros de fin tombent : `48.900` revient en `48.9`, qui est le même nombre.' ,
        } ,
    } ,

    en :
    {
        shapes :
        {
            title : 'Three areas, three shapes' ,
            text  : 'A polygon drawn by hand, a rectangle, and a radius around a warehouse. All three are written as `GeoShape`, the format of schema.org.' ,
            fill  : 'Fill' ,
            label : 'Three delivery areas' ,
            note  : '`GeoShape.circle` is a centre and a radius: the circle is approximated by a polygon in real coordinates. It therefore grows with the zoom and follows a rotation, which a disc in pixels would not.' ,
        } ,

        draw :
        {
            title : 'Drawing and editing' ,
            text  : 'The three modes are the three shapes of `GeoShape`: polygon, rectangle, circle. The drawing engine knows others, but saving would lose them.' ,
            label : 'Drawing areas' ,
            one   : 'What would be saved: {0} area' ,
            many  : 'What would be saved: {0} areas' ,
            note  : 'Draw a circle and look at what comes out: `circle`, with a centre and a radius, not a polygon of sixty-four points. The arrow mode takes an existing shape again, point by point or as a whole.' ,
        } ,

        trip :
        {
            title  : 'There and back' ,
            text   : '`toGeoShape` writes what `parseGeoShape` read: an area on screen can therefore be saved.' ,
            before : 'The data received' ,
            after  : 'After a round trip' ,
            note   : 'Two differences are expected, and nothing is lost. The first point is repeated at the end, because GeoJSON asks for a closed ring. And the trailing zeros fall: `48.900` comes back as `48.9`, which is the same number.' ,
        } ,
    } ,
} ;

export default zones ;
