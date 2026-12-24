import state from './state' ;

/**
 * Labels of the network demos.
 */
const network =
{
    state ,

    cachedQuery :
    {
        fr :
        {
            title      : 'Une réponse gardée en cache' ,
            intro      : 'createQueryCache crée un cache de réponses hors de tout composant ; useCachedQuery le lit et le remplit. Une réponse fraîche est servie sans requête, une réponse périmée est servie tout de suite puis relue dessous. Ici, un serveur simulé, trois régions gardées au plus, relues au bout de dix secondes.' ,
            tries      :
            [
                'Passez d’une région à l’autre puis revenez : la réponse revient sans requête (le compteur ne bouge pas).' ,
                'Attendez dix secondes et revenez : la liste s’affiche tout de suite, et l’heure de la réponse change une fois la relecture faite.' ,
                'Activez « Deux lecteurs » sur une région absente du cache : une seule requête pour les deux.' ,
                'En lent, cliquez vite sur deux régions : chaque réponse va à sa région, la mauvaise ne s’affiche jamais.' ,
                'Activez « Les requêtes échouent » puis Relire : la liste d’avant reste, avec l’erreur.' ,
            ] ,
            regions    :
            {
                africa   : 'Afrique' ,
                americas : 'Amériques' ,
                asia     : 'Asie' ,
                europe   : 'Europe' ,
                oceania  : 'Océanie' ,
            } ,
            slow       : 'Serveur lent' ,
            fail       : 'Les requêtes échouent' ,
            twice      : 'Deux lecteurs' ,
            sent       : '{0} requête(s) envoyée(s)' ,
            invalidate : 'Oublier cette région' ,
            clear      : 'Tout oublier' ,
            first      : 'Lecteur 1' ,
            second     : 'Lecteur 2' ,
            loading    : 'Chargement…' ,
            error      : 'La lecture a échoué' ,
            reload     : 'Relire' ,
            answeredAt : 'Réponse de {0}' ,
        } ,
        en :
        {
            title      : 'An answer kept in a cache' ,
            intro      : 'createQueryCache makes a cache of answers outside of any component ; useCachedQuery reads and fills it. A fresh answer is served without a request, a stale one is served at once and read again underneath. Here, a simulated server, three regions kept at most, read again after ten seconds.' ,
            tries      :
            [
                'Go from one region to another and back : the answer comes back without a request (the counter does not move).' ,
                'Wait ten seconds and come back : the list shows at once, and the time of the answer changes once read again.' ,
                'Turn on « Two readers » on a region the cache does not hold : one request for both.' ,
                'Slow, click two regions quickly : each answer goes to its region, the wrong one never shows.' ,
                'Turn on « Requests fail » then Reload : the list before stays, with the error.' ,
            ] ,
            regions    :
            {
                africa   : 'Africa' ,
                americas : 'Americas' ,
                asia     : 'Asia' ,
                europe   : 'Europe' ,
                oceania  : 'Oceania' ,
            } ,
            slow       : 'Slow server' ,
            fail       : 'Requests fail' ,
            twice      : 'Two readers' ,
            sent       : '{0} request(s) sent' ,
            invalidate : 'Forget this region' ,
            clear      : 'Forget all' ,
            first      : 'Reader 1' ,
            second     : 'Reader 2' ,
            loading    : 'Loading…' ,
            error      : 'The read failed' ,
            reload     : 'Reload' ,
            answeredAt : 'Answer of {0}' ,
        } ,
    } ,
} ;

export default network ;
