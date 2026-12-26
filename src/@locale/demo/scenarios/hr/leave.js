/**
 * Labels of the leave scenario.
 */
const leave =
{
    fr :
    {
        intro : 'Les congés d’une équipe de six personnes, vus des deux côtés. Démonstration seulement : rien ne quitte la page.' ,

        side     : 'Point de vue' ,
        employee : 'Salarié' ,
        manager  : 'Responsable ({0})' ,

        day  : '{0} jour' ,
        days : '{0} jours' ,

        types    : { family : 'Événement familial' , paid : 'Congés payés' , rest : 'RTT' , unpaid : 'Sans solde' } ,
        statuses : { accepted : 'Accepté' , refused : 'Refusé' , waiting : 'En attente' } ,
        pending  : '{0} (en attente)' ,

        left : 'Reste : {0}' ,
        asks : 'Dont {0} en attente, déjà retirés' ,
        none : 'Aucune demande en attente' ,

        form :
        {
            title       : 'Nouvelle demande' ,
            type        : 'Type de congé' ,
            dates       : 'Du … au …' ,
            first       : 'Premier jour' ,
            fromMorning : 'Dès le matin' ,
            fromNoon    : 'À partir de midi' ,
            last        : 'Dernier jour' ,
            toEvening   : 'Toute la journée' ,
            toNoon      : 'Jusqu’à midi' ,
            note        : 'Un mot pour le responsable' ,
            cost        : 'Cette demande compte' ,
            nothing     : 'Il n’y a aucun jour travaillé dans ces dates.' ,
            taken       : 'Vous avez déjà une demande à ces dates.' ,
            short       : 'Il ne vous reste que {0}.' ,
            away        : 'Déjà absents ou en attente à ces dates : {0}.' ,
            send        : 'Envoyer la demande' ,
        } ,

        mine     : 'Mes demandes' ,
        sent     : 'Demande envoyée : {0}' ,
        waiting  : 'À traiter' ,
        nothing  : 'Aucune demande à traiter' ,
        away     : 'Absents ces jours-là : {0}' ,
        quote    : '« {0} »' ,
        nobody   : 'Personne d’autre n’est absent ces jours-là' ,
        accept   : 'Accepter' ,
        refuse   : 'Refuser' ,
        accepted : 'Congé de {0} accepté' ,
        refused  : 'Congé de {0} refusé' ,

        refusal    : 'Refuser le congé de {0}' ,
        reason     : 'Motif' ,
        reasonHelp : 'La personne le lira dans sa demande.' ,

        notes   : { family : 'Mariage de ma sœur.' , friday : 'Pour un long week-end.' , trip : 'Voyage prévu de longue date.' } ,
        reasons : { crowded : 'Trop de monde absent cette semaine-là.' } ,

        planning : 'Planning de l’équipe' ,
        rule     : 'Les jours comptés vont du lundi au vendredi, sans les jours fériés français.' ,

        used :
        {
            title : 'Construit avec' ,
            note  : 'Chaque lien mène à la page du composant.' ,
        } ,
    } ,

    en :
    {
        intro : 'The leave of a team of six people, seen from both sides. A demonstration only: nothing leaves the page.' ,

        side     : 'Seen by' ,
        employee : 'Employee' ,
        manager  : 'Manager ({0})' ,

        day  : '{0} day' ,
        days : '{0} days' ,

        types    : { family : 'Family event' , paid : 'Paid leave' , rest : 'Rest days' , unpaid : 'Unpaid leave' } ,
        statuses : { accepted : 'Accepted' , refused : 'Refused' , waiting : 'Waiting' } ,
        pending  : '{0} (waiting)' ,

        left : 'Left: {0}' ,
        asks : '{0} waiting, already taken off' ,
        none : 'No request waiting' ,

        form :
        {
            title       : 'New request' ,
            type        : 'Kind of leave' ,
            dates       : 'From … to …' ,
            first       : 'First day' ,
            fromMorning : 'From the morning' ,
            fromNoon    : 'From noon' ,
            last        : 'Last day' ,
            toEvening   : 'The whole day' ,
            toNoon      : 'Until noon' ,
            note        : 'A word for the manager' ,
            cost        : 'This request counts for' ,
            nothing     : 'There is no worked day in these dates.' ,
            taken       : 'You already have a request on these dates.' ,
            short       : 'You only have {0} left.' ,
            away        : 'Already away or waiting on these dates: {0}.' ,
            send        : 'Send the request' ,
        } ,

        mine     : 'My requests' ,
        sent     : 'Request sent: {0}' ,
        waiting  : 'To answer' ,
        nothing  : 'No request to answer' ,
        away     : 'Away on these days: {0}' ,
        quote    : '“{0}”' ,
        nobody   : 'Nobody else is away on these days' ,
        accept   : 'Accept' ,
        refuse   : 'Refuse' ,
        accepted : 'Leave of {0} accepted' ,
        refused  : 'Leave of {0} refused' ,

        refusal    : 'Refuse the leave of {0}' ,
        reason     : 'Reason' ,
        reasonHelp : 'The person will read it in the request.' ,

        notes   : { family : 'My sister’s wedding.' , friday : 'For a long week-end.' , trip : 'A trip planned long ago.' } ,
        reasons : { crowded : 'Too many people away that week.' } ,

        planning : 'Planning of the team' ,
        rule     : 'The days counted are Monday to Friday, without the public holidays of France.' ,

        used :
        {
            title : 'Built with' ,
            note  : 'Each link leads to the page of the component.' ,
        } ,
    } ,
} ;

export default leave ;
