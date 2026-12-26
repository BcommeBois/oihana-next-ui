/**
 * Labels of the order tracking scenario.
 */
const tracking =
{
    fr :
    {
        intro : 'La suite de la commande passée dans le tunnel, livrée en deux colis. Choisissez un moment : tout l’écran suit. Démonstration seulement : rien ne quitte la page.' ,

        moment  : 'Moment' ,
        moments : { delivered : 'Livrée' , late : 'En retard' , moving : 'En route' , preparing : 'Préparation' } ,

        order   : 'Votre commande' ,
        invoice : 'Facture' ,
        steps   : { delivered : 'Livrée' , label : 'Avancement de la commande' , ordered : 'Commandée' , prepared : 'Préparée' , shipped : 'Expédiée' } ,

        parcel     : 'Colis {0}' ,
        expected   : 'Prévu {0}' ,
        arrived    : 'Livré' ,
        carrier    : 'Transport Exemple' ,
        journal    : 'Historique : {0}' ,
        events     : { delivered : 'Livré' , hub : 'Arrivé à l’agence' , out : 'En cours de livraison' , prepared : 'Préparé' , shipped : 'Parti de l’entrepôt' } ,
        items      : { armchair : 'Fauteuil en lin naturel' , lamp : 'Lampe à poser en laiton' , throw : 'Plaid en laine' } ,
        late       : '{0} a du retard. Nouvelle date : {1}.' ,
        lateReason : 'Retenu à l’agence, il repart à la prochaine tournée.' ,

        cancelled     : 'Commande {0} annulée' ,
        cancelledText : 'La commande est annulée. Le remboursement arrive sous cinq jours.' ,

        map :
        {
            title : 'Où sont les colis' ,
            label : 'Trajet des colis, de l’entrepôt à l’adresse de livraison' ,
            stops : { home : 'Votre adresse' , hub : 'Agence' , warehouse : 'Entrepôt' } ,
            note  : 'Les pointillés montrent l’ordre des étapes, pas la route.' ,
        } ,

        change :
        {
            title  : 'Avant le départ' ,
            day    : 'Autre jour de livraison' ,
            help   : 'Du lundi au vendredi, sauf les jours fériés.' ,
            cancel : 'Annuler la commande' ,
        } ,

        proof :
        {
            title     : 'Preuve de livraison' ,
            by        : 'Remis à' ,
            at        : 'Le' ,
            to        : 'Adresse' ,
            signature : 'Signature de Camille Martin' ,
        } ,

        help :
        {
            title  : 'Un souci ?' ,
            text   : 'Un colis abîmé, incomplet ou en retard : dites-le nous, avec une photo si possible.' ,
            report : 'Signaler un problème' ,
            sent   : 'Signalement envoyé : {0}. Nous répondons sous un jour ouvré.' ,
        } ,

        problem :
        {
            title     : 'Signaler un problème' ,
            reason    : 'Que se passe-t-il ?' ,
            reasons   : { damaged : 'Article abîmé' , late : 'Colis en retard' , missing : 'Article manquant' , wrong : 'Mauvais article' } ,
            note      : 'Précisions' ,
            photo     : 'Photos' ,
            photoHelp : 'Trois au plus.' ,
            send      : 'Envoyer' ,
        } ,

        used :
        {
            title : 'Construit avec' ,
            note  : 'Chaque lien mène à la page du composant.' ,
        } ,
    } ,

    en :
    {
        intro : 'What follows the order made in the checkout, delivered in two parcels. Choose a moment: the whole screen follows. A demonstration only: nothing leaves the page.' ,

        moment  : 'Moment' ,
        moments : { delivered : 'Delivered' , late : 'Late' , moving : 'On its way' , preparing : 'Preparing' } ,

        order   : 'Your order' ,
        invoice : 'Invoice' ,
        steps   : { delivered : 'Delivered' , label : 'Progress of the order' , ordered : 'Ordered' , prepared : 'Prepared' , shipped : 'Shipped' } ,

        parcel     : 'Parcel {0}' ,
        expected   : 'Expected {0}' ,
        arrived    : 'Delivered' ,
        carrier    : 'Example Transport' ,
        journal    : 'History: {0}' ,
        events     : { delivered : 'Delivered' , hub : 'Arrived at the depot' , out : 'Out for delivery' , prepared : 'Prepared' , shipped : 'Left the warehouse' } ,
        items      : { armchair : 'Natural linen armchair' , lamp : 'Brass table lamp' , throw : 'Wool throw' } ,
        late       : '{0} is late. New date: {1}.' ,
        lateReason : 'Held at the depot, it leaves with the next round.' ,

        cancelled     : 'Order {0} cancelled' ,
        cancelledText : 'The order is cancelled. The refund arrives within five days.' ,

        map :
        {
            title : 'Where the parcels are' ,
            label : 'The way of the parcels, from the warehouse to the delivery address' ,
            stops : { home : 'Your address' , hub : 'Depot' , warehouse : 'Warehouse' } ,
            note  : 'The dashes show the order of the stops, not the road.' ,
        } ,

        change :
        {
            title  : 'Before it leaves' ,
            day    : 'Another delivery day' ,
            help   : 'Monday to Friday, public holidays apart.' ,
            cancel : 'Cancel the order' ,
        } ,

        proof :
        {
            title     : 'Proof of delivery' ,
            by        : 'Handed to' ,
            at        : 'On' ,
            to        : 'Address' ,
            signature : 'Signature of Camille Martin' ,
        } ,

        help :
        {
            title  : 'Something wrong?' ,
            text   : 'A parcel damaged, incomplete or late: tell us, with a photo if you can.' ,
            report : 'Report a problem' ,
            sent   : 'Report sent: {0}. We answer within one working day.' ,
        } ,

        problem :
        {
            title     : 'Report a problem' ,
            reason    : 'What is wrong?' ,
            reasons   : { damaged : 'Damaged item' , late : 'Late parcel' , missing : 'Missing item' , wrong : 'Wrong item' } ,
            note      : 'Details' ,
            photo     : 'Photos' ,
            photoHelp : 'Three at most.' ,
            send      : 'Send' ,
        } ,

        used :
        {
            title : 'Built with' ,
            note  : 'Each link leads to the page of the component.' ,
        } ,
    } ,
} ;

export default tracking ;
