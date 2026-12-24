const accordion =
{
    fr :
    {
        arrow : { title : 'Avec une flèche (`icon="arrow"`)' , text : 'Une seule partie est ouverte à la fois.' } ,

        plus :
        {
            title : 'Avec un plus (`icon="plus"`)' ,
            text  : 'Le signe devient un moins quand la partie est ouverte.' ,
        } ,

        multiple :
        {
            title : 'Plusieurs parties ouvertes (`allowMultiple`)' ,
            text  : 'Ouvrir une partie ne ferme pas les autres.' ,
        } ,

        join :
        {
            title : 'Collées (`join`)' ,
            text  : 'Les parties se touchent, seuls les coins du groupe sont arrondis.' ,
        } ,
        disabled : { title : 'Une partie désactivée (`disabled`)' , text : 'La troisième ne s’ouvre pas.' } ,

        items :
        {
            account :
            {
                title   : 'Comment créer un compte ?' ,
                content : 'Cliquez sur « S’inscrire » en haut à droite, puis suivez les étapes.' ,
            } ,

            password :
            {
                title   : 'J’ai oublié mon mot de passe. Que faire ?' ,
                content : 'Cliquez sur « Mot de passe oublié » et suivez le lien reçu par e-mail.' ,
            } ,

            profile :
            {
                title   : 'Comment modifier mon profil ?' ,
                content : 'Ouvrez « Mon compte », puis « Modifier le profil ».' ,
            } ,
            blocked : { title : 'Cette partie est désactivée' , content : 'On ne peut pas lire ce texte.' } ,
        } ,
    } ,

    en :
    {
        arrow : { title : 'With an arrow (`icon="arrow"`)' , text : 'Only one part is open at a time.' } ,
        plus : { title : 'With a plus (`icon="plus"`)' , text : 'The sign becomes a minus when the part is open.' } ,

        multiple :
        {
            title : 'Several parts open (`allowMultiple`)' ,
            text  : 'Opening a part does not close the others.' ,
        } ,
        join : { title : 'Joined (`join`)' , text : 'The parts touch, only the corners of the group are rounded.' } ,
        disabled : { title : 'A disabled part (`disabled`)' , text : 'The third one does not open.' } ,

        items :
        {
            account :
            {
                title   : 'How do I create an account?' ,
                content : 'Click “Sign up” at the top right, then follow the steps.' ,
            } ,

            password :
            {
                title   : 'I forgot my password. What should I do?' ,
                content : 'Click “Forgot password” and follow the link sent by e-mail.' ,
            } ,

            profile :
            {
                title   : 'How do I change my profile?' ,
                content : 'Open “My account”, then “Edit the profile”.' ,
            } ,
            blocked : { title : 'This part is disabled' , content : 'This text cannot be read.' } ,
        } ,
    } ,
} ;

export default accordion ;
