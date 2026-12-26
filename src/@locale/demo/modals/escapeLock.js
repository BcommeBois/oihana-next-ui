const escapeLock =
{
    fr :
    {
        title  : 'Échap en plein écran (`EscapeLockToggle`)' ,
        text   : 'Passez en plein écran, ouvrez la fenêtre, puis appuyez sur Échap. Le choix est gardé sur cet appareil.' ,
        absent : 'Ce navigateur garde Échap pour lui : l’interrupteur ne s’affiche pas. Essayez dans Chrome ou Edge, sur un ordinateur.' ,
        enter  : 'Passer en plein écran' ,
        leave  : 'Quitter le plein écran' ,
        open   : 'Ouvrir la fenêtre' ,
        locked : 'Échap est pour la page' ,
        free   : 'Échap est pour le navigateur' ,
        dialog : { title : 'Appuyez sur Échap' , text : 'Avec le réglage, seule cette fenêtre se ferme. Sans lui, le navigateur quitte le plein écran.' } ,
    } ,

    en :
    {
        title  : 'Escape in full screen (`EscapeLockToggle`)' ,
        text   : 'Go full screen, open the window, then press Escape. The choice is kept on this device.' ,
        absent : 'This browser keeps Escape for itself: the switch does not show. Try Chrome or Edge, on a computer.' ,
        enter  : 'Go full screen' ,
        leave  : 'Leave full screen' ,
        open   : 'Open the window' ,
        locked : 'Escape is for the page' ,
        free   : 'Escape is for the browser' ,
        dialog : { title : 'Press Escape' , text : 'With the setting, only this window closes. Without it, the browser leaves full screen.' } ,
    } ,
} ;

export default escapeLock ;
