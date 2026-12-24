const dropdown =
{
    fr :
    {
        items :
        {
            file     : 'Fichier' ,
            open     : 'Ouvrir' ,
            edit     : 'Modifier' ,
            copy     : 'Dupliquer' ,
            delete   : 'Supprimer' ,
            profile  : 'Profil' ,
            settings : 'Réglages' ,
            logout   : 'Se déconnecter' ,
        } ,
        last : 'Dernière action :' ,

        actions :
        {
            title : 'Des actions (`items`)' ,
            label : 'Actions' ,
            text  : 'Un titre, un trait de séparation et une entrée désactivée.' ,
        } ,

        links :
        {
            title : 'Des liens, dont un actif' ,
            label : 'Compte' ,
            text  : '« Profil » est marqué comme la page courante.' ,
        } ,

        trigger :
        {
            title : 'Un autre bouton (`trigger`)' ,
            text  : 'Avec `autoPosition`, le menu s’ouvre là où il y a la place.' ,
        } ,

        controlled :
        {
            title   : 'Ouvert par la page (`open`)' ,
            label   : 'Menu' ,
            openIt  : 'Ouvrir le menu' ,
            closeIt : 'Fermer le menu' ,
        } ,
        free : { title : 'Un contenu libre (`children`)' , label : 'Contenu libre' , act : 'Agir puis refermer' } ,

        native :
        {
            title  : 'Un lien ordinaire (`native`)' ,
            label  : 'Liens' ,
            client : 'Sans recharger la page' ,
            reload : 'En rechargeant la page' ,
            text   : '`native` donne une vraie balise `<a>`, sans préchargement. C’est ce qu’il faut à une adresse qui agit, comme une déconnexion : le préchargement la déclencherait tout seul.' ,
        } ,
    } ,

    en :
    {
        items :
        {
            file     : 'File' ,
            open     : 'Open' ,
            edit     : 'Edit' ,
            copy     : 'Duplicate' ,
            delete   : 'Delete' ,
            profile  : 'Profile' ,
            settings : 'Settings' ,
            logout   : 'Log out' ,
        } ,
        last : 'Last action:' ,

        actions :
        {
            title : 'Actions (`items`)' ,
            label : 'Actions' ,
            text  : 'A title, a divider and a disabled entry.' ,
        } ,

        links :
        {
            title : 'Links, one of them active' ,
            label : 'Account' ,
            text  : '“Profile” is marked as the current page.' ,
        } ,

        trigger :
        {
            title : 'Another button (`trigger`)' ,
            text  : 'With `autoPosition`, the menu opens where there is room.' ,
        } ,

        controlled :
        {
            title   : 'Opened by the page (`open`)' ,
            label   : 'Menu' ,
            openIt  : 'Open the menu' ,
            closeIt : 'Close the menu' ,
        } ,
        free : { title : 'Free content (`children`)' , label : 'Free content' , act : 'Act, then close' } ,

        native :
        {
            title  : 'An ordinary link (`native`)' ,
            label  : 'Links' ,
            client : 'Without a reload' ,
            reload : 'With a reload' ,
            text   : '`native` gives a real `<a>` tag, without prefetch. An address that acts, such as a log out, needs it: the prefetch would trigger it on its own.' ,
        } ,
    } ,
} ;

export default dropdown ;
