const retryState =
{
    fr :
    {
        title : '`RetryState`' ,
        text  : 'Une lecture qui échoue n’est pas une liste vide. Ce bloc dit ce qui s’est passé et propose de réessayer.' ,
        usual : 'Les textes par défaut' ,

        named :
        {
            title       : 'Vos textes (`title`, `description`, `icon`)' ,
            name        : 'Chiffres indisponibles' ,
            description : 'Les chiffres de cette année n’ont pas pu être chargés.' ,
        } ,

        own :
        {
            title       : 'Votre propre relance (`onRetry`)' ,
            text        : 'Sans `onRetry`, le bouton recharge la page. Ici, le deuxième essai réussit.' ,
            name        : 'Rapport indisponible' ,
            description : 'Le rapport n’a pas pu être lu.' ,
            done        : 'Lu à l’essai n° {0}.' ,
            again       : 'Échouer à nouveau' ,
        } ,

        off :
        {
            title       : 'Sans bouton (`showRetry={ false }`)' ,
            name        : 'Maintenance en cours' ,
            description : 'Ce bloc revient à la fin de la maintenance.' ,
        } ,
    } ,

    en :
    {
        title : '`RetryState`' ,
        text  : 'A read that fails is not an empty list. This block says what happened and offers to try again.' ,
        usual : 'The default texts' ,

        named :
        {
            title       : 'Your texts (`title`, `description`, `icon`)' ,
            name        : 'Figures unavailable' ,
            description : 'The figures for this year could not be loaded.' ,
        } ,

        own :
        {
            title       : 'Your own retry (`onRetry`)' ,
            text        : 'Without `onRetry`, the button reloads the page. Here, the second try works.' ,
            name        : 'Report unavailable' ,
            description : 'The report could not be read.' ,
            done        : 'Read on try no. {0}.' ,
            again       : 'Fail again' ,
        } ,

        off :
        {
            title       : 'Without a button (`showRetry={ false }`)' ,
            name        : 'Under maintenance' ,
            description : 'This block comes back at the end of the maintenance.' ,
        } ,
    } ,
} ;

export default retryState ;
