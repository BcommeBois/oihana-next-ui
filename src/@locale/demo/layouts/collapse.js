const collapse =
{
    fr :
    {
        modes :
        {
            title    : 'Trois façons d’ouvrir (`mode`)' ,
            checkbox : '`CHECKBOX` : un clic ouvre, un autre ferme' ,
            focus    : '`FOCUS` : ouvert tant que le bloc est sélectionné' ,
            details  : '`DETAILS` : la balise du navigateur, dont le texte se trouve avec sa recherche' ,
        } ,

        icons :
        {
            title    : 'L’icône (`icon`)' ,
            arrow    : '`arrow`' ,
            plus     : '`plus`' ,
            none     : 'Sans icône' ,
            disabled : 'Désactivé (`disabled`)' ,
        } ,

        radio :
        {
            title : 'Un seul ouvert à la fois (`RADIO`)' ,
            text  : 'Les blocs qui portent le même `name` se ferment entre eux.' ,
        } ,
        forced : { title : 'Toujours ouvert ou toujours fermé' , open : '`open`' , close : '`close`' } ,

        styles :
        {
            title : 'L’apparence' ,
            plain : 'Sans bordure' ,
            focus : 'Une couleur quand il est sélectionné' ,
            peer  : 'Une couleur quand il est ouvert' ,
            left  : 'L’icône à gauche' ,
        } ,

        questions :
        {
            account :
            {
                title : 'Comment créer un compte ?' ,
                text  : 'Cliquez sur « S’inscrire » en haut à droite, puis suivez les étapes.' ,
            } ,

            password :
            {
                title : 'Comment changer mon mot de passe ?' ,
                text  : 'Cliquez sur « Mot de passe oublié » et suivez le lien reçu par e-mail.' ,
            } ,
            payment : { title : 'Comment peut-on payer ?' , text : 'Par carte, par PayPal ou par virement.' } ,
            shipping : { title : 'La livraison est-elle comprise ?' , text : 'Oui, à partir de 50 € d’achat.' } ,

            cancel :
            {
                title : 'Puis-je arrêter mon abonnement ?' ,
                text  : 'Oui, à tout moment et sans frais, depuis votre compte.' ,
            } ,
            refund : { title : 'Puis-je être remboursé ?' , text : 'Oui, pendant 30 jours après l’achat.' } ,
            hours : { title : 'Quels sont vos horaires ?' , text : 'Du lundi au vendredi, de 9 h à 18 h.' } ,
            place : { title : 'Où êtes-vous ?' , text : 'À Nantes, avec un second bureau à Lyon.' } ,

            abroad :
            {
                title : 'Livrez-vous à l’étranger ?' ,
                text  : 'Oui, dans une centaine de pays. Le délai dépend du pays.' ,
            } ,

            track :
            {
                title : 'Comment suivre ma commande ?' ,
                text  : 'Un numéro de suivi arrive par e-mail au départ du colis.' ,
            } ,
        } ,
        disabled : { title : 'Ce bloc est désactivé' , text : 'On ne peut pas lire ce texte.' } ,
        opened : { title : 'Toujours ouvert' , text : 'Un clic ne le ferme pas.' } ,
        closed : { title : 'Toujours fermé' , text : 'Un clic ne l’ouvre pas.' } ,
        try : { title : 'Cliquez ici' , text : 'La couleur a changé.' } ,
        moved : { title : 'L’icône est à gauche' , text : '`titleClassName` déplace l’icône avec des classes.' } ,
    } ,

    en :
    {
        modes :
        {
            title    : 'Three ways to open (`mode`)' ,
            checkbox : '`CHECKBOX`: a click opens, another closes' ,
            focus    : '`FOCUS`: open as long as the block is selected' ,
            details  : '`DETAILS`: the tag of the browser, whose text its search can find' ,
        } ,

        icons :
        {
            title    : 'The icon (`icon`)' ,
            arrow    : '`arrow`' ,
            plus     : '`plus`' ,
            none     : 'Without an icon' ,
            disabled : 'Disabled (`disabled`)' ,
        } ,

        radio :
        {
            title : 'Only one open at a time (`RADIO`)' ,
            text  : 'The blocks with the same `name` close one another.' ,
        } ,
        forced : { title : 'Always open or always closed' , open : '`open`' , close : '`close`' } ,

        styles :
        {
            title : 'The look' ,
            plain : 'Without a border' ,
            focus : 'A colour when it is selected' ,
            peer  : 'A colour when it is open' ,
            left  : 'The icon on the left' ,
        } ,

        questions :
        {
            account :
            {
                title : 'How do I create an account?' ,
                text  : 'Click “Sign up” at the top right, then follow the steps.' ,
            } ,

            password :
            {
                title : 'How do I change my password?' ,
                text  : 'Click “Forgot password” and follow the link sent by e-mail.' ,
            } ,
            payment : { title : 'How can I pay?' , text : 'By card, by PayPal or by bank transfer.' } ,
            shipping : { title : 'Is shipping included?' , text : 'Yes, from €50 of purchases.' } ,

            cancel :
            {
                title : 'Can I stop my subscription?' ,
                text  : 'Yes, at any time and free of charge, from your account.' ,
            } ,
            refund : { title : 'Can I get a refund?' , text : 'Yes, for 30 days after the purchase.' } ,
            hours : { title : 'What are your opening hours?' , text : 'Monday to Friday, 9 am to 6 pm.' } ,
            place : { title : 'Where are you?' , text : 'In Nantes, with a second office in Lyon.' } ,

            abroad :
            {
                title : 'Do you ship abroad?' ,
                text  : 'Yes, to about a hundred countries. The delay depends on the country.' ,
            } ,

            track :
            {
                title : 'How do I follow my order?' ,
                text  : 'A tracking number comes by e-mail when the parcel leaves.' ,
            } ,
        } ,
        disabled : { title : 'This block is disabled' , text : 'This text cannot be read.' } ,
        opened : { title : 'Always open' , text : 'A click does not close it.' } ,
        closed : { title : 'Always closed' , text : 'A click does not open it.' } ,
        try : { title : 'Click here' , text : 'The colour has changed.' } ,
        moved : { title : 'The icon is on the left' , text : '`titleClassName` moves the icon with classes.' } ,
    } ,
} ;

export default collapse ;
