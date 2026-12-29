const checkMatrix =
{
    fr :
    {
        title  : 'Des cases en lignes et en colonnes (`CheckMatrix`)' ,
        text   : 'Qui peut faire quoi. La réponse tarde un peu, exprès : la ligne attend, puis la case se coche.' ,
        label  : 'Équipe' ,
        locked : 'Cette équipe garde tous ses droits.' ,
        people : '{0} personnes' ,
        rights : { read : 'Lire' , write : 'Écrire' , share : 'Partager' , remove : 'Supprimer' } ,
        teams  : { board : 'Direction' , editors : 'Rédaction' , guests : 'Invités' } ,
        narrow : 'Dans un cadre étroit : le nom passe au-dessus des cases' ,
        tag    : 'Externe' ,
        help   : { label : 'Aide sur le partage' , text : 'Partager, c’est donner à une autre personne les droits que l’on a.' } ,
        holders :
        {
            owner : { title : 'Léa Martin' , subtitle : 'lea@example.com' } ,
            long  : { title : 'Maximilien de La Rochefoucauld-Montbel' , subtitle : 'maximilien.de.la.rochefoucauld@example.com' } ,
            link  : { title : 'Toute personne avec le lien' , subtitle : 'Sans compte' , note : 'Le lien ne marche plus après 30 jours.' } ,
        } ,
        none   : 'Sans ligne (`empty`)' ,
        empty  : 'Aucune équipe pour le moment.' ,
    } ,

    en :
    {
        title  : 'Check boxes in rows and columns (`CheckMatrix`)' ,
        text   : 'Who may do what. The answer is a little late, on purpose: the row waits, then the box is ticked.' ,
        label  : 'Team' ,
        locked : 'This team keeps all its rights.' ,
        people : '{0} people' ,
        rights : { read : 'Read' , write : 'Write' , share : 'Share' , remove : 'Delete' } ,
        teams  : { board : 'Board' , editors : 'Editors' , guests : 'Guests' } ,
        narrow : 'In a narrow frame: the name goes above the boxes' ,
        tag    : 'External' ,
        help   : { label : 'Help about sharing' , text : 'To share is to give someone else the rights you have.' } ,
        holders :
        {
            owner : { title : 'Lea Martin' , subtitle : 'lea@example.com' } ,
            long  : { title : 'Maximilian Featherstonehaugh-Cholmondeley' , subtitle : 'maximilian.featherstonehaugh@example.com' } ,
            link  : { title : 'Anyone with the link' , subtitle : 'Without an account' , note : 'The link stops working after 30 days.' } ,
        } ,
        none   : 'Without a row (`empty`)' ,
        empty  : 'No team for now.' ,
    } ,
} ;

export default checkMatrix ;
