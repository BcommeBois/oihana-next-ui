const pickers =
{
    fr :
    {
        capital : 'Capitale' ,

        city :
        {
            title       : 'Une liste en mémoire (`OptionPickerModal`)' ,
            text        : 'Trente villes. La recherche ignore les accents et connaît le code de l’aéroport : essayez `zurich`, `krakow` ou `ZRH`.' ,
            label       : 'Ville' ,
            placeholder : 'Aucune : le fuseau horaire par défaut' ,
            none        : 'Aucune' ,
            noneText    : 'Le fuseau horaire par défaut' ,
            search      : 'Rechercher une ville, un pays, un code d’aéroport' ,
        } ,

        member :
        {
            title    : 'Une liste lue sur un serveur (`PagedPickerModal`)' ,
            text     : '240 membres, chargés page par page. La recherche se fait sur le serveur, ici simulé. Avec `clickable`, un clic n’importe où dans le champ ouvre la liste. Avec `clearLabel`, un bouton en bas de la fenêtre retire le membre choisi ; sans choix, il n’est pas là.' ,
            label    : 'Membre' ,
            nobody   : 'Personne' ,
            clear    : 'Retirer le membre' ,
            search   : 'Rechercher un membre' ,
            team     : 'Équipe {0}' ,
            fail     : 'Le serveur échoue (à partir de la deuxième page)' ,
            whole    : 'Membre (tout le cadre ouvre la liste)' ,
            change   : 'Chercher' ,
            which    : 'Quel membre ?' ,
            district : 'Quartier (désactivé)' ,
            first    : 'Choisir d’abord une ville' ,
        } ,

        icon :
        {
            title  : 'Une icône (`IconPickerModal`)' ,
            text   : 'Les icônes de `react-icons`, par familles, chacune chargée quand on la regarde. Jusqu’à trois familles, des boutons ; au-delà, un bouton qui les déplie. La recherche comprend le français : essayez `maison`, `camion` ou `panier`. Un clic montre l’icône en bas de la fenêtre, un double clic ou Entrée la choisit tout de suite. L’icône rendue est un dessin : il prend la couleur qu’on lui donne.' ,
            choose : 'Choisir une icône' ,
            change : 'Changer l’icône' ,
            clear  : 'Retirer l’icône' ,
            none   : 'Aucune icône' ,

            count    : '{0} familles' ,
            families : 'Nombre de familles proposées' ,

            about :
            {
                bs  : 'Traits ronds, plein ou contour' ,
                hi2 : 'Peu d’icônes, très simples' ,
                lu  : 'Traits fins, un seul style' ,
                md  : 'Les icônes de Google' ,
                ri  : 'Variées, plein ou contour' ,
                tb  : 'La plus complète, traits fins' ,
            } ,
        } ,

        cards :
        {
            title    : 'Une ligne seule, et des choix en cartes (`PickerOption` et `choiceCard`)' ,
            note     : 'La même ligne que dans une liste, posée sur la page.' ,
            radio    : 'Bouton radio' ,
            checkbox : 'Case à cocher' ,
            button   : 'Bouton' ,
            disabled : 'Indisponible' ,
        } ,
    } ,

    en :
    {
        capital : 'Capital' ,

        city :
        {
            title       : 'A list in memory (`OptionPickerModal`)' ,
            text        : 'Thirty cities. The search ignores the accents and knows the airport code: try `zurich`, `krakow` or `ZRH`.' ,
            label       : 'City' ,
            placeholder : 'None: the default time zone' ,
            none        : 'None' ,
            noneText    : 'The default time zone' ,
            search      : 'Search for a city, a country, an airport code' ,
        } ,

        member :
        {
            title    : 'A list read from a server (`PagedPickerModal`)' ,
            text     : '240 members, loaded page by page. The search runs on the server, simulated here. With `clickable`, a click anywhere in the field opens the list. With `clearLabel`, a button at the bottom of the window takes the chosen member out ; with nobody chosen, it is not there.' ,
            label    : 'Member' ,
            nobody   : 'Nobody' ,
            clear    : 'Remove the member' ,
            search   : 'Search for a member' ,
            team     : 'Team {0}' ,
            fail     : 'The server fails (from the second page on)' ,
            whole    : 'Member (the whole frame opens the list)' ,
            change   : 'Search' ,
            which    : 'Which member?' ,
            district : 'District (disabled)' ,
            first    : 'Choose a city first' ,
        } ,

        icon :
        {
            title  : 'An icon (`IconPickerModal`)' ,
            text   : 'The icons of `react-icons`, by families, each loaded when it is looked at. Up to three families, buttons; beyond, a button that unfolds them. Try `house`, `truck` or `cart`. A click shows the icon at the bottom of the window, a double click or Enter chooses it at once. What comes back is a drawing: it takes the color it is given.' ,
            choose : 'Choose an icon' ,
            change : 'Change the icon' ,
            clear  : 'Remove the icon' ,
            none   : 'No icon' ,

            count    : '{0} families' ,
            families : 'Number of families proposed' ,

            about :
            {
                bs  : 'Round lines, solid or outline' ,
                hi2 : 'Few icons, very simple' ,
                lu  : 'Thin lines, one style' ,
                md  : 'The icons of Google' ,
                ri  : 'Varied, solid or outline' ,
                tb  : 'The most complete, thin lines' ,
            } ,
        } ,

        cards :
        {
            title    : 'A row alone, and choices as cards (`PickerOption` and `choiceCard`)' ,
            note     : 'The same row as in a list, set on the page.' ,
            radio    : 'Radio button' ,
            checkbox : 'Checkbox' ,
            button   : 'Button' ,
            disabled : 'Not available' ,
        } ,
    } ,
} ;

export default pickers ;
