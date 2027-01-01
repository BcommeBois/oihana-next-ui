const actionsReveal =
{
    fr :
    {
        actions : { archive : 'Archiver' , copy : 'Copier' , remove : 'Supprimer' } ,
        files   : [ 'Contrat de location.pdf' , 'Facture de mars.pdf' ] ,

        row :
        {
            title : 'Des actions repliées (`ActionsReveal`)' ,
            text  : 'Le bouton ne bouge pas : un deuxième clic au même endroit replie tout. Échap aussi. Repliés, les boutons sont hors d’atteinte du clavier.' ,
        } ,

        lists :
        {
            title : 'Avec des listes, ouvert au départ (`defaultOpen`)' ,
            text  : 'Une fois dépliée, la zone ne coupe plus rien : les listes s’ouvrent en entier. Échap ferme d’abord la liste, puis replie les boutons.' ,
            label : 'Réglages' ,
        } ,
    } ,

    en :
    {
        actions : { archive : 'Archive' , copy : 'Copy' , remove : 'Delete' } ,
        files   : [ 'Rental agreement.pdf' , 'March invoice.pdf' ] ,

        row :
        {
            title : 'Folded actions (`ActionsReveal`)' ,
            text  : 'The button does not move : a second click at the same place folds it all. So does Escape. Folded, the buttons are out of reach of the keyboard.' ,
        } ,

        lists :
        {
            title : 'With lists, open at the start (`defaultOpen`)' ,
            text  : 'Once unfolded, nothing is cut any more : the lists open whole. Escape closes the list first, then folds the buttons.' ,
            label : 'Settings' ,
        } ,
    } ,
} ;

export default actionsReveal ;
