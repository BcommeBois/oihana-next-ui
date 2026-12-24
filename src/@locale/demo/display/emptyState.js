const emptyState =
{
    fr :
    {
        anatomy :
        {
            title       : 'Les parties (`icon`, `title`, `description`, `actions`)' ,
            text        : 'Aucune n’est obligatoire. L’icône est ignorée par les lecteurs d’écran, car le titre dit déjà tout.' ,
            none        : 'Aucune facture' ,
            description : 'Vos factures s’afficheront ici, la plus récente en premier.' ,
            create      : 'Créer une facture' ,
            note        : 'Le titre est un paragraphe, pas un titre de section. `titleAs` change sa balise quand l’état vide occupe toute une partie de la page.' ,
        } ,

        sizes :
        {
            title  : 'Les tailles (`size`)' ,
            text   : 'La taille change l’espace et l’icône, pas le texte. `sm` convient à un panneau, à une carte ou à un tableau.' ,
            none   : 'Rien pour l’instant.' ,
            cart   : 'Panier' ,
            empty  : 'Panier vide' ,
            browse : 'Voir le catalogue' ,
        } ,

        search :
        {
            title       : 'Une recherche sans résultat (`announce`)' ,
            text        : 'Écrivez un nom qui n’existe pas, « zzz » par exemple. Avec `announce`, un lecteur d’écran dit qu’il n’y a aucun résultat.' ,
            placeholder : 'Filtrer par client' ,
            count       : 'Résultats : {0}' ,
            none        : 'Aucun résultat' ,
            description : 'Rien ne correspond à « {0} ».' ,
            reset       : 'Effacer le filtre' ,
            note        : 'Une liste encore vide à l’ouverture de la page n’a pas besoin de `announce`.' ,
        } ,
    } ,

    en :
    {
        anatomy :
        {
            title       : 'The parts (`icon`, `title`, `description`, `actions`)' ,
            text        : 'None is required. The icon is ignored by screen readers, because the title already says everything.' ,
            none        : 'No invoice' ,
            description : 'Your invoices will show here, the most recent first.' ,
            create      : 'Create an invoice' ,
            note        : 'The title is a paragraph, not a section heading. `titleAs` changes its tag when the empty state takes a whole part of the page.' ,
        } ,

        sizes :
        {
            title  : 'The sizes (`size`)' ,
            text   : 'The size changes the space and the icon, not the text. `sm` suits a panel, a card or a table.' ,
            none   : 'Nothing for now.' ,
            cart   : 'Basket' ,
            empty  : 'Empty basket' ,
            browse : 'See the catalogue' ,
        } ,

        search :
        {
            title       : 'A search without a result (`announce`)' ,
            text        : 'Type a name that does not exist, “zzz” for example. With `announce`, a screen reader says that there is no result.' ,
            placeholder : 'Filter by customer' ,
            count       : 'Results: {0}' ,
            none        : 'No result' ,
            description : 'Nothing matches “{0}”.' ,
            reset       : 'Clear the filter' ,
            note        : 'A list that is still empty when the page opens does not need `announce`.' ,
        } ,
    } ,
} ;

export default emptyState ;
