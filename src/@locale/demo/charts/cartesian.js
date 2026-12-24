const cartesian =
{
    fr :
    {
        months : [ 'janv' , 'févr' , 'mars' , 'avr' , 'mai' , 'juin' , 'juil' , 'août' , 'sept' , 'oct' , 'nov' , 'déc' ] ,

        countries :
        {
            china   : 'Chine' ,
            france  : 'France' ,
            germany : 'Allemagne' ,
            japan   : 'Japon' ,
            norway  : 'Norvège' ,
            us      : 'États-Unis' ,
        } ,

        transports :
        {
            plane      : 'avion' ,
            helicopter : 'hélicoptère' ,
            boat       : 'bateau' ,
            train      : 'train' ,
            subway     : 'métro' ,
            bus        : 'bus' ,
            car        : 'voiture' ,
            moto       : 'moto' ,
            bicycle    : 'vélo' ,
        } ,

        foods :
        {
            hotDog   : 'hot-dog' ,
            burger   : 'burger' ,
            sandwich : 'sandwich' ,
            kebab    : 'kebab' ,
            fries    : 'frites' ,
            donut    : 'donut' ,
        } ,

        statements :
        {
            remote    : 'Le télétravail' ,
            fourDays  : 'La semaine de 4 jours' ,
            flex      : 'Le bureau partagé' ,
            openSpace : 'L’open space' ,
        } ,
        opinions : { yes : 'pour' , neutral : 'neutre' , no : 'contre' } ,

        axes :
        {
            country     : 'pays' ,
            count       : 'trajets' ,
            date        : 'date' ,
            food        : 'ventes' ,
            month       : 'mois' ,
            population  : 'population' ,
            quarter     : 'T{0}' ,
            respondents : 'répondants' ,
            answers     : 'réponses' ,
            revenue     : 'chiffre d’affaires' ,
            sessions    : 'sessions' ,
            signUps     : 'inscriptions' ,
            transport   : 'transport' ,
        } ,

        line :
        {
            title  : 'Courbes (`LineChart`)' ,
            text   : 'Cinq séries, sur un axe de catégories. La légende est sous le graphique, marquée d’un trait comme les courbes. `legend` accepte quatre places, à choisir ici.' ,
            aria   : 'Nombre de trajets par mode de transport, pour cinq pays' ,
            legend : 'Place de la légende' ,
            bottom : 'bottom : en bas, par défaut' ,
            top    : 'top : en haut' ,
            right  : 'right : en colonne à droite' ,
            left   : 'left : en colonne à gauche' ,
            none   : 'aucune' ,
        } ,

        time :
        {
            title : 'Un axe de dates (`xScale="time"`)' ,
            text  : 'Les dates de l’axe sont écrites dans la langue de la page.' ,
            aria  : 'Sessions quotidiennes de janvier et février 2026' ,
        } ,

        gaps :
        {
            title : 'Des trous, et l’année en cours' ,
            text  : '`toLineSerie` (`helpers/charts`) laisse un trou dans la courbe quand un mois n’a pas de chiffre, jamais un zéro qui ferait croire à une chute. L’année en cours s’arrête au dernier mois clos (`upTo`).' ,
            aria  : 'Inscriptions mensuelles sur deux années, avec des mois sans chiffre' ,
        } ,

        format :
        {
            title        : 'Le format de l’infobulle' ,
            text         : 'Sans format, l’infobulle écrit la valeur comme un nombre de la langue de la page. `yFormat` et `valueFormat` acceptent un texte d3-format ou une fonction : ici un montant en euros, pendant que l’axe garde une écriture courte.' ,
            lineUsual    : 'Chiffre d’affaires mensuel, sans yFormat' ,
            lineEuro     : 'Chiffre d’affaires mensuel, avec yFormat' ,
            barUsual     : 'Chiffre d’affaires par trimestre, sans valueFormat' ,
            barEuro      : 'Chiffre d’affaires par trimestre, avec valueFormat' ,
            withoutY     : 'sans yFormat' ,
            withoutValue : 'sans valueFormat' ,
        } ,

        bar :
        {
            title : 'Barres (`BarChart`)' ,
            text  : 'Une seule série, sans légende : les marges se réduisent d’elles-mêmes.' ,
            aria  : 'Population par pays, en millions' ,
        } ,

        stack :
        {
            title : 'Barres empilées (`stacked`)' ,
            text  : 'Six séries empilées : c’est la limite de lisibilité de la palette `brand`. `legend={{ values : true }}` écrit le total de chaque série à côté de son nom. C’est éteint par défaut, parce que ce total n’a pas de sens sur tous les graphiques.' ,
            aria  : 'Répartition des ventes par plat et par pays' ,
        } ,

        horizontal :
        {
            title : 'Barres horizontales (`layout="horizontal"`)' ,
            text  : '`xAxis` reste l’axe du bas, `yAxis` celui de gauche.' ,
            aria  : 'Population par pays, en barres horizontales' ,
        } ,

        marimekko :
        {
            title : 'Marimekko (`MarimekkoChart`)' ,
            text  : 'L’épaisseur de chaque barre porte elle aussi une valeur, ici le nombre de répondants. Des barres empilées ordinaires cacheraient que « L’open space » a reçu cinq fois plus de réponses que « Le bureau partagé ».' ,
            aria  : 'Réponses à quatre affirmations, l’épaisseur donnant le nombre de répondants' ,
        } ,

        expand :
        {
            title : 'Marimekko en pourcentages (`offset="expand"`)' ,
            text  : 'Toutes les barres ont la même longueur : les réponses deviennent des pourcentages, et l’épaisseur garde le nombre de répondants.' ,
            aria  : 'Réponses à quatre affirmations en pourcentages, l’épaisseur donnant le nombre de répondants' ,
        } ,

        states :
        {
            title   : 'Vide, et en chargement' ,
            text    : 'Ces états sont les mêmes sur tous les graphiques. Le cadre garde sa taille dans les trois cas : la page ne saute pas quand les données arrivent.' ,
            start   : 'Simuler un chargement' ,
            stop    : 'Arrêter le chargement' ,
            loading : 'Population par pays, exemple de chargement' ,
            empty   : 'Exemple sans aucune donnée' ,
            rich    : 'Exemple sans aucune donnée, avec un message complet' ,
            none    : 'Aucune donnée sur la période' ,
            advice  : 'Élargissez la période ou changez de filtre.' ,
            reset   : 'Réinitialiser' ,
        } ,

        tooltip :
        {
            title   : 'La place de l’infobulle' ,
            text    : 'L’infobulle se met au-dessus du curseur quand il y a la place, en dessous sinon, et reste toujours dans l’écran. Survolez le dernier point à droite d’une courbe, puis un point tout en haut d’un graphique.' ,
            edge    : 'Sessions quotidiennes, pour essayer l’infobulle au bord droit' ,
            clipped : 'Dans une carte qui coupe ce qui dépasse (`overflow-hidden`), l’infobulle en sort quand même.' ,
            aria    : 'Population par pays, dans une carte qui coupe ce qui dépasse' ,
        } ,
    } ,

    en :
    {
        months : [ 'jan' , 'feb' , 'mar' , 'apr' , 'may' , 'jun' , 'jul' , 'aug' , 'sep' , 'oct' , 'nov' , 'dec' ] ,

        countries :
        {
            china   : 'China' ,
            france  : 'France' ,
            germany : 'Germany' ,
            japan   : 'Japan' ,
            norway  : 'Norway' ,
            us      : 'United States' ,
        } ,

        transports :
        {
            plane      : 'plane' ,
            helicopter : 'helicopter' ,
            boat       : 'boat' ,
            train      : 'train' ,
            subway     : 'subway' ,
            bus        : 'bus' ,
            car        : 'car' ,
            moto       : 'motorbike' ,
            bicycle    : 'bicycle' ,
        } ,

        foods :
        {
            hotDog   : 'hot dog' ,
            burger   : 'burger' ,
            sandwich : 'sandwich' ,
            kebab    : 'kebab' ,
            fries    : 'fries' ,
            donut    : 'donut' ,
        } ,

        statements :
        {
            remote    : 'Remote work' ,
            fourDays  : 'The 4-day week' ,
            flex      : 'Shared desks' ,
            openSpace : 'The open space' ,
        } ,
        opinions : { yes : 'for' , neutral : 'neutral' , no : 'against' } ,

        axes :
        {
            country     : 'country' ,
            count       : 'trips' ,
            date        : 'date' ,
            food        : 'sales' ,
            month       : 'month' ,
            population  : 'population' ,
            quarter     : 'Q{0}' ,
            respondents : 'respondents' ,
            answers     : 'answers' ,
            revenue     : 'revenue' ,
            sessions    : 'sessions' ,
            signUps     : 'sign-ups' ,
            transport   : 'transport' ,
        } ,

        line :
        {
            title  : 'Lines (`LineChart`)' ,
            text   : 'Five series, on an axis of categories. The legend sits under the chart, marked with a stroke like the lines. `legend` takes four places, to choose here.' ,
            aria   : 'Number of trips by means of transport, for five countries' ,
            legend : 'Place of the legend' ,
            bottom : 'bottom: the default' ,
            top    : 'top' ,
            right  : 'right: a column on the right' ,
            left   : 'left: a column on the left' ,
            none   : 'none' ,
        } ,

        time :
        {
            title : 'An axis of dates (`xScale="time"`)' ,
            text  : 'The dates of the axis are written in the language of the page.' ,
            aria  : 'Daily sessions of January and February 2026' ,
        } ,

        gaps :
        {
            title : 'Gaps, and the current year' ,
            text  : '`toLineSerie` (`helpers/charts`) leaves a gap in the line when a month has no figure, never a zero that would look like a fall. The current year stops at the last closed month (`upTo`).' ,
            aria  : 'Monthly sign-ups over two years, with months that have no figure' ,
        } ,

        format :
        {
            title        : 'The format of the tooltip' ,
            text         : 'Without a format, the tooltip writes the value as a number of the language of the page. `yFormat` and `valueFormat` take a d3-format text or a function: here an amount in euros, while the axis keeps a short form.' ,
            lineUsual    : 'Monthly revenue, without yFormat' ,
            lineEuro     : 'Monthly revenue, with yFormat' ,
            barUsual     : 'Revenue by quarter, without valueFormat' ,
            barEuro      : 'Revenue by quarter, with valueFormat' ,
            withoutY     : 'without yFormat' ,
            withoutValue : 'without valueFormat' ,
        } ,

        bar :
        {
            title : 'Bars (`BarChart`)' ,
            text  : 'A single series, without a legend: the margins shrink by themselves.' ,
            aria  : 'Population by country, in millions' ,
        } ,

        stack :
        {
            title : 'Stacked bars (`stacked`)' ,
            text  : 'Six stacked series: as many as the `brand` palette can carry and stay readable. `legend={{ values : true }}` writes the total of each series beside its name. It is off by default, because that total does not make sense on every chart.' ,
            aria  : 'Sales by dish and by country' ,
        } ,

        horizontal :
        {
            title : 'Horizontal bars (`layout="horizontal"`)' ,
            text  : '`xAxis` is still the bottom axis, `yAxis` the left one.' ,
            aria  : 'Population by country, in horizontal bars' ,
        } ,

        marimekko :
        {
            title : 'Marimekko (`MarimekkoChart`)' ,
            text  : 'The thickness of each bar carries a value too, here the number of respondents. Ordinary stacked bars would hide that “The open space” got five times as many answers as “Shared desks”.' ,
            aria  : 'Answers to four statements, the thickness giving the number of respondents' ,
        } ,

        expand :
        {
            title : 'Marimekko in percentages (`offset="expand"`)' ,
            text  : 'Every bar has the same length: the answers become percentages, and the thickness keeps the number of respondents.' ,
            aria  : 'Answers to four statements in percentages, the thickness giving the number of respondents' ,
        } ,

        states :
        {
            title   : 'Empty, and loading' ,
            text    : 'These states are the same on every chart. The frame keeps its size in all three cases: the page does not jump when the data arrives.' ,
            start   : 'Fake a loading' ,
            stop    : 'Stop the loading' ,
            loading : 'Population by country, an example of loading' ,
            empty   : 'An example without any data' ,
            rich    : 'An example without any data, with a full message' ,
            none    : 'No data over the period' ,
            advice  : 'Widen the period or change the filter.' ,
            reset   : 'Reset' ,
        } ,

        tooltip :
        {
            title   : 'The place of the tooltip' ,
            text    : 'The tooltip goes above the cursor when there is room, below otherwise, and always stays on the screen. Hover the last point on the right of a line, then a point at the very top of a chart.' ,
            edge    : 'Daily sessions, to try the tooltip at the right edge' ,
            clipped : 'In a card that cuts what goes past it (`overflow-hidden`), the tooltip still comes out.' ,
            aria    : 'Population by country, in a card that cuts what goes past it' ,
        } ,
    } ,
} ;

export default cartesian ;
