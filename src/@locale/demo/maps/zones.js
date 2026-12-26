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
            text  : 'Les trois modes sont les trois formes de `GeoShape` : polygone, rectangle, cercle. Le moteur de dessin en connaît d’autres, mais l’enregistrement les perdrait. Avec `showArea`, la surface s’écrit sur chaque forme et suit pendant la modification. Avec `undoable`, deux boutons annulent et rétablissent ; leurs raccourcis marchent dès un clic sur la carte.' ,
            label : 'Dessin de zones' ,
            one   : 'Ce qui serait enregistré : {0} zone' ,
            many  : 'Ce qui serait enregistré : {0} zones' ,
            note  : 'Dessinez un cercle et regardez ce qui sort : `circle`, avec un centre et un rayon, pas un polygone de soixante-quatre points. Le mode flèche reprend une forme : un polygone se déplace point par point, un cercle et un rectangle changent de taille sans se déformer.' ,
        } ,

        measure :
        {
            title : 'Mesurer (`MapMeasure`)' ,
            text  : 'Chaque clic pose un point et la mesure suit. Un point se déplace en le tirant, et tout s’annule et se rétablit. La règle, en haut à gauche, ouvre et ferme la mesure.' ,
            label : 'Mesure d’une distance ou d’une surface' ,
            zones : 'La surface des trois zones, lue dans leurs données par `measureShape` :' ,
            note  : 'La distance est à vol d’oiseau : la route demande un service en ligne. Les unités changent avec la taille : m et km, puis m², ha et km².' ,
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
            text  : 'The three modes are the three shapes of `GeoShape`: polygon, rectangle, circle. The drawing engine knows others, but saving would lose them. With `showArea`, the area is written on each shape and follows while it is edited. With `undoable`, two buttons undo and redo; their keys work once the map was clicked.' ,
            label : 'Drawing areas' ,
            one   : 'What would be saved: {0} area' ,
            many  : 'What would be saved: {0} areas' ,
            note  : 'Draw a circle and look at what comes out: `circle`, with a centre and a radius, not a polygon of sixty-four points. The arrow mode takes a shape again: a polygon moves point by point, a circle and a rectangle change size and keep their form.' ,
        } ,

        measure :
        {
            title : 'Measuring (`MapMeasure`)' ,
            text  : 'Each click adds a point and the measure follows. Drag a point to move it; every step can be undone and redone. The ruler, at the top left, opens and closes the measure.' ,
            label : 'Measuring a distance or an area' ,
            zones : 'The area of the three zones, read in their data by `measureShape`:' ,
            note  : 'The distance is as the crow flies: the road needs an online service. The units change with the size: m and km, then m², ha and km².' ,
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
