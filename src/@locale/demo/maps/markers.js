const markers =
{
    fr :
    {
        types :
        {
            title : 'Les marqueurs suivent le type du lieu' ,
            text  : 'La couleur et l’icône viennent du type que porte la donnée (`Warehouse`, `CustomerSite`, `Office`), et non d’un choix fait à la main dans la vue. La légende (`legend`) dit ce que chacune veut dire.' ,
            label : 'Six sites autour de Paris' ,
        } ,

        names :
        {
            title  : 'Les noms, à côté des marqueurs (`labels`)' ,
            text   : 'Deux noms ne se chevauchent jamais : un nom se met à droite de son marqueur, sinon à gauche, sinon il n’est pas montré. Les premiers de la liste sont servis d’abord.' ,
            show   : 'Afficher les noms' ,
            hint   : 'Zoomez : les noms cachés reviennent. Cliquez un nom ou son marqueur.' ,
            chosen : 'Choisi : {0}' ,
            label  : 'Quarante sites, avec leur nom' ,
            note   : 'Un nom caché reste lu par un lecteur d’écran, et se voit au survol du marqueur : seul le texte posé sur la carte attend d’avoir la place.' ,
        } ,

        sizes :
        {
            title : 'Les tailles de marqueur' ,
            text  : 'Les cinq tailles, sur une même latitude.' ,
            label : 'Tailles de marqueur' ,
        } ,

        crowd :
        {
            title       : 'Une collection, et son regroupement' ,
            text        : '240 sites répartis autour de trois centres. `MapMarkers` reçoit les données telles quelles et appelle l’adaptateur lui-même.' ,
            label       : '240 sites autour de Paris' ,
            group       : 'Regrouper' ,
            palette     : 'Palette des niveaux' ,
            none        : 'Aucune : une seule couleur' ,
            cluster     : '{0} sites, zoomer' ,
            selected    : 'Sélectionné : {0}' ,
            hint        : 'Cliquez une bulle pour l’ouvrir, un marqueur pour le sélectionner.' ,
            note        : 'Sans regroupement, les 240 marqueurs sont dessinés d’un coup : c’est la limite du rendu en éléments de page, et elle se voit. Avec, le regroupement suit le zoom.' ,
            paletteNote : 'Sans palette, toutes les bulles ont la même couleur et seule la taille dit « plus ». Avec une palette, il y a trois teintes pour trois niveaux, et une bulle plus grosse n’est jamais plus pâle. La couleur du texte est calculée pour rester lisible.' ,
        } ,

        plain :
        {
            title : 'Sans regroupement' ,
            text  : 'Les six sites du haut, passés à `MapMarkers` sans `cluster` : la collection sert aussi quand il n’y a rien à regrouper.' ,
            label : 'Six sites, sans regroupement' ,
        } ,

        popup :
        {
            title : 'La bulle, et ce qu’on peut mettre dedans' ,
            text  : 'Une bulle est ancrée à des coordonnées, pas à un élément : elle reste sur son lieu quand la carte bouge. Elle dit ce qu’est un point ; pour travailler dessus, ouvrez un `Modal` depuis `onClick`.' ,
            label : 'Bulles' ,
            open  : 'Ouvrir la fiche' ,
            note  : 'Une seule bulle à la fois, et son contenu est libre : ici une `Card` avec un bouton. `offset` prend une distance, et la bulle s’écarte du point quel que soit son côté. Le fond et la pointe suivent le thème.' ,
        } ,

        search :
        {
            title       : 'Chercher depuis la carte' ,
            text        : 'Un champ de recherche posé dans un contrôle de la carte. Le géocodeur est une fonction qu’on lui donne : ici la Base Adresse Nationale, mais toute source qui rend des `Place` convient.' ,
            inline      : 'En ligne : carte large' ,
            inlineLabel : 'Recherche en ligne' ,
            modal       : 'En fenêtre : carte courte' ,
            modalLabel  : 'Recherche en fenêtre' ,
            button      : 'Chercher une adresse' ,
            found       : 'Trouvé : {0}' ,
            note        : 'Le cadre de la carte coupe ce qui dépasse : sur la carte courte, la liste des suggestions serait tronquée. La fenêtre s’ouvre au-dessus de tout, et rien ne la coupe.' ,
        } ,
    } ,

    en :
    {
        types :
        {
            title : 'Markers follow the type of the place' ,
            text  : 'The colour and the icon come from the type the data carries (`Warehouse`, `CustomerSite`, `Office`), not from a choice made by hand in the view. The legend (`legend`) says what each one means.' ,
            label : 'Six sites around Paris' ,
        } ,
        names :
        {
            title  : 'The names, beside the markers (`labels`)' ,
            text   : 'Two names never overlap: a name goes to the right of its marker, or to the left, or is not shown. The first of the list are served first.' ,
            show   : 'Show the names' ,
            hint   : 'Zoom in: the hidden names come back. Click a name or its marker.' ,
            chosen : 'Chosen: {0}' ,
            label  : 'Forty sites, with their names' ,
            note   : 'A hidden name is still read by a screen reader, and shown when the marker is pointed at: only the text on the map waits for its room.' ,
        } ,

        sizes : { title : 'The marker sizes' , text : 'The five sizes, on one latitude.' , label : 'Marker sizes' } ,

        crowd :
        {
            title       : 'A collection, and its clusters' ,
            text        : '240 sites spread around three centres. `MapMarkers` takes the data as it is and calls the adapter itself.' ,
            label       : '240 sites around Paris' ,
            group       : 'Cluster' ,
            palette     : 'Palette of the levels' ,
            none        : 'None: a single colour' ,
            cluster     : '{0} sites, zoom in' ,
            selected    : 'Selected: {0}' ,
            hint        : 'Click a bubble to open it, a marker to select it.' ,
            note        : 'Without clusters, the 240 markers are drawn at once: that is the limit of drawing with page elements, and it shows. With them, the clusters follow the zoom.' ,
            paletteNote : 'Without a palette, every bubble has the same colour and only the size says “more”. With one, there are three shades for three levels, and a bigger bubble is never paler. The colour of the text is computed to stay readable.' ,
        } ,

        plain :
        {
            title : 'Without clusters' ,
            text  : 'The six sites of the top, given to `MapMarkers` without `cluster`: the collection is useful even when there is nothing to group.' ,
            label : 'Six sites, without clusters' ,
        } ,

        popup :
        {
            title : 'The popup, and what goes in it' ,
            text  : 'A popup is anchored to coordinates, not to an element: it stays on its place when the map moves. It says what a point is; to work on it, open a `Modal` from `onClick`.' ,
            label : 'Popups' ,
            open  : 'Open the record' ,
            note  : 'One popup at a time, and its content is free: here a `Card` with a button. `offset` takes a distance, and the popup moves away from the point on any side. The background and the tip follow the theme.' ,
        } ,

        search :
        {
            title       : 'Searching from the map' ,
            text        : 'A search field placed in a control of the map. The geocoder is a function you give it: here the French national address base, but any source that returns `Place` records will do.' ,
            inline      : 'Inline: a wide map' ,
            inlineLabel : 'Inline search' ,
            modal       : 'In a dialog: a short map' ,
            modalLabel  : 'Search in a dialog' ,
            button      : 'Search an address' ,
            found       : 'Found: {0}' ,
            note        : 'The frame of the map cuts what goes past it: on the short map, the list of suggestions would be cut off. The dialog opens above everything, and nothing cuts it.' ,
        } ,
    } ,
} ;

export default markers ;
