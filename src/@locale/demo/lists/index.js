import basic     from './basic' ;
import indexRail from './indexRail' ;
import sortable  from './sortable' ;

/**
 * Labels of the list demos.
 */
const lists =
{
    basic ,
    indexRail ,

    gestures :
    {
        fr :
        {
            swipe :
            {
                title     : 'Balayer une ligne' ,
                text      : 'Vers la droite, la tâche est faite ; vers la gauche, elle est retirée — mais la ligne s’arrête sur un bouton, pour qu’un geste maladroit ne supprime rien. Les mêmes actions sont dans les boutons de la ligne : le geste est une commodité, jamais le seul chemin.' ,
                check     : 'Fait' ,
                undo      : 'À refaire' ,
                remove    : 'Retirer' ,
                reset     : 'Remettre les tâches' ,
                done      : '« {0} » faite.' ,
                removed   : '« {0} » retirée.' ,
                doneState : 'fait' ,
                todoState : 'à faire' ,
                help      : 'À la souris, glissez la ligne ; au doigt, balayez. Échap ou un tap ailleurs referme une ligne ouverte.' ,
                tasks     :
                {
                    oak     : 'Compter les planches de chêne' ,
                    batten  : 'Ranger les tasseaux' ,
                    panel   : 'Vérifier les panneaux' ,
                    screws  : 'Commander des vis' ,
                    glue    : 'Remplacer la colle' ,
                    varnish : 'Tester le vernis' ,
                } ,
            } ,

            pull :
            {
                title    : 'Tirer pour actualiser' ,
                text     : 'En haut de la liste, tirez vers le bas : la flèche se retourne au seuil, relâchez, la liste se recharge (1,5 s simulée). En bas, le défilement infini charge la suite : les deux gestes sur la même liste.' ,
                count    : 'Lignes : {0} · actualisations : {1}' ,
                item     : 'Mission {0}' ,
                subtitle : 'actualisation {0}' ,
                end      : 'Fin de la liste' ,
                help     : 'Au doigt seulement — à la souris, le bouton. Sur Android, le tirer-pour-recharger natif de Chrome est neutralisé dans la zone (overscroll-behavior).' ,
            } ,
        } ,
        en :
        {
            swipe :
            {
                title     : 'Swipe a row' ,
                text      : 'To the right, the task is done; to the left, it is removed — but the row stops on a button, so a clumsy gesture deletes nothing. The same actions sit in the row’s buttons: the gesture is a convenience, never the only way.' ,
                check     : 'Done' ,
                undo      : 'Undo' ,
                remove    : 'Remove' ,
                reset     : 'Put the tasks back' ,
                done      : '« {0} » done.' ,
                removed   : '« {0} » removed.' ,
                doneState : 'done' ,
                todoState : 'to do' ,
                help      : 'With a mouse, drag the row; with a finger, swipe. Escape or a tap elsewhere closes an open row.' ,
                tasks     :
                {
                    oak     : 'Count the oak boards' ,
                    batten  : 'Put the battens away' ,
                    panel   : 'Check the panels' ,
                    screws  : 'Order screws' ,
                    glue    : 'Replace the glue' ,
                    varnish : 'Test the varnish' ,
                } ,
            } ,

            pull :
            {
                title    : 'Pull to refresh' ,
                text     : 'At the top of the list, pull down: the arrow turns at the threshold, let go, the list loads again (1.5 s simulated). At the bottom, infinite scrolling loads more: both gestures on one list.' ,
                count    : 'Rows: {0} · refreshes: {1}' ,
                item     : 'Mission {0}' ,
                subtitle : 'refresh {0}' ,
                end      : 'End of the list' ,
                help     : 'With a finger only — with a mouse, the button. On Android, Chrome’s native pull-to-refresh is turned off inside the box (overscroll-behavior).' ,
            } ,
        } ,
    } ,
    selection :
    {
        fr :
        {
            title    : 'Sélectionner plusieurs lignes' ,
            text     : 'Cochez une tuile, puis agissez sur toute la sélection. Pendant une sélection, un clic coche au lieu d’ouvrir. Maj + clic coche une plage, Ctrl ou Cmd + clic coche sans ouvrir. Au doigt, un appui long lance la sélection. Échap ou ✕ la vide ; changer l’ordre aussi.' ,
            open     : '« {0} » ouvert.' ,
            archive  : 'Archiver' ,
            flag     : 'Marquer' ,
            archived : 'Archivés : {0}.' ,
            flagged  : 'Marqués : {0}.' ,
            sortAsc  : 'A → Z' ,
            sortDesc : 'Z → A' ,
            select   : 'Sélectionner' ,
            mouse    : 'Appui long à la souris aussi' ,
            reset    : 'Remettre les fichiers' ,
            empty    : 'Plus rien à sélectionner.' ,
            check    : 'Cocher « {0} »' ,
            help     : 'Le hook ne connaît que des clés ; l’ordre de la plage est celui de la liste affichée.' ,
        } ,
        en :
        {
            title    : 'Select several rows' ,
            text     : 'Tick a tile, then act on the whole selection. During a selection, a click ticks instead of opening. Shift + click ticks a range, Ctrl or Cmd + click ticks without opening. With a finger, a long press starts the selection. Escape or ✕ clears it; so does changing the order.' ,
            open     : '“{0}” opened.' ,
            archive  : 'Archive' ,
            flag     : 'Flag' ,
            archived : '{0} archived.' ,
            flagged  : '{0} flagged.' ,
            sortAsc  : 'A → Z' ,
            sortDesc : 'Z → A' ,
            select   : 'Select' ,
            mouse    : 'Long press with the mouse too' ,
            reset    : 'Put the files back' ,
            empty    : 'Nothing left to select.' ,
            check    : 'Tick “{0}”' ,
            help     : 'The hook knows only keys; the order of a range is the order of the list on screen.' ,
        } ,
    } ,

    sortable ,
} ;

export default lists ;
