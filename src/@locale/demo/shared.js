/**
 * Texts that several demos share.
 */
const shared =
{
    fr :
    {
        props : { title : 'Les options' , name : 'Option' , type : 'Type' , text : 'Rôle' } ,

        empty : 'vide' ,

        sortable :
        {
            current    : 'Ordre actuel :' ,
            saveTitle  : 'Enregistrer l’ordre (`onReorder`)' ,
            saveText   : 'L’ordre change tout de suite, puis s’enregistre. Si l’enregistrement échoue, l’ordre d’avant revient.' ,
            fail       : 'Faire échouer l’enregistrement' ,
            saving     : 'Enregistrement…' ,
            reverted   : 'Échec, ordre d’avant remis' ,
            saved      : 'Enregistré : de la place {0} à la place {1}' ,
            items      : 'Les éléments, chacun avec un identifiant qui ne change pas. `items` les garde dans votre page, `defaultItems` dans le composant.' ,
            onReorder  : 'Appelée après un déplacement. Si elle renvoie une promesse qui échoue, l’ordre d’avant revient (avec `defaultItems`).' ,
            renderItem : 'Dessine un élément.' ,
            getItemId  : 'Où lire l’identifiant d’un élément. Par défaut, `item.id`.' ,
            getItemLabel : 'Le nom d’un élément pour un lecteur d’écran. Par défaut, son `label`, son `name` ou son `title`, sinon son texte.' ,
            disabled   : 'Interdit tous les déplacements.' ,
        } ,
    } ,

    en :
    {
        props : { title : 'The options' , name : 'Option' , type : 'Type' , text : 'Role' } ,

        empty : 'empty' ,

        sortable :
        {
            current    : 'Current order:' ,
            saveTitle  : 'Saving the order (`onReorder`)' ,
            saveText   : 'The order changes at once, then it is saved. If the save fails, the order from before comes back.' ,
            fail       : 'Make the save fail' ,
            saving     : 'Saving…' ,
            reverted   : 'Failed, order from before put back' ,
            saved      : 'Saved: from place {0} to place {1}' ,
            items      : 'The items, each with an identifier that does not change. `items` keeps them in your page, `defaultItems` in the component.' ,
            onReorder  : 'Called after a move. If it returns a promise that fails, the order from before comes back (with `defaultItems`).' ,
            renderItem : 'Draws an item.' ,
            getItemId  : 'Where to read the identifier of an item. By default, `item.id`.' ,
            getItemLabel : 'The name of an item for a screen reader. By default, its `label`, its `name` or its `title`, else its text.' ,
            disabled   : 'Forbids all the moves.' ,
        } ,
    } ,
} ;

export default shared ;
