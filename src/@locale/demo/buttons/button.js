const button =
{
    fr :
    {
        actions :
        {
            title : 'Les boutons tout faits' ,
            text  : 'Les actions courantes ont chacune leur bouton, avec une icône, une animation et un texte pour les lecteurs d’écran.' ,
        } ,

        busy :
        {
            title : 'Un bouton occupé (`busy` ou `disabled`)' ,
            text  : 'Les deux boutons sont indisponibles 1,5 seconde, le temps de leur action. Activez-les au clavier (Tab puis Entrée). Avec `busy`, le bouton garde le focus : Entrée le relance aussitôt après. Avec `disabled`, le navigateur retire le focus au bouton. Dans les deux cas, le bouton n’est jamais recréé.' ,
            count : 'Bouton `busy` recréé : {0} fois' ,
        } ,

        loading :
        {
            title : 'Un bouton en chargement (`loading`)' ,
            text  : '`loading` fait la même chose que `busy`, et remplace l’icône par une animation d’attente. `loadingLabel` change le texte pendant l’action. Pour un bouton rond dont l’icône ne doit pas changer, gardez `busy`.' ,
        } ,
        save   : 'Enregistrer' ,
        saving : 'Enregistrement…' ,
        join : { title : 'Des boutons collés (`join-item`)' } ,

        swap :
        {
            title      : 'Un bouton à deux états (`SwapButton`)' ,
            visibility : 'Afficher ou masquer' ,
            lock       : 'Verrouiller ou déverrouiller' ,
            disabled   : 'Désactivé' ,
        } ,
    } ,

    en :
    {
        actions :
        {
            title : 'The ready-made buttons' ,
            text  : 'The common actions each have their button, with an icon, an animation and a text for screen readers.' ,
        } ,

        busy :
        {
            title : 'A busy button (`busy` or `disabled`)' ,
            text  : 'Both buttons are unavailable for 1.5 seconds, the time of their action. Use them with the keyboard (Tab, then Enter). With `busy`, the button keeps the focus: Enter starts it again right after. With `disabled`, the browser takes the focus away from the button. In both cases, the button is never created again.' ,
            count : '`busy` button created again: {0} times' ,
        } ,

        loading :
        {
            title : 'A loading button (`loading`)' ,
            text  : '`loading` does the same as `busy`, and replaces the icon with a waiting animation. `loadingLabel` changes the text during the action. For a round button whose icon must not change, keep `busy`.' ,
        } ,
        save   : 'Save' ,
        saving : 'Saving…' ,
        join : { title : 'Joined buttons (`join-item`)' } ,

        swap :
        {
            title      : 'A button with two states (`SwapButton`)' ,
            visibility : 'Show or hide' ,
            lock       : 'Lock or unlock' ,
            disabled   : 'Disabled' ,
        } ,
    } ,
} ;

export default button ;
