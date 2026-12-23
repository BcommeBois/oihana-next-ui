const geolocate =
{
    fr :
    {
        errors :
        {
            refused     : 'Vous avez refusé l’accès à votre position. Autorisez-le de nouveau dans les réglages du site de votre navigateur, puis rechargez.' ,
            timeout     : 'Aucune position n’est arrivée à temps. Réessayez, ou activez la haute précision.' ,
            unavailable : 'Votre appareil n’a pas de position à donner : pas de signal, ou aucun service disponible.' ,
            unsupported : 'Ce navigateur ne sait pas donner une position.' ,
        } ,

        button :
        {
            title : 'Le bouton, et ce qu’il dessine' ,
            text  : '`controls={{ geolocate : true }}` pose un `Button` de la bibliothèque, aux couleurs du thème, dans un `MapControl`. Le disque translucide est la marge d’erreur annoncée par le navigateur, en mètres réels : il grandit et rétrécit avec le zoom.' ,
            label : 'Carte avec le bouton de géolocalisation' ,
        } ,

        track :
        {
            title : 'Le suivi, et le coin' ,
            text  : '`track` transforme le bouton en bascule : il suit la position tant qu’il est allumé. `position` choisit le coin, ici en bas à gauche, loin des contrôles du moteur et de la mention de source.' ,
            label : 'Carte avec suivi de position' ,
        } ,

        control :
        {
            title  : 'Un contrôle à vous' ,
            text   : '`MapControl` est une boîte dans un coin, au-dessus de la carte, où l’on met ce qu’on veut. Son contenu doit être opaque : sur une carte, un bouton transparent ne laisse qu’une icône flottante.' ,
            label  : 'Carte avec un contrôle ajouté' ,
            layers : 'Calques' ,
            frame  : 'Recadrer' ,
        } ,

        hook :
        {
            title      : 'Le hook, sans carte' ,
            text       : '`useGeolocation` ne dépend pas des cartes : un formulaire d’adresse peut proposer « me localiser » sans rien afficher. Rien ne se déclenche au chargement, l’autorisation n’est demandée qu’au clic.' ,
            start      : 'Me localiser' ,
            again      : 'Relancer le suivi' ,
            stop       : 'Arrêter' ,
            permission : 'permission : {0}' ,
            watching   : 'suivi actif' ,
            accuracy   : 'précision {0} m' ,
            altitude   : 'altitude {0} m' ,
        } ,

        point :
        {
            title : 'La position est un point comme un autre' ,
            text  : 'Le hook rend `latitude` et `longitude`, les mêmes noms que l’adaptateur : une position entre donc dans une carte sans rien convertir.' ,
            label : 'Votre position' ,
            here  : 'Vous êtes ici' ,
        } ,
    } ,

    en :
    {
        errors :
        {
            refused     : 'You refused access to your position. Allow it again in the site settings of your browser, then reload.' ,
            timeout     : 'No position came back in time. Try again, or turn on high accuracy.' ,
            unavailable : 'Your device has no position to give: no signal, or no service available.' ,
            unsupported : 'This browser cannot give a position.' ,
        } ,

        button :
        {
            title : 'The button, and what it draws' ,
            text  : '`controls={{ geolocate : true }}` places a `Button` of the library, in the colours of the theme, in a `MapControl`. The translucent disc is the margin of error the browser announces, in real metres: it grows and shrinks with the zoom.' ,
            label : 'Map with the geolocation button' ,
        } ,

        track :
        {
            title : 'Tracking, and the corner' ,
            text  : '`track` turns the button into a toggle: it follows the position as long as it is on. `position` chooses the corner, here at the bottom left, away from the controls of the engine and from the source credit.' ,
            label : 'Map that tracks the position' ,
        } ,

        control :
        {
            title  : 'A control of your own' ,
            text   : '`MapControl` is a box in a corner, above the map, where you put what you want. Its content must be opaque: on a map, a transparent button leaves only a floating icon.' ,
            label  : 'Map with an added control' ,
            layers : 'Layers' ,
            frame  : 'Frame again' ,
        } ,

        hook :
        {
            title      : 'The hook, without a map' ,
            text       : '`useGeolocation` does not depend on the maps: an address form can offer “locate me” without drawing anything. Nothing happens on load, the permission is only asked on a click.' ,
            start      : 'Locate me' ,
            again      : 'Track again' ,
            stop       : 'Stop' ,
            permission : 'permission: {0}' ,
            watching   : 'tracking' ,
            accuracy   : 'accuracy {0} m' ,
            altitude   : 'altitude {0} m' ,
        } ,

        point :
        {
            title : 'The position is a point like any other' ,
            text  : 'The hook returns `latitude` and `longitude`, the same names as the adapter: a position therefore goes into a map with nothing to convert.' ,
            label : 'Your position' ,
            here  : 'You are here' ,
        } ,
    } ,
} ;

export default geolocate ;
