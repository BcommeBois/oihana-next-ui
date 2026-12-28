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
