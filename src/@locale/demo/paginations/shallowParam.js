const shallowParam =
{
    fr :
    {
        title : 'Écrire dans l’adresse' ,

        shallow :
        {
            title : 'Sans recharger (`useShallowParam`)' ,
            text  : 'Le tri s’écrit dans l’adresse (`?sort=…`) sans rien demander au serveur. Le bouton Précédent quitte la page au lieu de repasser par chaque tri. Rechargez : le tri est gardé.' ,
            twice : 'Les deux listes lisent le même paramètre : trier l’une trie l’autre.' ,
            sort  : 'Tri' ,
            name  : 'nom' ,
            date  : 'date' ,
            trees : { cedar : 'Cèdre' , alder : 'Aulne' , birch : 'Bouleau' , oak : 'Chêne' } ,
        } ,

        busy :
        {
            title  : 'En rechargeant (`BusyNavigationProvider`, `BusySurface`)' ,
            text   : 'Pendant le chargement, le bloc devient gris au moins 0,4 seconde et ne prend plus les clics. Le second bouton ne change pas de page : il fait un travail (`run`), puis relit les données.' ,
            next   : 'Page suivante (preview = {0})' ,
            reread : 'Relire, après 0,8 seconde de travail' ,
            value  : 'Données affichées pour `preview = {0}`.' ,
        } ,
    } ,

    en :
    {
        title : 'Writing in the address' ,

        shallow :
        {
            title : 'Without a reload (`useShallowParam`)' ,
            text  : 'The sort is written in the address (`?sort=…`) without asking the server anything. The Back button leaves the page instead of going through each sort again. Reload: the sort is kept.' ,
            twice : 'Both lists read the same parameter: sorting one sorts the other.' ,
            sort  : 'Sort' ,
            name  : 'name' ,
            date  : 'date' ,
            trees : { cedar : 'Cedar' , alder : 'Alder' , birch : 'Birch' , oak : 'Oak' } ,
        } ,

        busy :
        {
            title  : 'With a reload (`BusyNavigationProvider`, `BusySurface`)' ,
            text   : 'While it loads, the block turns grey for at least 0.4 seconds and takes no more clicks. The second button does not change the page: it does some work (`run`), then reads the data again.' ,
            next   : 'Next page (preview = {0})' ,
            reread : 'Read again, after 0.8 seconds of work' ,
            value  : 'Data shown for `preview = {0}`.' ,
        } ,
    } ,
} ;

export default shallowParam ;
