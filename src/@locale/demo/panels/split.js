const split =
{
    fr :
    {
        invoices :
        {
            title   : 'Une liste et son détail (`SplitPanel`)' ,
            text    : 'À partir de `lg`, le détail est une colonne à côté de la liste. Sur un écran plus étroit, il s’ouvre par-dessus, à la demande. Réduisez la fenêtre pour le voir changer.' ,
            side    : 'Côté' ,
            state   : 'État' ,
            pinned  : 'une colonne' ,
            overlay : 'par-dessus la liste' ,
            open    : 'Ouvrir le détail' ,
            choose  : 'Choisissez une facture dans la liste.' ,
            invoice : 'Facture' ,
            client  : 'Client' ,
            date    : 'Émise le' ,
            amount  : 'Montant' ,
            status : { paid : 'Payée' , pending : 'En cours' , late : 'En retard' } ,
        } ,

        breakpoint :
        {
            title     : 'Une autre largeur (`breakpoint="md"`)' ,
            text      : 'Ici, le panneau devient une colonne plus tôt, dès 768 pixels.' ,
            panel     : 'Le panneau' ,
            panelText : 'Une colonne dès `md`.' ,
            pinned    : 'Le contenu et le panneau se partagent la largeur.' ,
            overlay   : 'Le panneau s’ouvre par-dessus le contenu.' ,
            open      : 'Ouvrir' ,
        } ,
    } ,

    en :
    {
        invoices :
        {
            title   : 'A list and its detail (`SplitPanel`)' ,
            text    : 'From `lg` on, the detail is a column beside the list. On a narrower screen, it opens above it, on demand. Narrow the window to see it change.' ,
            side    : 'Side' ,
            state   : 'State' ,
            pinned  : 'a column' ,
            overlay : 'above the list' ,
            open    : 'Open the detail' ,
            choose  : 'Choose an invoice in the list.' ,
            invoice : 'Invoice' ,
            client  : 'Customer' ,
            date    : 'Issued on' ,
            amount  : 'Amount' ,
            status : { paid : 'Paid' , pending : 'Under way' , late : 'Late' } ,
        } ,

        breakpoint :
        {
            title     : 'Another width (`breakpoint="md"`)' ,
            text      : 'Here, the panel becomes a column sooner, from 768 pixels.' ,
            panel     : 'The panel' ,
            panelText : 'A column from `md` on.' ,
            pinned    : 'The content and the panel share the width.' ,
            overlay   : 'The panel opens above the content.' ,
            open      : 'Open' ,
        } ,
    } ,
} ;

export default split ;
