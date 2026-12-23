const dateLabel =
{
    fr :
    {
        title  : 'Écrire une date' ,
        full   : 'En entier' ,
        opened : 'Ouvert : {0}' ,

        sentence : { title : 'Dans une phrase' , counted : 'Dernier inventaire : {0}' } ,

        day :
        {
            title   : 'Un jour sans heure' ,
            text    : '« {0} » est un jour, sans heure ni fuseau. Il est lu dans le fuseau de l’application : le serveur et le navigateur écrivent le même texte. Avec un format qui montre l’heure, on lirait minuit, une heure que personne n’a donnée ; `datePattern` écrit ce jour sans heure.' ,
            created : 'Créé : {0}' ,
        } ,

        relative :
        {
            title : 'Par rapport à maintenant' ,
            text  : 'Rechargez la page et regardez ces deux dates : elles arrivent du serveur écrites en entier, puis deviennent relatives.' ,
        } ,

        live :
        {
            title : 'Elle avance toute seule' ,
            text  : 'Cette date est prise à l’ouverture de la page : elle commence à « il y a quelques secondes », puis avance. Ici toutes les {0} secondes, une fois par minute par défaut.' ,
        } ,

        empty :
        {
            title      : 'Rien à écrire' ,
            alone      : 'Pas de date et pas de texte de remplacement : l’icône seule.' ,
            standIn    : 'Pas de date, avec un texte de remplacement :' ,
            never      : 'Jamais' ,
            unreadable : 'Une date illisible, avec un texte de remplacement :' ,
            unknown    : 'Inconnue' ,
        } ,

        meta :
        {
            title   : 'Création et modification' ,
            pair    : 'Les deux dates' ,
            one     : 'Une seule des deux, ou sous un autre nom' ,
            narrow  : 'À l’étroit' ,
            wraps   : 'Les deux dates passent à la ligne plutôt que de déborder : ce cadre fait 260 px de large.' ,
            none    : 'Aucune des deux' ,
            nothing : 'Une fiche sans ces dates n’affiche rien : il n’y a pas de ligne ci-dessous.' ,
        } ,
    } ,

    en :
    {
        title  : 'Date label' ,
        full   : 'In full' ,
        opened : 'Opened : {0}' ,

        sentence : { title : 'In a sentence' , counted : 'Last counted : {0}' } ,

        day :
        {
            title   : 'A day without an hour' ,
            text    : '“{0}” is a day, with no hour and no zone. It is read in the time zone of the application : the server and the browser write the same text. With a pattern that shows the hour it would read midnight, an hour nobody gave ; `datePattern` writes that day without it.' ,
            created : 'Created : {0}' ,
        } ,

        relative :
        {
            title : 'Relative to now' ,
            text  : 'Reload the page and watch these two dates : they come from the server written in full, then turn relative.' ,
        } ,

        live :
        {
            title : 'It moves on its own' ,
            text  : 'This date is taken when the page opens : it starts at “a few seconds ago”, then moves. Every {0} seconds here, once a minute by default.' ,
        } ,

        empty :
        {
            title      : 'Nothing to write' ,
            alone      : 'No date and no stand-in : the icon alone.' ,
            standIn    : 'No date, with a stand-in :' ,
            never      : 'Never' ,
            unreadable : 'An unreadable date, with a stand-in :' ,
            unknown    : 'Unknown' ,
        } ,

        meta :
        {
            title   : 'Created and modified' ,
            pair    : 'The two dates' ,
            one     : 'One of the two, or under another name' ,
            narrow  : 'In a narrow place' ,
            wraps   : 'The two dates wrap rather than overflow : this box is 260 px wide.' ,
            none    : 'Neither of the two' ,
            nothing : 'A record without these dates shows nothing : there is no row below.' ,
        } ,
    } ,
} ;

export default dateLabel ;
