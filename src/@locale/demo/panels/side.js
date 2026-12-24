const side =
{
    fr :
    {
        close : 'Fermer' ,

        placement :
        {
            title      : 'La place et la largeur (`placement`, `width`)' ,
            text       : 'Le panneau s’ouvre à droite (`end`, par défaut) ou à gauche (`start`). Sur un téléphone, il prend tout l’écran.' ,
            width      : 'Largeur' ,
            openEnd    : 'Ouvrir à droite' ,
            openStart  : 'Ouvrir à gauche' ,
            endTitle   : 'Panneau de droite' ,
            startTitle : 'Panneau de gauche' ,
            endText    : 'Ouvert avec `placement="end"`. Seuls les coins intérieurs sont arrondis.' ,
            startText  : 'Ouvert avec `placement="start"`. Il passe au-dessus du menu de la page.' ,
        } ,

        mounted :
        {
            title      : 'Créé au moment du clic (`openOnMount`)' ,
            text       : 'Les deux panneaux glissent depuis la droite. Le second n’existe pas dans la page avant le clic, comme un panneau ouvert par l’adresse.' ,
            before     : 'Déjà dans la page' ,
            after      : 'Créé au clic' ,
            beforeText : 'Ce panneau était dans la page avant le clic, et `open()` l’a ouvert.' ,
            afterText  : 'Ce panneau vient d’être créé, et s’est ouvert tout seul.' ,
        } ,

        cart :
        {
            title  : 'Un panier (`footerNode`)' ,
            text   : 'Le titre et le total restent en place, seule la liste défile. Retirer un article ouvre une confirmation par-dessus le panneau : elle porte `portal`, sinon le navigateur fermerait aussi le panneau.' ,
            name   : 'Mon panier' ,
            open   : 'Ouvrir le panier' ,
            one    : '{0} article' ,
            many   : '{0} articles' ,
            order  : 'Commander' ,
            reset  : 'Réinitialiser' ,
            remove : 'Retirer' ,
            empty  : 'Le panier est vide.' ,
            ask    : 'Retirer cet article ?' ,
            said   : '{0} : cet article sera retiré du panier.' ,

            items :
            {
                coffee  : 'Café de Colombie, 1 kg' ,
                grinder : 'Moulin à café manuel' ,
                filters : 'Filtres en papier, par 100' ,
                scale   : 'Balance de précision, 0,1 g' ,
                flask   : 'Carafe isotherme, 1 L' ,
                kettle  : 'Bouilloire à col de cygne' ,
            } ,
        } ,
    } ,

    en :
    {
        close : 'Close' ,

        placement :
        {
            title      : 'The place and the width (`placement`, `width`)' ,
            text       : 'The panel opens on the right (`end`, by default) or on the left (`start`). On a phone, it takes the whole screen.' ,
            width      : 'Width' ,
            openEnd    : 'Open on the right' ,
            openStart  : 'Open on the left' ,
            endTitle   : 'Right panel' ,
            startTitle : 'Left panel' ,
            endText    : 'Opened with `placement="end"`. Only the inner corners are rounded.' ,
            startText  : 'Opened with `placement="start"`. It goes above the menu of the page.' ,
        } ,

        mounted :
        {
            title      : 'Made at the click (`openOnMount`)' ,
            text       : 'Both panels slide in from the right. The second one is not in the page before the click, like a panel opened by the address.' ,
            before     : 'Already in the page' ,
            after      : 'Made at the click' ,
            beforeText : 'This panel was in the page before the click, and `open()` opened it.' ,
            afterText  : 'This panel has just been made, and opened on its own.' ,
        } ,

        cart :
        {
            title  : 'A basket (`footerNode`)' ,
            text   : 'The title and the total stay in place, only the list scrolls. Removing an item opens a confirmation above the panel: it carries `portal`, otherwise the browser would close the panel too.' ,
            name   : 'My basket' ,
            open   : 'Open the basket' ,
            one    : '{0} item' ,
            many   : '{0} items' ,
            order  : 'Order' ,
            reset  : 'Reset' ,
            remove : 'Remove' ,
            empty  : 'The basket is empty.' ,
            ask    : 'Remove this item?' ,
            said   : '{0}: this item will be removed from the basket.' ,

            items :
            {
                coffee  : 'Colombian coffee, 1 kg' ,
                grinder : 'Hand coffee grinder' ,
                filters : 'Paper filters, by 100' ,
                scale   : 'Precision scale, 0.1 g' ,
                flask   : 'Insulated jug, 1 L' ,
                kettle  : 'Gooseneck kettle' ,
            } ,
        } ,
    } ,
} ;

export default side ;
