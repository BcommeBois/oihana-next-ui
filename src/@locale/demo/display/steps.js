const steps =
{
    fr :
    {
        steps : { cart : 'Panier' , address : 'Livraison' , payment : 'Paiement' , review : 'Confirmation' } ,
        none : 'aucune' ,

        funnel :
        {
            title    : 'Une commande, étape par étape (`current`)' ,
            text     : '`current` colore les étapes : passées, en cours, à venir. Cliquez sur une étape passée pour y revenir.' ,
            label    : 'Étapes de la commande' ,
            previous : 'Précédent' ,
            next     : 'Suivant' ,
            current  : 'Étape : {0}' ,
            note     : 'Le trait qui mène à l’étape en cours prend la couleur des étapes passées. Un lecteur d’écran annonce l’étape en cours (`aria-current="step"`).' ,
        } ,

        bubble :
        {
            title     : 'Le contenu du rond (`content`, `icon`)' ,
            text      : 'Un numéro par défaut, un signe avec `content`, ou une icône avec `icon`. Le texte de l’étape doit suffire : le numéro n’est pas toujours lu par un lecteur d’écran.' ,
            numbers   : 'Le numéro' ,
            signs     : 'Un signe, ou rien' ,
            icons     : 'Une icône' ,
            question  : 'Question' ,
            alert     : 'Alerte' ,
            valid     : 'Validé' ,
            empty     : 'Vide' ,
            favourite : 'Favori' ,
            sent      : 'Expédition' ,
        } ,

        direction :
        {
            title      : 'Le sens (`direction`)' ,
            responsive : 'En colonne sur un petit écran, en ligne ensuite' ,
        } ,

        free :
        {
            title  : 'Une couleur par étape' ,
            text   : 'Sans `current`, chaque étape garde sa propre couleur.' ,
            read   : 'Lecture du fichier' ,
            check  : 'Vérification' ,
            copy   : 'Copie' ,
            failed : 'Échec' ,
        } ,
    } ,

    en :
    {
        steps : { cart : 'Basket' , address : 'Shipping' , payment : 'Payment' , review : 'Confirmation' } ,
        none : 'none' ,

        funnel :
        {
            title    : 'An order, step by step (`current`)' ,
            text     : '`current` colours the steps: past, current, to come. Click a past step to go back to it.' ,
            label    : 'Steps of the order' ,
            previous : 'Previous' ,
            next     : 'Next' ,
            current  : 'Step: {0}' ,
            note     : 'The line that leads to the current step takes the colour of the past steps. A screen reader tells the current step (`aria-current="step"`).' ,
        } ,

        bubble :
        {
            title     : 'The content of the circle (`content`, `icon`)' ,
            text      : 'A number by default, a sign with `content`, or an icon with `icon`. The text of the step must be enough: a screen reader does not always read the number.' ,
            numbers   : 'The number' ,
            signs     : 'A sign, or nothing' ,
            icons     : 'An icon' ,
            question  : 'Question' ,
            alert     : 'Alert' ,
            valid     : 'Approved' ,
            empty     : 'Empty' ,
            favourite : 'Favourite' ,
            sent      : 'Dispatch' ,
        } ,

        direction :
        {
            title      : 'The direction (`direction`)' ,
            responsive : 'In a column on a small screen, then in a row' ,
        } ,

        free :
        {
            title  : 'A colour by step' ,
            text   : 'Without `current`, each step keeps its own colour.' ,
            read   : 'Reading the file' ,
            check  : 'Check' ,
            copy   : 'Copy' ,
            failed : 'Failure' ,
        } ,
    } ,
} ;

export default steps ;
