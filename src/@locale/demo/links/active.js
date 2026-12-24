const active =
{
    fr :
    {
        title       : 'Quand un lien est-il allumé ?' ,
        text        : 'Vous êtes sur `{0}`. Le lien vers cette page est allumé et ne fait rien. Avec `exact={ false }`, un lien de section s’allume aussi sur ses sous-pages, et reste cliquable.' ,
        page        : 'Cette page' ,
        section     : '/components (`exact={ false }`)' ,
        exact       : '/components' ,
        root        : '/ (`exact={ false }`)' ,
        pageSays    : 'Allumé, le clic ne fait rien (`aria-current="page"`)' ,
        sectionSays : 'Allumé, le clic mène à la section (`aria-current="true"`)' ,
        exactSays   : 'Éteint' ,
        rootSays    : 'Éteint : l’accueil ne s’allume que sur lui-même' ,
    } ,

    en :
    {
        title       : 'When is a link lit?' ,
        text        : 'You are on `{0}`. The link to this page is lit and does nothing. With `exact={ false }`, a section link also lights up on its sub-pages, and can still be clicked.' ,
        page        : 'This page' ,
        section     : '/components (`exact={ false }`)' ,
        exact       : '/components' ,
        root        : '/ (`exact={ false }`)' ,
        pageSays    : 'Lit, the click does nothing (`aria-current="page"`)' ,
        sectionSays : 'Lit, the click leads to the section (`aria-current="true"`)' ,
        exactSays   : 'Off' ,
        rootSays    : 'Off: the home page only lights up on itself' ,
    } ,
} ;

export default active ;
