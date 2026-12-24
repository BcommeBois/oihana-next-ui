const tabs =
{
    fr :
    {
        invoice :
        {
            title       : 'Facture F-2043' ,
            detail      : 'Détail' ,
            history     : 'Historique' ,
            payment     : 'Paiements' ,
            detailText  : 'Facture F-2043, atelier Kervadec, 1 240,00 € TTC, émise le 12 juillet 2026.' ,
            historyText : 'Créée le 12 juillet, envoyée le 13, relancée le 25.' ,
            paymentText : 'Virement de 620,00 € reçu le 20 juillet. Reste à payer : 620,00 €.' ,
        } ,

        styles :
        {
            title : 'Les styles (`style`)' ,
            text  : 'Sans style, puis `box`, `border` et `lift`.' ,
            plain : 'sans style' ,
            aria  : 'Facture, style {0}' ,
        } ,

        sizes :
        {
            title     : 'La taille et la position' ,
            size      : 'Taille' ,
            placement : 'Position' ,
            aria      : 'Facture, taille et position' ,
            note      : "La taille accepte aussi une valeur par largeur d’écran : `size={{ xs : 'sm' , lg : 'lg' }}`." ,
        } ,

        keyboard :
        {
            title       : 'Le clavier, et un onglet désactivé' ,
            text        : 'Sélectionnez un onglet, puis utilisez les flèches gauche et droite, `Home` et `End`. L’onglet désactivé est sauté. La touche Tab, elle, ne s’arrête que sur l’onglet choisi.' ,
            activation  : 'Activation' ,
            aria        : 'Démonstration du clavier' ,
            one         : 'Un' ,
            two         : 'Deux' ,
            blocked     : 'Bloqué' ,
            three       : 'Trois' ,
            oneText     : 'Premier panneau.' ,
            twoText     : 'Deuxième panneau.' ,
            blockedText : 'Ce panneau ne s’ouvre pas.' ,
            threeText   : 'Troisième panneau : les flèches ont sauté l’onglet bloqué.' ,
            note        : 'Avec `automatic`, la flèche choisit l’onglet tout de suite. Avec `manual`, elle se déplace seulement : il faut appuyer sur Entrée ou Espace pour choisir.' ,
        } ,

        lazy :
        {
            title : 'Des panneaux montés plus tard (`lazy`)' ,
            text  : 'Par défaut, tous les panneaux sont montés et les inactifs sont cachés : un formulaire garde ce qui est tapé quand on change d’onglet. Avec `lazy`, un panneau n’est monté qu’à sa première ouverture, puis il reste.' ,
            tab   : 'Panneau {0}' ,
            stamp : '{0} : monté en n° {1}' ,
            aria  : 'Panneaux montés plus tard' ,
            reset : 'Remettre les numéros à zéro' ,
            note  : 'Avec `lazy = false`, les trois panneaux ont un numéro dès le départ. Avec `lazy = true`, un panneau reçoit le sien quand vous l’ouvrez.' ,
        } ,

        panel :
        {
            title : 'Dans un panneau latéral (`SidePanel`)' ,
            text  : 'Les flèches passent d’un onglet à l’autre, et Échap ferme le panneau.' ,
            open  : 'Ouvrir la facture' ,
            close : 'Fermer' ,
            aria  : 'Parties de la facture' ,
        } ,
    } ,

    en :
    {
        invoice :
        {
            title       : 'Invoice F-2043' ,
            detail      : 'Detail' ,
            history     : 'History' ,
            payment     : 'Payments' ,
            detailText  : 'Invoice F-2043, Kervadec workshop, €1,240.00 including tax, issued on 12 July 2026.' ,
            historyText : 'Created on 12 July, sent on the 13th, reminder on the 25th.' ,
            paymentText : 'Transfer of €620.00 received on 20 July. Left to pay: €620.00.' ,
        } ,

        styles :
        {
            title : 'The styles (`style`)' ,
            text  : 'Without a style, then `box`, `border` and `lift`.' ,
            plain : 'no style' ,
            aria  : 'Invoice, style {0}' ,
        } ,

        sizes :
        {
            title     : 'The size and the place' ,
            size      : 'Size' ,
            placement : 'Place' ,
            aria      : 'Invoice, size and place' ,
            note      : "The size also takes one value for each screen width: `size={{ xs : 'sm' , lg : 'lg' }}`." ,
        } ,

        keyboard :
        {
            title       : 'The keyboard, and a disabled tab' ,
            text        : 'Select a tab, then use the left and right arrows, `Home` and `End`. The disabled tab is skipped. The Tab key only stops on the chosen tab.' ,
            activation  : 'Activation' ,
            aria        : 'Keyboard demonstration' ,
            one         : 'One' ,
            two         : 'Two' ,
            blocked     : 'Blocked' ,
            three       : 'Three' ,
            oneText     : 'First panel.' ,
            twoText     : 'Second panel.' ,
            blockedText : 'This panel does not open.' ,
            threeText   : 'Third panel: the arrows skipped the blocked tab.' ,
            note        : 'With `automatic`, the arrow chooses the tab at once. With `manual`, it only moves: press Enter or Space to choose.' ,
        } ,

        lazy :
        {
            title : 'Panels mounted later (`lazy`)' ,
            text  : 'By default, all the panels are mounted and the inactive ones are hidden: a form keeps what was typed when the tab changes. With `lazy`, a panel is only mounted the first time it opens, then it stays.' ,
            tab   : 'Panel {0}' ,
            stamp : '{0}: mounted as no. {1}' ,
            aria  : 'Panels mounted later' ,
            reset : 'Reset the numbers' ,
            note  : 'With `lazy = false`, the three panels have a number from the start. With `lazy = true`, a panel gets its own when you open it.' ,
        } ,

        panel :
        {
            title : 'In a side panel (`SidePanel`)' ,
            text  : 'The arrows go from one tab to the next, and Escape closes the panel.' ,
            open  : 'Open the invoice' ,
            close : 'Close' ,
            aria  : 'Parts of the invoice' ,
        } ,
    } ,
} ;

export default tabs ;
