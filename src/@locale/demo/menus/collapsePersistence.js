const collapsePersistence =
{
    fr :
    {
        items :
        {
            'group-a' : 'Groupe A' ,
            'a-menus' : 'Cette page' ,
            'a-other' : 'Une page fictive' ,
            'group-b' : 'Groupe B, fermé au départ' ,
            'b-one'   : 'B1' ,
            'b-two'   : 'B2' ,
        } ,

        open :
        {
            title : 'Tout ouvert (`defaultMode="open"`)' ,
            text  : 'Chaque groupe est ouvert au départ. Sans `storageKey`, rien n’est mémorisé.' ,
        } ,

        closed :
        {
            title : 'Tout fermé (`defaultMode="closed"`)' ,
            text  : 'Chaque groupe est fermé au départ. Avec `storageKey`, ceux que vous ouvrez le restent après un rechargement.' ,
        } ,

        auto :
        {
            title : 'Selon la page (`defaultMode="auto"`)' ,
            text  : 'Le groupe A s’ouvre parce qu’il contient cette page. Le groupe B reste fermé : il porte `defaultOpen={ false }`.' ,
        } ,
        memory : 'Rien n’est mémorisé.' ,
        empty  : '(rien pour l’instant)' ,
        clear  : 'Effacer et recharger' ,
    } ,

    en :
    {
        items :
        {
            'group-a' : 'Group A' ,
            'a-menus' : 'This page' ,
            'a-other' : 'A made-up page' ,
            'group-b' : 'Group B, closed at first' ,
            'b-one'   : 'B1' ,
            'b-two'   : 'B2' ,
        } ,

        open :
        {
            title : 'All open (`defaultMode="open"`)' ,
            text  : 'Every group is open at first. Without `storageKey`, nothing is remembered.' ,
        } ,

        closed :
        {
            title : 'All closed (`defaultMode="closed"`)' ,
            text  : 'Every group is closed at first. With `storageKey`, those you open stay so after a reload.' ,
        } ,

        auto :
        {
            title : 'By page (`defaultMode="auto"`)' ,
            text  : 'Group A opens because it holds this page. Group B stays closed: it carries `defaultOpen={ false }`.' ,
        } ,
        memory : 'Nothing is remembered.' ,
        empty  : '(nothing yet)' ,
        clear  : 'Clear and reload' ,
    } ,
} ;

export default collapsePersistence ;
