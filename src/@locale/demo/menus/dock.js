const dock =
{
    fr :
    {
        items :
        {
            home     : 'Accueil' ,
            inbox    : 'Messages' ,
            settings : 'Réglages' ,
            contacts : 'Contacts' ,
            create   : 'Créer' ,
            store    : 'Catalogue' ,
            stats    : 'Statistiques' ,
            cart     : 'Panier' ,
            alerts   : 'Alertes' ,
            cancel   : 'Annuler' ,
            confirm  : 'Valider' ,
        } ,
        ios : 'Sur iOS, ajoutez `<meta name="viewport" content="viewport-fit=cover">` au layout racine, et gardez une marge en bas de page pour que le dock ne cache pas le contenu.' ,
        data : { title : 'Une liste (`items`)' } ,
        icons : { title : 'Petit, sans les noms (`size="xs"`)' } ,
        large : { title : 'Grand (`size="lg"`)' } ,
        colors : { title : 'D’autres couleurs (`className`)' } ,

        actions :
        {
            title : 'Des actions (`variant="actions"`)' ,
            text  : 'Deux boutons au bas de l’écran, à portée du pouce, le principal à droite. Fixé en bas, le dock réserve sa place dans la page et reste au-dessus du clavier du téléphone.' ,
        } ,
        compose : { title : 'Élément par élément (`DockItem`)' } ,

        featured :
        {
            title : 'L’action principale au milieu (`featured`)' ,
            text  : 'Elle est en relief, et son nom n’est dit qu’aux lecteurs d’écran. « Contacts » mène à une section avec `exact: false` : il reste allumé sur toutes ses pages, dont celle-ci.' ,
        } ,

        badge :
        {
            title  : 'Des pastilles (`badge`)' ,
            text   : 'Un nombre, un zéro, ou un simple point. Les lecteurs d’écran ne lisent pas la pastille : c’est le nom de l’élément qui dit le compte.' ,
            cart   : 'Panier, 3 articles' ,
            inbox  : 'Messages, aucun' ,
            alerts : 'Alertes, nouvelles' ,
        } ,

        animated :
        {
            title  : 'Animé (`as`)' ,
            text   : 'Avec `as={ motion.nav }`, le dock monte depuis le bas de l’écran.' ,
            replay : 'Rejouer' ,
            aria   : 'Navigation de démonstration' ,
        } ,
    } ,

    en :
    {
        items :
        {
            home     : 'Home' ,
            inbox    : 'Messages' ,
            settings : 'Settings' ,
            contacts : 'Contacts' ,
            create   : 'Create' ,
            store    : 'Catalogue' ,
            stats    : 'Statistics' ,
            cart     : 'Basket' ,
            alerts   : 'Alerts' ,
            cancel   : 'Cancel' ,
            confirm  : 'Confirm' ,
        } ,
        ios : 'On iOS, add `<meta name="viewport" content="viewport-fit=cover">` to the root layout, and keep a margin at the bottom of the page so that the dock does not hide the content.' ,
        data : { title : 'A list (`items`)' } ,
        icons : { title : 'Small, without the names (`size="xs"`)' } ,
        large : { title : 'Large (`size="lg"`)' } ,
        colors : { title : 'Other colours (`className`)' } ,

        actions :
        {
            title : 'Actions (`variant="actions"`)' ,
            text  : 'Two buttons at the bottom of the screen, within reach of the thumb, the main one on the right. Fixed at the bottom, the dock keeps its room in the page and stays above the keyboard of the phone.' ,
        } ,
        compose : { title : 'Item by item (`DockItem`)' } ,

        featured :
        {
            title : 'The main action in the middle (`featured`)' ,
            text  : 'It stands out, and its name is only told to screen readers. “Contacts” leads to a section with `exact: false`: it stays lit on all its pages, this one included.' ,
        } ,

        badge :
        {
            title  : 'Badges (`badge`)' ,
            text   : 'A number, a zero, or a plain dot. Screen readers do not read the badge: the name of the item tells the count.' ,
            cart   : 'Basket, 3 items' ,
            inbox  : 'Messages, none' ,
            alerts : 'Alerts, new ones' ,
        } ,

        animated :
        {
            title  : 'Animated (`as`)' ,
            text   : 'With `as={ motion.nav }`, the dock rises from the bottom of the screen.' ,
            replay : 'Play again' ,
            aria   : 'Demonstration navigation' ,
        } ,
    } ,
} ;

export default dock ;
