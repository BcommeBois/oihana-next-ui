const grid =
{
    fr :
    {
        countries :
        {
            japan   : 'Japon' ,
            france  : 'France' ,
            norway  : 'Norvège' ,
            germany : 'Allemagne' ,
            brazil  : 'Brésil' ,
            canada  : 'Canada' ,
        } ,

        transports :
        {
            train  : 'Train' ,
            subway : 'Métro' ,
            bus    : 'Bus' ,
            car    : 'Voiture' ,
            bike   : 'Vélo' ,
            boat   : 'Bateau' ,
            plane  : 'Avion' ,
        } ,
        people : { men : 'hommes' , women : 'femmes' , children : 'enfants' } ,

        waffle :
        {
            title : 'Gaufre (`WaffleChart`)' ,
            text  : 'Trois séries sur un total de 100 : les cases qui restent montrent ce qui n’est pas couvert.' ,
            aria  : 'Cent personnes réparties en trois groupes' ,
        } ,

        target :
        {
            title   : 'Une seule part d’un objectif' ,
            text    : 'Une seule série à 42 sur `total={ 100 }` : la gaufre montre aussi ce qui manque.' ,
            aria    : 'Progression vers un objectif, atteint à quarante-deux pour cent' ,
            reached : 'objectif atteint' ,
        } ,

        calendar :
        {
            title : 'Calendrier (`CalendarChart`)' ,
            text  : 'Une année de jours. Les cases montrent une quantité : la palette va donc du plus clair au plus foncé. `legend` est éteint par défaut sur ce graphique et sur `TimeRangeChart` ; il est allumé ici pour montrer l’échelle.' ,
            aria  : 'Activité quotidienne sur l’année 2026' ,
        } ,

        range :
        {
            title : 'Période (`TimeRangeChart`)' ,
            text  : 'La même grille, sur la période de votre choix plutôt qu’une année entière : ici quatre mois.' ,
            aria  : 'Activité quotidienne d’avril à juillet 2026' ,
        } ,

        heatmap :
        {
            title     : 'Carte de chaleur (`HeatMapChart`)' ,
            text      : 'Un tableau de lignes et de colonnes. La légende est une échelle par paliers, comme les couleurs du graphique.' ,
            aria      : 'Fréquentation par mode de transport et par pays' ,
            country   : 'pays' ,
            transport : 'transport' ,
        } ,

        format :
        {
            title      : 'Le format de l’infobulle' ,
            text       : '`valueFormat` raccourcit ce que les cases écrivent, faute de place. `tooltipFormat` est une fonction pour l’infobulle, qui peut tout afficher. Sans elle, l’infobulle suit `valueFormat`, ou la langue de la page.' ,
            passengers : '{0} passagers' ,
        } ,

        bare :
        {
            title : 'Sans les valeurs (`labels={ false }`)' ,
            text  : 'Quand la grille devient dense, la couleur suffit et les chiffres gênent.' ,
            aria  : 'Fréquentation par mode de transport et par pays, sans les valeurs' ,
        } ,
    } ,

    en :
    {
        countries :
        {
            japan   : 'Japan' ,
            france  : 'France' ,
            norway  : 'Norway' ,
            germany : 'Germany' ,
            brazil  : 'Brazil' ,
            canada  : 'Canada' ,
        } ,

        transports :
        {
            train  : 'Train' ,
            subway : 'Subway' ,
            bus    : 'Bus' ,
            car    : 'Car' ,
            bike   : 'Bike' ,
            boat   : 'Boat' ,
            plane  : 'Plane' ,
        } ,
        people : { men : 'men' , women : 'women' , children : 'children' } ,

        waffle :
        {
            title : 'Waffle (`WaffleChart`)' ,
            text  : 'Three series out of a total of 100: the cells that remain show what is not covered.' ,
            aria  : 'A hundred people in three groups' ,
        } ,

        target :
        {
            title   : 'A single part of a target' ,
            text    : 'A single series at 42 on `total={ 100 }`: the waffle also shows what is missing.' ,
            aria    : 'Progress towards a target, reached at forty-two per cent' ,
            reached : 'target reached' ,
        } ,

        calendar :
        {
            title : 'Calendar (`CalendarChart`)' ,
            text  : 'A year of days. The cells show a quantity: the palette therefore goes from the lightest to the darkest. `legend` is off by default on this chart and on `TimeRangeChart`; it is on here to show the scale.' ,
            aria  : 'Daily activity over the year 2026' ,
        } ,

        range :
        {
            title : 'Period (`TimeRangeChart`)' ,
            text  : 'The same grid, over the period you choose rather than a whole year: here four months.' ,
            aria  : 'Daily activity from April to July 2026' ,
        } ,

        heatmap :
        {
            title     : 'Heat map (`HeatMapChart`)' ,
            text      : 'A table of rows and columns. The legend is a scale in steps, like the colours of the chart.' ,
            aria      : 'Passengers by means of transport and by country' ,
            country   : 'country' ,
            transport : 'transport' ,
        } ,

        format :
        {
            title      : 'The format of the tooltip' ,
            text       : '`valueFormat` shortens what the cells write, for lack of room. `tooltipFormat` is a function for the tooltip, which can show everything. Without it, the tooltip follows `valueFormat`, or the language of the page.' ,
            passengers : '{0} passengers' ,
        } ,

        bare :
        {
            title : 'Without the values (`labels={ false }`)' ,
            text  : 'When the grid gets dense, the colour is enough and the figures are in the way.' ,
            aria  : 'Passengers by means of transport and by country, without the values' ,
        } ,
    } ,
} ;

export default grid ;
