/**
 * The texts of `demo/images/ImageFadeDemo`.
 */
const fade =
{
    fr :
    {
        title   : 'Un fondu à l’arrivée des images (fade)' ,
        text    : 'Vingt lignes dont l’icône (IconTile) et la photo (Picture) arrivent en retard. Avec fade, chaque image apparaît en douceur, sans loader, et rien ne bouge. Une image que le navigateur a déjà s’affiche tout de suite.' ,
        start   : 'Charger la liste' ,
        again   : 'Recommencer' ,
        fade    : 'fade' ,
        off     : 'Couper tous les fondus' ,
        row     : 'Ligne {0}' ,
        kept    : 'Déjà gardée au second essai' ,
        missing : 'Fichier absent' ,
        note    : 'Pour toute une application : <html style={ imageFade( 0 ) }>, ou :root { --image-fade : 0ms ; } dans la feuille de style. Une autre valeur change la durée, 200 ms par défaut. Si le fichier manque, IconTile montre son fallback.' ,
    } ,
    en :
    {
        title   : 'A fade when the images arrive (fade)' ,
        text    : 'Twenty rows whose icon (IconTile) and photo (Picture) come late. With fade, each image appears softly, without a loader, and nothing moves. An image the browser already has shows at once.' ,
        start   : 'Load the list' ,
        again   : 'Start again' ,
        fade    : 'fade' ,
        off     : 'Turn every fade off' ,
        row     : 'Row {0}' ,
        kept    : 'Already there on the second run' ,
        missing : 'Missing file' ,
        note    : 'For a whole application : <html style={ imageFade( 0 ) }>, or :root { --image-fade : 0ms ; } in the stylesheet. Another value changes the duration, 200 ms by default. When the file is missing, IconTile shows its fallback.' ,
    } ,
} ;

export default fade ;
