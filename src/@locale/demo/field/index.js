/**
 * Labels of the field demo : the network, the screen, the keys, the device.
 */
const field =
{
    fr :
    {
        title : 'Sur le terrain' ,
        intro : 'Avant tout composant, ce qu’un écran tenu en main demande : savoir si le serveur est joignable, garder l’écran allumé, des touches qui agissent, et savoir comment on le tient. Le bandeau de connexion n’apparaît que hors ligne : coupez le réseau (mode avion, ou l’onglet Réseau des outils de développement en « Offline ») pour le voir.' ,

        online :
        {
            title : 'Le réseau' ,
            text  : 'navigator.onLine dit si une interface est active, pas si le serveur répond : useOnline le confirme par un HEAD de /version.json, et réessaie toutes les 30 s hors ligne.' ,
            yes   : 'Serveur joignable' ,
            no    : 'Hors ligne' ,
            since : 'depuis {0}' ,
            check : 'Vérifier maintenant' ,
            outbox : 'Ce qui part quand le réseau revient : la file d’envoi →' ,
        } ,

        wake :
        {
            title       : 'L’écran' ,
            text        : 'Le verrou d’écran est relâché par le navigateur quand l’onglet passe en arrière-plan ; useWakeLock le redemande au retour. Un choix du moment, rien n’est gardé.' ,
            on          : 'Écran gardé allumé' ,
            off         : 'Écran libre' ,
            unsupported : 'Pas de Screen Wake Lock ici (Firefox, ancien Safari, ou http).' ,
        } ,

        keys :
        {
            title     : 'Les touches' ,
            text      : 'useHotkeys : touches de fonction, raccourcis, une lettre seule. Une lettre tapée dans le champ reste une lettre ; F1 et Échap passent quoi qu’il arrive.' ,
            last      : 'dernière touche : {0}' ,
            none      : 'appuyez sur une touche' ,
            field     : 'Un champ' ,
            fieldHelp : 'Tapez « v » ici : rien ne se déclenche' ,
        } ,

        device :
        {
            title     : 'L’appareil' ,
            text      : 'useFinePointer : une souris ou un trackpad plutôt qu’un doigt — branchez une souris à une tablette, la réponse suit. useInstalledApp : la page tourne dans la fenêtre de l’app installée, pas dans un onglet du navigateur.' ,
            fine      : 'Souris ou trackpad' ,
            coarse    : 'Au doigt' ,
            installed : 'App installée' ,
            tab       : 'Onglet du navigateur' ,
            hint      : 'Installez la vitrine (icône d’installation de la barre d’adresse) et rouvrez cette page dans sa fenêtre.' ,
        } ,
    } ,
    en :
    {
        title : 'In the field' ,
        intro : 'Before any component, what a hand-held screen asks for: whether the server can be reached, a screen that stays on, keys that act, and how it is held. The connection band shows only offline: cut the network (airplane mode, or the Network tab of the developer tools set to Offline) to see it.' ,

        online :
        {
            title : 'The network' ,
            text  : 'navigator.onLine says whether an interface is up, not whether the server answers: useOnline confirms it with a HEAD of /version.json, and tries again every 30 s while offline.' ,
            yes   : 'Server reachable' ,
            no    : 'Offline' ,
            since : 'since {0}' ,
            check : 'Check now' ,
            outbox : 'What leaves when the network is back : the outbox →' ,
        } ,

        wake :
        {
            title       : 'The screen' ,
            text        : 'The browser releases the screen lock when the tab goes to the background; useWakeLock asks again on return. A choice of the moment, nothing is kept.' ,
            on          : 'Screen kept on' ,
            off         : 'Screen free' ,
            unsupported : 'No Screen Wake Lock here (Firefox, older Safari, or http).' ,
        } ,

        keys :
        {
            title     : 'The keys' ,
            text      : 'useHotkeys: function keys, shortcuts, a bare letter. A letter typed in the field stays a letter; F1 and Escape go through whatever has the focus.' ,
            last      : 'last key: {0}' ,
            none      : 'press a key' ,
            field     : 'A field' ,
            fieldHelp : 'Type « v » here: nothing fires' ,
        } ,

        device :
        {
            title     : 'The device' ,
            text      : 'useFinePointer: a mouse or a trackpad rather than a finger — plug a mouse into a tablet and the answer follows. useInstalledApp: the page runs in the window of the installed app, not in a tab of the browser.' ,
            fine      : 'Mouse or trackpad' ,
            coarse    : 'By finger' ,
            installed : 'Installed app' ,
            tab       : 'Browser tab' ,
            hint      : 'Install the showcase (the install icon of the address bar) and open this page again in its window.' ,
        } ,
    } ,
} ;

export default field ;
