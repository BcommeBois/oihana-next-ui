const removeAction =
{
    fr :
    {
        title       : 'Supprimer, avec confirmation' ,
        description : 'Chaque ligne est un lien ; le bouton de suppression ne le suit pas. Le premier livre demande de retaper son titre, le second une confirmation simple. La suppression attend une seconde et échoue une fois sur trois ; les toasts sont ceux de la démo.' ,
        toolbar     : 'Dans une barre de fiche, le bouton porte son mot :' ,
        confirm     : 'Supprimer le livre ?' ,
        sentence    : 'Le livre « {0} » quittera le catalogue.' ,
        typed       : 'Retapez le titre pour confirmer' ,
        done        : 'Livre « {0} » supprimé.' ,
        failed      : 'La suppression a échoué.' ,
        reset       : 'Remettre les livres' ,
        empty       : 'Plus aucun livre.' ,
    } ,

    en :
    {
        title       : 'Delete, with a confirmation' ,
        description : 'Each row is a link ; the delete button does not follow it. The first book asks for its title typed back, the second for a plain confirmation. The deletion waits a second and fails one time in three ; the toasts are the demo’s.' ,
        toolbar     : 'In a record toolbar, the button carries its word :' ,
        confirm     : 'Delete the book?' ,
        sentence    : 'The book “{0}” will leave the catalogue.' ,
        typed       : 'Type the title back to confirm' ,
        done        : 'Book “{0}” deleted.' ,
        failed      : 'The deletion failed.' ,
        reset       : 'Put the books back' ,
        empty       : 'No book left.' ,
    } ,
} ;

export default removeAction ;
