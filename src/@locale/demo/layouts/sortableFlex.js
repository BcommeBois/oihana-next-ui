const sortableFlex =
{
    fr :
    {
        tags :
        {
            title : 'Des étiquettes à déplacer' ,
            text  : 'On attrape l’étiquette entière. Au clavier : Espace pour la prendre, les flèches pour la déplacer, Espace pour la poser.' ,
        } ,

        steps :
        {
            title : 'Un ordre gardé par la page (`items`)' ,
            items : { audit : 'Audit' , code : 'Code' , test : 'Essais' , commit : 'Validation' , push : 'Envoi' } ,
        } ,
        column : { title : 'En colonne (`direction="col"`)' } ,

        handle :
        {
            title  : 'Avec une poignée (`handle`)' ,
            text   : 'On déplace par la poignée : le bouton de retrait reste cliquable.' ,
            remove : 'Retirer {0}' ,
        } ,

        props :
        {
            handle : 'Une poignée dans chaque élément. Désactivée par défaut : on attrape l’élément entier.' ,
            rest   : 'Toutes les autres options vont à `Flex`.' ,
        } ,
    } ,

    en :
    {
        tags :
        {
            title : 'Tags to move' ,
            text  : 'You grab the whole tag. With the keyboard: Space to take it, the arrows to move it, Space to put it down.' ,
        } ,

        steps :
        {
            title : 'An order kept by the page (`items`)' ,
            items : { audit : 'Audit' , code : 'Code' , test : 'Tests' , commit : 'Commit' , push : 'Push' } ,
        } ,
        column : { title : 'In a column (`direction="col"`)' } ,

        handle :
        {
            title  : 'With a handle (`handle`)' ,
            text   : 'You move by the handle: the remove button stays clickable.' ,
            remove : 'Remove {0}' ,
        } ,

        props :
        {
            handle : 'A handle in each item. Off by default: you grab the whole item.' ,
            rest   : 'All the other options go to `Flex`.' ,
        } ,
    } ,
} ;

export default sortableFlex ;
