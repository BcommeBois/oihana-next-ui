const contextMenu =
{
    fr :
    {
        intro     : 'Clic droit sur une carte, ou focus sur la carte puis la touche Menu / Maj + F10. Maj + clic droit garde le menu du navigateur. La zone autour des cartes a son propre menu : groundRef, un écouteur natif qui laisse les cartes à leur menu (skip).' ,
        noEntry   : 'Aucune entrée : le menu du navigateur' ,
        last      : 'Dernière action :' ,
        label     : 'Actions' ,
        cities    :
        {
            lisbon  : { name : 'Lisbonne' , country : 'Portugal' } ,
            kyoto   : { name : 'Kyoto'    , country : 'Japon' } ,
            quebec  : { name : 'Québec'   , country : 'Canada' } ,
            nairobi : { name : 'Nairobi'  , country : 'Kenya' } ,
        } ,
        items     :
        {
            open           : 'Ouvrir' ,
            openTab        : 'Ouvrir dans un nouvel onglet' ,
            download       : 'Télécharger la fiche' ,
            share          : 'Partager' ,
            copy           : 'Copier le nom' ,
            mail           : 'Par e-mail' ,
            favoriteAdd    : 'Ajouter aux favoris' ,
            favoriteRemove : 'Retirer des favoris' ,
            rename         : 'Renommer' ,
            delete         : 'Supprimer' ,
            add            : 'Ajouter une ville' ,
        } ,
        said      :
        {
            click  : 'Clic sur {0}' ,
            open   : 'Ouvrir {0}' ,
            copied : '{0} copié' ,
            rename : 'Renommer {0}' ,
            delete : 'Supprimer {0}' ,
            add    : 'Ajouter une ville' ,
        } ,
        modal     :
        {
            button : 'Une cible dans une modale' ,
            title  : 'Dans une modale' ,
            note   : 'Le menu s’ouvre dans la modale, au-dessus d’elle.' ,
        } ,
    } ,

    en :
    {
        intro     : 'Right click a card, or focus it and press the Menu key / Shift + F10. Shift + right click keeps the browser’s menu. The area around the cards has its own menu : groundRef, a native listener that leaves the cards to their menu (skip).' ,
        noEntry   : 'No entry : the browser’s menu' ,
        last      : 'Last action :' ,
        label     : 'Actions' ,
        cities    :
        {
            lisbon  : { name : 'Lisbon'  , country : 'Portugal' } ,
            kyoto   : { name : 'Kyoto'   , country : 'Japan' } ,
            quebec  : { name : 'Quebec'  , country : 'Canada' } ,
            nairobi : { name : 'Nairobi' , country : 'Kenya' } ,
        } ,
        items     :
        {
            open           : 'Open' ,
            openTab        : 'Open in a new tab' ,
            download       : 'Download the card' ,
            share          : 'Share' ,
            copy           : 'Copy the name' ,
            mail           : 'By email' ,
            favoriteAdd    : 'Add to favorites' ,
            favoriteRemove : 'Remove from favorites' ,
            rename         : 'Rename' ,
            delete         : 'Delete' ,
            add            : 'Add a city' ,
        } ,
        said      :
        {
            click  : 'Click on {0}' ,
            open   : 'Open {0}' ,
            copied : 'Copied {0}' ,
            rename : 'Rename {0}' ,
            delete : 'Delete {0}' ,
            add    : 'Add a city' ,
        } ,
        modal     :
        {
            button : 'A target inside a modal' ,
            title  : 'Inside a modal' ,
            note   : 'The menu opens inside the modal, above it.' ,
        } ,
    } ,
} ;

export default contextMenu ;
