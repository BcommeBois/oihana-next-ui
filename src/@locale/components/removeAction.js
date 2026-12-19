/**
 * Default copy of {@link module:components/buttons/RemoveAction}.
 *
 * A screen that names what goes (« Delete the role “editors”? ») passes its
 * own words ; these are the last resort.
 */
const removeAction =
{
    fr :
    {
        agree       : 'Supprimer' ,
        description : 'Cette opération est irréversible.' ,
        label       : 'Supprimer' ,
        title       : 'Supprimer ?' ,
    } ,

    en :
    {
        agree       : 'Delete' ,
        description : 'This cannot be undone.' ,
        label       : 'Delete' ,
        title       : 'Delete?' ,
    } ,
} ;

export default removeAction ;
