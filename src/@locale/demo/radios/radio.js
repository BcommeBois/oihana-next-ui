const radio =
{
    fr :
    {
        simple : { title : 'Simple' , option : 'Choix {0}' } ,

        position :
        {
            title : 'La place du texte (`labelPosition`)' ,
            left  : 'Texte à gauche' ,
            right : 'Texte à droite' ,
        } ,
        sizes  : 'Les tailles (`size`)' ,
        colors : 'Les couleurs (`color`)' ,

        helper :
        {
            title    : 'Avec une aide (`helper`)' ,
            free     : 'Offre gratuite' ,
            freeHelp : 'Pour essayer le service.' ,
            pro      : 'Offre pro' ,
            proHelp  : 'Pour les professionnels et les petites équipes.' ,
        } ,
        disabled : { title : 'Désactivé (`disabled`)' , off : 'Désactivé, non choisi' , on : 'Désactivé, choisi' } ,

        plans :
        {
            title          : 'Un groupe en colonne (`RadioGroup`)' ,
            label          : 'Choisissez une offre' ,
            chosen         : 'Offre choisie :' ,
            free           : 'Gratuite' ,
            freeHelp       : '{0} par mois, fonctions de base' ,
            pro            : 'Pro' ,
            proHelp        : '{0} par mois, toutes les fonctions' ,
            enterprise     : 'Entreprise' ,
            enterpriseHelp : 'Tarif sur demande' ,
        } ,

        garment :
        {
            title  : 'Un groupe en ligne (`layout="horizontal"`)' ,
            label  : 'Choisissez une taille' ,
            chosen : 'Taille choisie :' ,
        } ,

        delivery :
        {
            title         : 'Un groupe en grille (`layout="grid"`)' ,
            legend        : 'Livraison' ,
            standard      : 'Livraison standard' ,
            standardHelp  : '5 à 7 jours ouvrés' ,
            express       : 'Livraison rapide' ,
            expressHelp   : '2 à 3 jours ouvrés' ,
            overnight     : 'Livraison le lendemain' ,
            overnightHelp : 'Le jour ouvré suivant' ,
            pickup        : 'Retrait en magasin' ,
            pickupHelp    : 'Prêt en 2 heures' ,
        } ,

        uses :
        {
            title : 'Des exemples d’usage' ,

            payment :
            {
                title      : 'Moyen de paiement' ,
                card       : '💳 Carte bancaire' ,
                paypal     : '🅿️ PayPal' ,
                paypalHelp : 'Payer avec votre compte PayPal' ,
                bank       : '🏦 Virement' ,
                bankHelp   : 'Depuis votre compte bancaire' ,
                next       : 'Continuer' ,
            } ,

            subscription :
            {
                title       : 'Abonnement' ,
                monthly     : 'Au mois' ,
                perMonth    : '/ mois' ,
                monthlyText : 'Sans engagement' ,
                yearly      : 'À l’année' ,
                perYear     : '/ an' ,
                yearlyText  : 'Deux mois offerts' ,
                best        : 'Le plus avantageux' ,
                submit      : 'S’abonner' ,
            } ,

            survey :
            {
                title     : 'Votre avis' ,
                question  : 'Êtes-vous satisfait de notre service ?' ,

                answers :
                [
                    '⭐⭐⭐⭐⭐ Très satisfait' ,
                    '⭐⭐⭐⭐ Satisfait' ,
                    '⭐⭐⭐ Assez satisfait' ,
                    '⭐⭐ Peu satisfait' ,
                    '⭐ Pas satisfait' ,
                ] ,
                recommend : 'Nous conseilleriez-vous à un ami ?' ,
                yes       : '👍 Oui' ,
                no        : '👎 Non' ,
                maybe     : '🤔 Peut-être' ,
                submit    : 'Envoyer' ,
            } ,
        } ,
    } ,

    en :
    {
        simple : { title : 'Simple' , option : 'Choice {0}' } ,

        position :
        {
            title : 'The place of the text (`labelPosition`)' ,
            left  : 'Text on the left' ,
            right : 'Text on the right' ,
        } ,
        sizes  : 'The sizes (`size`)' ,
        colors : 'The colours (`color`)' ,

        helper :
        {
            title    : 'With a help text (`helper`)' ,
            free     : 'Free plan' ,
            freeHelp : 'To try the service.' ,
            pro      : 'Pro plan' ,
            proHelp  : 'For professionals and small teams.' ,
        } ,
        disabled : { title : 'Disabled (`disabled`)' , off : 'Disabled, not chosen' , on : 'Disabled, chosen' } ,

        plans :
        {
            title          : 'A group in a column (`RadioGroup`)' ,
            label          : 'Choose a plan' ,
            chosen         : 'Chosen plan:' ,
            free           : 'Free' ,
            freeHelp       : '{0} a month, basic features' ,
            pro            : 'Pro' ,
            proHelp        : '{0} a month, all the features' ,
            enterprise     : 'Enterprise' ,
            enterpriseHelp : 'Price on request' ,
        } ,

        garment :
        {
            title  : 'A group in a row (`layout="horizontal"`)' ,
            label  : 'Choose a size' ,
            chosen : 'Chosen size:' ,
        } ,

        delivery :
        {
            title         : 'A group in a grid (`layout="grid"`)' ,
            legend        : 'Delivery' ,
            standard      : 'Standard delivery' ,
            standardHelp  : '5 to 7 working days' ,
            express       : 'Fast delivery' ,
            expressHelp   : '2 to 3 working days' ,
            overnight     : 'Next-day delivery' ,
            overnightHelp : 'The next working day' ,
            pickup        : 'Store pickup' ,
            pickupHelp    : 'Ready in 2 hours' ,
        } ,

        uses :
        {
            title : 'Examples of use' ,

            payment :
            {
                title      : 'Payment method' ,
                card       : '💳 Bank card' ,
                paypal     : '🅿️ PayPal' ,
                paypalHelp : 'Pay with your PayPal account' ,
                bank       : '🏦 Bank transfer' ,
                bankHelp   : 'From your bank account' ,
                next       : 'Continue' ,
            } ,

            subscription :
            {
                title       : 'Subscription' ,
                monthly     : 'Monthly' ,
                perMonth    : '/ month' ,
                monthlyText : 'Cancel at any time' ,
                yearly      : 'Yearly' ,
                perYear     : '/ year' ,
                yearlyText  : 'Two months free' ,
                best        : 'Best value' ,
                submit      : 'Subscribe' ,
            } ,

            survey :
            {
                title     : 'Your opinion' ,
                question  : 'Are you happy with our service?' ,
                answers   : [ '⭐⭐⭐⭐⭐ Very happy' , '⭐⭐⭐⭐ Happy' , '⭐⭐⭐ Fairly happy' , '⭐⭐ Not very happy' , '⭐ Not happy' ] ,
                recommend : 'Would you recommend us to a friend?' ,
                yes       : '👍 Yes' ,
                no        : '👎 No' ,
                maybe     : '🤔 Maybe' ,
                submit    : 'Send' ,
            } ,
        } ,
    } ,
} ;

export default radio ;
