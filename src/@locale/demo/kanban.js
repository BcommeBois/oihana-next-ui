const kanban =
{
    fr :
    {
        columns :
        {
            backlog : 'Idées' ,
            todo    : 'À faire' ,
            doing   : 'En cours' ,
            review  : 'À relire' ,
            done    : 'Terminé' ,
        } ,
        priorities : { high : 'haute' , medium : 'moyenne' , low : 'basse' } ,

        tasks :
        {
            landing : 'Dessiner la page d’accueil' ,
            docs    : 'Écrire la documentation' ,
            login   : 'Corriger la connexion' ,
            deps    : 'Mettre à jour les dépendances' ,
            theme   : 'Revoir les thèmes' ,
            keys    : 'Ajouter des raccourcis clavier' ,
            board   : 'Préparer la démonstration' ,
        } ,

        project :
        {
            home     : 'Refaire la page d’accueil' ,
            base     : 'Déplacer la base de données' ,
            export   : 'Exporter les factures' ,
            modal    : 'Listes dans les fenêtres' ,
            ui       : 'interface' ,
            urgent   : 'urgent' ,
            infra    : 'serveur' ,
            fix      : 'correction' ,
            assignee : 'Responsable' ,
        } ,

        basic :
        {
            title : 'Un tableau simple (`defaultColumns`)' ,
            text  : 'Déplacez une carte dans sa colonne ou vers une autre, même vide.' ,
        } ,

        reorder :
        {
            title  : 'Déplacer aussi les colonnes (`reorderableColumns`)' ,
            text   : 'Une colonne se déplace par son titre. `change.type` dit si c’est une carte ou une colonne qui a bougé.' ,
            last   : 'Dernier déplacement :' ,
            column : 'colonne « {0} », de la place {1} à la place {2}' ,
            card   : 'carte « {0} », de « {1} » à « {2} »' ,
        } ,

        rich :
        {
            title : 'Des cartes plus riches (`renderCard`)' ,
            text  : 'Une carte peut contenir d’autres composants : ici un avatar, une date et des étiquettes.' ,
        } ,

        edit :
        {
            title  : 'Ajouter et retirer des cartes' ,
            text   : 'Le tableau est dans votre page : ajouter ou retirer une carte, c’est changer vos données.' ,
            add    : 'Ajouter une carte' ,
            new    : 'Nouvelle tâche {0}' ,
            remove : 'Retirer « {0} »' ,
        } ,

        controlled :
        {
            title : 'Un tableau gardé par la page (`columns`)' ,
            text  : 'Le nombre de cartes de chaque colonne suit les déplacements.' ,
        } ,

        save :
        {
            title    : 'Enregistrer un déplacement (`onChange`)' ,
            text     : 'La carte bouge tout de suite, puis le déplacement s’enregistre. Si l’enregistrement échoue, la carte revient à sa place.' ,
            fail     : 'Faire échouer l’enregistrement' ,
            saving   : 'Enregistrement…' ,
            reverted : 'Échec, carte remise à sa place' ,
            saved    : 'Enregistré : « {0} », de « {1} » à « {2} »' ,
        } ,

        props :
        {
            columns      : 'Les colonnes, chacune avec `id`, `title` et `items`. `columns` les garde dans votre page, `defaultColumns` dans le composant.' ,
            onChange     : 'Appelée après un déplacement, avec les colonnes et le détail. Si elle renvoie une promesse qui échoue, le tableau d’avant revient (avec `defaultColumns`).' ,
            renderCard   : 'Dessine une carte : renvoie un `KanbanCard`.' ,
            renderHeader : 'Dessinent le haut et le bas d’une colonne.' ,
            getColumnId  : 'Où lire l’identifiant d’une colonne et d’une carte. Par défaut, `id`.' ,
            getItemLabel : 'Le nom d’une carte pour un lecteur d’écran. Par défaut, son `label`, son `name` ou son `title`, sinon son texte.' ,
            reorderable  : 'Permet de déplacer les colonnes par leur titre.' ,
            disabled     : 'Interdit de déplacer les cartes.' ,
        } ,
    } ,

    en :
    {
        columns : { backlog : 'Backlog' , todo : 'To do' , doing : 'Doing' , review : 'Review' , done : 'Done' } ,
        priorities : { high : 'high' , medium : 'medium' , low : 'low' } ,

        tasks :
        {
            landing : 'Draw the home page' ,
            docs    : 'Write the documentation' ,
            login   : 'Fix the sign-in' ,
            deps    : 'Update the dependencies' ,
            theme   : 'Rework the themes' ,
            keys    : 'Add keyboard shortcuts' ,
            board   : 'Prepare the demonstration' ,
        } ,

        project :
        {
            home     : 'Redo the home page' ,
            base     : 'Move the database' ,
            export   : 'Export the invoices' ,
            modal    : 'Lists in the windows' ,
            ui       : 'interface' ,
            urgent   : 'urgent' ,
            infra    : 'server' ,
            fix      : 'fix' ,
            assignee : 'Assignee' ,
        } ,

        basic :
        {
            title : 'A simple board (`defaultColumns`)' ,
            text  : 'Move a card inside its column or to another one, even an empty one.' ,
        } ,

        reorder :
        {
            title  : 'Moving the columns too (`reorderableColumns`)' ,
            text   : 'A column moves by its title. `change.type` says whether a card or a column has moved.' ,
            last   : 'Last move:' ,
            column : 'column “{0}”, from place {1} to place {2}' ,
            card   : 'card “{0}”, from “{1}” to “{2}”' ,
        } ,

        rich :
        {
            title : 'Richer cards (`renderCard`)' ,
            text  : 'A card can hold other components: here an avatar, a date and labels.' ,
        } ,

        edit :
        {
            title  : 'Adding and removing cards' ,
            text   : 'The board is in your page: adding or removing a card is changing your data.' ,
            add    : 'Add a card' ,
            new    : 'New task {0}' ,
            remove : 'Remove “{0}”' ,
        } ,

        controlled :
        {
            title : 'A board kept by the page (`columns`)' ,
            text  : 'The number of cards in each column follows the moves.' ,
        } ,

        save :
        {
            title    : 'Saving a move (`onChange`)' ,
            text     : 'The card moves at once, then the move is saved. If the save fails, the card goes back to its place.' ,
            fail     : 'Make the save fail' ,
            saving   : 'Saving…' ,
            reverted : 'Failed, card put back in its place' ,
            saved    : 'Saved: “{0}”, from “{1}” to “{2}”' ,
        } ,

        props :
        {
            columns      : 'The columns, each with `id`, `title` and `items`. `columns` keeps them in your page, `defaultColumns` in the component.' ,
            onChange     : 'Called after a move, with the columns and the detail. If it returns a promise that fails, the board from before comes back (with `defaultColumns`).' ,
            renderCard   : 'Draws a card: returns a `KanbanCard`.' ,
            renderHeader : 'Draw the top and the bottom of a column.' ,
            getColumnId  : 'Where to read the identifier of a column and of a card. By default, `id`.' ,
            getItemLabel : 'The name of a card for a screen reader. By default, its `label`, its `name` or its `title`, else its text.' ,
            reorderable  : 'Lets the columns be moved by their title.' ,
            disabled     : 'Forbids moving the cards.' ,
        } ,
    } ,
} ;

export default kanban ;
