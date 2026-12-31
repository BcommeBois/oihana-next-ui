/**
 * Default labels of the sortable components — `SortableFlexItem`,
 * `SortableGridItem`, `SortableListRow`, `SortableTableRow` and
 * `SortableTreeItem`.
 *
 * One bundle for the five of them : they all draw the same drag handle and
 * were all declaring the same `'Drag to reorder'` string. A handle is a handle
 * whatever it drags, so naming it once is what keeps the five from drifting.
 *
 * The others are what a screen reader hears while an item is moved, `Kanban`
 * included. Nothing here shows on screen.
 */
const sortable =
{
    fr :
    {
        after            : 'après {0}' ,
        blocked          : 'Impossible d’aller plus loin.' ,
        cancelled        : 'Déplacement annulé : {0}, {1}.' ,
        column           : 'colonne {0}' ,
        draggable        : 'déplaçable' ,
        dropped          : 'Élément posé : {0}, {1}.' ,
        first            : 'en premier' ,
        handle           : 'Glisser pour réordonner' ,
        inside           : 'dans {0}' ,
        instructions     : 'Pour déplacer cet élément, appuyez sur Espace ou Entrée, puis sur les flèches. Espace ou Entrée le pose, Échap annule.' ,
        level            : 'niveau {0}' ,
        moved            : '{0}, {1}.' ,
        picked           : 'Élément pris : {0}, {1}.' ,
        position         : 'position {0} sur {1}' ,
        refused          : '{0} ne peut pas être posé ici.' ,
        root             : 'à la racine' ,
        toggle           : 'Déplier ou replier' ,
        treeInstructions : 'Pour déplacer cet élément, appuyez sur Espace ou Entrée. Haut et Bas le déplacent d’une ligne, Gauche et Droite d’un niveau. Espace ou Entrée le pose, Échap annule.' ,
    } ,

    en :
    {
        after            : 'after {0}' ,
        blocked          : 'No further that way.' ,
        cancelled        : 'Move cancelled : {0}, {1}.' ,
        column           : 'column {0}' ,
        draggable        : 'movable' ,
        dropped          : 'Item dropped : {0}, {1}.' ,
        first            : 'first' ,
        handle           : 'Drag to reorder' ,
        inside           : 'in {0}' ,
        instructions     : 'To move this item, press Space or Enter, then the arrow keys. Space or Enter drops it, Escape cancels.' ,
        level            : 'level {0}' ,
        moved            : '{0}, {1}.' ,
        picked           : 'Item picked up : {0}, {1}.' ,
        position         : 'position {0} of {1}' ,
        refused          : '{0} cannot be dropped here.' ,
        root             : 'at the top level' ,
        toggle           : 'Expand or collapse' ,
        treeInstructions : 'To move this item, press Space or Enter. Up and Down move it by one row, Left and Right by one level. Space or Enter drops it, Escape cancels.' ,
    } ,
} ;

export default sortable ;
