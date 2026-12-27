const view =
{
    fr :
    {
        place :
        {
            title : 'Une carte, un lieu' ,
            text  : 'Le point sort de l’adaptateur et se pose tel quel : `<Map { ...fromSchema( place ) } />`.' ,
        } ,

        theme :
        {
            title   : 'Suivre le thème, ou non' ,
            text    : 'Avec deux fonds de carte, la carte suit le thème, et garde sa position et son zoom. Avec un seul, elle ne change jamais.' ,
            follows : 'Carte qui suit le thème' ,
            same    : 'Carte qui garde son fond' ,
            note    : 'À gauche, `mapStyle={{ light , dark }}` ; à droite, `mapStyle={ light }`. Déplacez les cartes, puis changez de thème en haut de la page.' ,
        } ,

        controls :
        {
            title : 'Les contrôles' ,
            text  : '`true` donne le zoom et la boussole, `false` n’en donne aucun, et un objet ajoute l’échelle ou le plein écran.' ,
            none  : 'Carte sans contrôle' ,
            usual : 'Carte avec les contrôles par défaut' ,
            more  : 'Carte avec échelle et plein écran' ,
            note  : 'De gauche à droite : `controls={ false }`, les contrôles par défaut, `controls={{ fullscreen : true , scale : true }}`.' ,
        } ,

        frame :
        {
            title   : 'Le cadre' ,
            text    : 'Les mêmes états que `ChartFrame` : un squelette pendant le chargement, un état vide quand il n’y a rien à montrer. Ni l’un ni l’autre ne crée de carte.' ,
            loading : 'Carte en chargement' ,
            empty   : 'Carte sans position' ,
            fixed   : 'Carte non interactive' ,
            note    : 'De gauche à droite : `loading`, sans latitude ni longitude, `interactive={ false }` (essayez de la déplacer).' ,
        } ,

        failed :
        {
            title  : 'Une carte qui ne peut pas démarrer' ,
            text   : 'Sans WebGL2, le moteur lève une erreur au lieu de dessiner. Le cadre le dit au lieu de rester blanc : `failedLabel` donne le titre, `onError` reçoit l’erreur, avec `target` à `null`.' ,
            usual  : 'Carte dont le moteur échoue' ,
            titled : 'Carte dont le moteur échoue, avec un autre titre' ,
            label  : 'Carte indisponible sur cet appareil' ,
            note   : 'À gauche, le titre par défaut ; à droite, `failedLabel`. Les deux simulent l’échec avec `mapProps={{ mapLib }}`.' ,
        } ,

        credit :
        {
            title   : 'La mention de source' ,
            text    : 'Le crédit vient du moteur, qui le lit dans le style et dans le TileJSON. `compact` le replie sur un bouton, un nœud le remplace, `false` l’enlève : la licence ODbL demande alors qu’il soit ailleurs sur la page.' ,
            compact : 'Mention repliée' ,
            own     : 'Mention remplacée' ,
            none    : 'Sans mention' ,
            note    : 'De gauche à droite : `attribution="compact"`, `attribution={ OSM_ATTRIBUTION }`, `attribution={ false }`.' ,
        } ,

        bounds :
        {
            title : 'Un cadrage plutôt qu’un centre' ,
            text  : '`bounds` nomme ses quatre bords (`north`, `south`, `east`, `west`) : aucun ordre à retenir.' ,
            label : 'Cadrage sur Paris et sa proche couronne' ,
        } ,
    } ,

    en :
    {
        place :
        {
            title : 'One map, one place' ,
            text  : 'The point comes out of the adapter and is spread as it is: `<Map { ...fromSchema( place ) } />`.' ,
        } ,

        theme :
        {
            title   : 'Follow the theme, or not' ,
            text    : 'With two styles, the map follows the theme, and keeps its centre and its zoom. With one, it never changes.' ,
            follows : 'Map that follows the theme' ,
            same    : 'Map that keeps its style' ,
            note    : 'On the left, `mapStyle={{ light , dark }}` ; on the right, `mapStyle={ light }`. Move the maps, then change the theme at the top of the page.' ,
        } ,

        controls :
        {
            title : 'The controls' ,
            text  : '`true` gives the zoom and the compass, `false` gives none, and an object adds the scale or the full screen.' ,
            none  : 'Map without controls' ,
            usual : 'Map with the default controls' ,
            more  : 'Map with a scale and full screen' ,
            note  : 'From left to right: `controls={ false }`, the default controls, `controls={{ fullscreen : true , scale : true }}`.' ,
        } ,

        frame :
        {
            title   : 'The frame' ,
            text    : 'The same states as `ChartFrame`: a skeleton while loading, an empty state when there is nothing to show. Neither of them creates a map.' ,
            loading : 'Map loading' ,
            empty   : 'Map without a position' ,
            fixed   : 'Map that is not interactive' ,
            note    : 'From left to right: `loading`, no latitude nor longitude, `interactive={ false }` (try to move it).' ,
        } ,

        failed :
        {
            title  : 'A map that cannot start' ,
            text   : 'Without WebGL2, the engine throws instead of drawing. The frame says so instead of staying blank: `failedLabel` gives the title, `onError` receives the error, with `target` set to `null`.' ,
            usual  : 'Map whose engine fails' ,
            titled : 'Map whose engine fails, with another title' ,
            label  : 'Map not available on this device' ,
            note   : 'On the left, the default title; on the right, `failedLabel`. Both fake the failure with `mapProps={{ mapLib }}`.' ,
        } ,

        credit :
        {
            title   : 'The source credit' ,
            text    : 'The credit comes from the engine, which reads it in the style and in the TileJSON. `compact` folds it behind a button, a node replaces it, `false` removes it: the ODbL licence then asks for it elsewhere on the page.' ,
            compact : 'Folded credit' ,
            own     : 'Replaced credit' ,
            none    : 'No credit' ,
            note    : 'From left to right: `attribution="compact"`, `attribution={ OSM_ATTRIBUTION }`, `attribution={ false }`.' ,
        } ,

        bounds :
        {
            title : 'A frame rather than a centre' ,
            text  : '`bounds` names its four edges (`north`, `south`, `east`, `west`): no order to remember.' ,
            label : 'Framed on Paris and its inner suburbs' ,
        } ,
    } ,
} ;

export default view ;
