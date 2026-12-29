const calendar =
{
    fr :
    {
        selected : 'Sélection :' ,

        single :
        {
            title : 'Calendrier : une date' ,
            text  : 'Un calendrier d’un mois, écrit avec dayjs. Les noms des mois et des jours, et le premier jour de la semaine, suivent la langue. Cliquez sur le **mois** ou sur l’**année** en haut pour aller plus vite.' ,
            note  : 'clearable : cliquez de nouveau sur le jour choisi, ou appuyez sur Échap, pour l’effacer.' ,
        } ,

        bounds :
        {
            title : 'Avec min et max (d’aujourd’hui à dans un mois)' ,
            text  : 'Les bornes arrêtent aussi la navigation : les flèches s’éteignent plutôt que d’ouvrir un mois entièrement hors limites, et les grilles des mois et des années font de même. **Seuls** `min` et `max` ont cet effet : un mois bloqué par `disabledMonths` reste accessible, sinon on ne pourrait pas atteindre le suivant.' ,
        } ,

        wide :
        {
            title : 'Des bornes plus larges' ,
            text  : 'De {0} à {1} : de quoi essayer les flèches des années. Cliquez sur l’année en haut : la grille de 12 ans s’arrête quand la page suivante est entièrement hors limites.' ,
        } ,

        month :
        {
            title : 'Ouvrir sur un mois donné (`defaultMonth`)' ,
            text  : 'Aucune date n’est choisie : l’affichage commence en janvier 2030.' ,
        } ,

        animate :
        {
            title    : 'Animer le changement de mois (`animate`)' ,
            text     : 'Le mois glisse dans le sens de la flèche. C’est éteint par défaut. Si le lecteur a demandé moins d’animations, il voit un fondu ; si le navigateur ne sait pas animer, le mois change d’un coup.' ,
            without  : 'Par défaut' ,
            animated : 'animate' ,
        } ,

        weekStart :
        {
            title : 'Choisir le premier jour de la semaine (`weekStartsOn`)' ,
            text  : 'Il l’emporte sur la langue : avec `weekStartsOn="sun"`, la semaine commence le dimanche, même en français. Il accepte 0 à 6, ou `"sun"` à `"sat"`.' ,
        } ,

        weekdays :
        {
            title    : 'Bloquer des jours de la semaine (`disabledWeekdays`)' ,
            text     : 'De 0 (dimanche) à 6, ou de `"sun"` à `"sat"`, seul ou dans une liste. Ces numéros ne dépendent pas de `weekStartsOn`. Un jour de la semaine bloqué est seulement grisé ; une date bloquée est aussi barrée, parce que c’est une exception.' ,
            weekends : 'Week-ends bloqués' ,
            both     : 'Week-ends et dates bloqués' ,
        } ,

        periods :
        {
            title  : 'Bloquer des mois et des années (`disabledMonths`, `disabledYears`)' ,
            text   : 'Cliquez sur le mois ou l’année en haut : c’est dans ces grilles que les règles se voient. `disabledMonths` prend un mois de 0 à 11 (chaque année), une paire `{ year , month }`, une liste ou une fonction `( year , month )`. `disabledYears` prend une année, un intervalle `{ from , to }`, une liste ou une fonction `( year )`. **Une règle vaut pour tout ce qu’elle contient** : une année bloquée grise ses douze mois, un mois bloqué grise tous ses jours. On peut toujours traverser un mois bloqué.' ,
            summer : 'Juillet et août bloqués, chaque année' ,
            future : 'Rien à partir de {0}' ,
        } ,

        emptyMonths :
        {
            title   : 'Un mois dont tous les jours sont bloqués (`deriveEmptyMonths`)' ,
            text    : 'Tous les jours de mars {0} sont bloqués, mais pas le mois lui-même : dans la grille des mois, on peut donc le choisir et arriver sur un mois entièrement gris. Avec `deriveEmptyMonths`, la grille vérifie les jours et barre le mois. C’est une option parce que cette vérification a un coût. Ouvrez la grille des mois de {0} pour comparer.' ,
            without : 'Par défaut : mars reste cliquable' ,
            derived : 'deriveEmptyMonths : mars est barré' ,
        } ,

        range :
        {
            title : 'Calendrier : une période' ,
            text  : 'Le même calendrier pour choisir deux dates, sur un ou deux mois. La période se dessine au survol, et des raccourcis peuvent s’ajouter.' ,
        } ,

        twoMonths :
        {
            title  : 'Deux mois (`months="auto"` : deux sur ordinateur, un sur téléphone)' ,
            text   : 'Sur un téléphone, les raccourcis deviennent une bande que l’on fait glisser.' ,
            result : 'Du `{0}` au `{1}`' ,
        } ,

        oneMonth : { title : 'Une période sur un seul mois' } ,

        blackout :
        {
            title   : 'Dates bloquées (`disabledDates`)' ,
            text    : 'Le 10, et du 18 au 22, sont bloqués. Par défaut, une période **s’arrête avant** un jour bloqué. Avec `allowDisabledInRange`, elle peut le traverser : ce jour est alors dans la période, sans être coloré comme les autres.' ,
            without : 'Par défaut : ne traverse pas' ,
            allowed : 'allowDisabledInRange : peut traverser' ,
        } ,

        rangeWeekdays :
        {
            title   : 'Une période et des week-ends bloqués' ,
            text    : 'La règle est la même : par défaut la période **s’arrête au vendredi**, et ne dépasse donc jamais une semaine de travail. Avec `allowDisabledInRange`, choisissez deux semaines à droite : le week-end apparaît comme un vide dans la bande.' ,
            without : 'Par défaut : une semaine de travail au plus' ,
            allowed : 'allowDisabledInRange : peut traverser' ,
        } ,

        icons :
        {
            title : 'Des raccourcis avec des icônes et un séparateur' ,
            text  : 'Chaque raccourci peut avoir une `Icon`. Un élément `{ divider : true }` sépare la liste.' ,
        } ,

        datePicker :
        {
            title    : 'Champ date' ,
            text     : 'Le champ et le calendrier partagent la même valeur : taper une date met le calendrier à jour, choisir un jour remplit le champ et ferme le panneau. Le panneau s’ouvre sous le champ sur un ordinateur, au milieu de l’écran sur un téléphone ; `display="dropdown"` ou `display="modal"` impose l’un des deux.' ,
            main     : { label : 'Date' , helper : 'Tapez ou choisissez ; la croix efface.' } ,
            dropdown : { label : 'Toujours sous le champ' } ,
            modal    : { label : 'Toujours au milieu de l’écran' } ,
            bounds   : { label : 'Avec min et max' , helper : 'D’aujourd’hui à dans un mois.' } ,
        } ,

        sizes : { title : 'Tailles' , sm : 'Petit' , md : 'Moyen' , lg : 'Grand' } ,

        formats :
        {
            title    : 'Autre format, et champ désactivé' ,
            iso      : { label : 'Format ISO (aaaa-mm-jj)' , helper : 'Avec mode et separator.' } ,
            disabled : { label : 'Désactivé' } ,
        } ,

        strict :
        {
            title   : 'Refuser aussi ce qui est tapé (`strict`)' ,
            text    : '`disabledDates`, `disabledWeekdays`, `disabledMonths` et `disabledYears` bloquent des jours dans le calendrier. Avec `strict`, ils valent aussi pour ce que l’on **tape**. Tapez un samedi dans les deux champs : celui de gauche l’accepte, celui de droite garde le texte, montre une erreur et n’appelle pas `onDate`.' ,
            loose   : { label : 'Week-ends bloqués' , helper : 'Bloqués au clic, acceptés au clavier.' } ,
            field   : { label : 'Week-ends bloqués, avec strict' , helper : 'Un samedi tapé met le champ en erreur.' } ,
            given   : 'Reçu à gauche :' ,
            strict  : 'Reçu à droite :' ,
            refused : 'Dernier refus :' ,
        } ,

        rangePicker :
        {
            title    : 'Champ période' ,
            text     : 'La même chose pour deux dates : le panneau se ferme quand les deux sont choisies. Sur un ordinateur, il montre deux mois.' ,
            main     : { label : 'Période' , helper : 'Tapez ou choisissez deux jours ; la croix efface.' } ,
            dropdown : { label : 'Toujours sous le champ' } ,
            modal    : { label : 'Toujours au milieu de l’écran' } ,
            bounds   : { label : 'Avec min et max' , helper : 'D’aujourd’hui à dans un mois.' } ,
        } ,

        separator :
        {
            title    : 'Autre séparateur, et champ désactivé' ,
            custom   : { label : 'Séparateur choisi (→)' , helper : 'rangeSeparator=" → "' } ,
            disabled : { label : 'Désactivé' } ,
        } ,

        strictRange :
        {
            title    : 'Une période avec `strict`' ,
            text     : '`strict` vérifie **le début et la fin**, pas les jours entre les deux : pour ceux-là, c’est `allowDisabledInRange` qui décide, dans le calendrier. Tapez une période qui commence un samedi.' ,
            weekends : { label : 'Week-ends bloqués, avec strict' , helper : 'Un début ou une fin le week-end est refusé.' } ,
            blackout : { label : 'Dates bloquées, avec strict' , helper : 'Le 10, et du 18 au 22 de ce mois, sont refusés.' } ,
        } ,

        footer :
        {
            title   : 'Boutons Appliquer et Annuler (`footer`)' ,
            text    : 'Avec ces boutons, le champ ne change que sur **Appliquer** ; **Annuler** ou Échap ne changent rien. Ils peuvent être montrés toujours (`"always"`), sur les petits écrans (`"mobile"`) ou sur les grands (`"desktop"`). Changez la largeur de la fenêtre pour comparer.' ,
            always  : { label : 'footer="always"' } ,
            mobile  : { label : 'footer="mobile"' , helper : 'Sur les petits écrans seulement.' } ,
            desktop : { label : 'footer="desktop"' , helper : 'Sur les grands écrans seulement.' } ,
        } ,

        handlers :
        {
            title      : 'Quand la valeur est donnée' ,
            text       : '`onDate` et `onDateRange` sont appelés une fois au départ, puis une fois par changement, même si la fonction est recréée à chaque rendu.' ,
            date       : { label : 'onDate' } ,
            range      : { label : 'onDateRange' } ,
            dateCount  : 'Appels de onDate : {0}, dernier :' ,
            rangeCount : 'Appels de onDateRange : {0}, dernier :' ,
        } ,

        dateTimePicker :
        {
            title   : 'Champ date et heure' ,
            text    : 'Une date et une heure dans un seul champ, et un panneau avec le calendrier et les heures. La valeur est le texte entier, par exemple `25/12/2026 14:30` ; la `Date` est donnée par `onDateTime`. Le panneau reste ouvert pendant le choix, et se ferme avec Échap ou un clic à côté.' ,
            main    : { label : 'Rendez-vous' , helper : 'Choisissez un jour puis une heure ; la croix efface.' } ,
            seconds : { label : 'Sur 12 heures, avec les secondes' } ,
            modal   : { label : 'Toujours au milieu de l’écran' } ,
            footer  : { label : 'Avec Appliquer et Annuler' , helper : 'Rien ne change avant « Appliquer ».' } ,
            bounds  : { label : 'Avec min et max' , helper : 'D’aujourd’hui 9 h à demain 18 h : une heure tapée en dehors revient à la plus proche quand on quitte le champ.' } ,
        } ,

        width :
        {
            title   : 'La largeur du calendrier' ,
            text    : 'Un mois **remplit la largeur qu’on lui donne, jusqu’à un maximum, puis se centre**. Chaque jour mesure entre `cellMin` et `cellMax`. Dans le panneau d’un champ, où rien n’impose de largeur, les jours prennent leur taille minimale.' ,
            drag    : '**Tirez le coin** en bas à droite de ce cadre.' ,
            compare : 'Trois cadres de même largeur : seul le maximum change. Dans le dernier, il est égal au minimum, et le mois ne s’élargit plus.' ,
            normal  : 'Maximum par défaut' ,
            large   : 'cellMax={ 64 } : plus large' ,
            fixed   : 'cellMax={ CALENDAR_CELL_MIN } : fixe' ,
            months  : 'Les grilles des mois et des années prennent la même largeur, et deux mois se la partagent (`months={ 2 }`).' ,
        } ,
    } ,

    en :
    {
        selected : 'Selected :' ,

        single :
        {
            title : 'Calendar : one date' ,
            text  : 'A month calendar, written with dayjs. The names of the months and days, and the first day of the week, follow the language. Click the **month** or the **year** at the top to go faster.' ,
            note  : 'clearable : click the selected day again, or press Escape, to clear it.' ,
        } ,

        bounds :
        {
            title : 'With min and max (today to a month from now)' ,
            text  : 'The bounds stop the navigation too : the arrows go off rather than open a month entirely out of bounds, and the grids of months and years do the same. **Only** `min` and `max` do so : a month blocked by `disabledMonths` can still be reached, or the one after it could not.' ,
        } ,

        wide :
        {
            title : 'Wider bounds' ,
            text  : 'From {0} to {1} : enough to try the year arrows. Click the year at the top : the 12-year grid stops when the next page is entirely out of bounds.' ,
        } ,

        month :
        {
            title : 'Open on a given month (`defaultMonth`)' ,
            text  : 'No date is selected : the view starts on January 2030.' ,
        } ,

        animate :
        {
            title    : 'Animate the change of month (`animate`)' ,
            text     : 'The month slides the way the arrow points. It is off by default. A reader who asked for less motion sees a fade ; a browser that cannot animate changes the month at once.' ,
            without  : 'Default' ,
            animated : 'animate' ,
        } ,

        weekStart :
        {
            title : 'Choose the first day of the week (`weekStartsOn`)' ,
            text  : 'It wins over the language : with `weekStartsOn="sun"`, the week starts on Sunday, even in French. It takes 0 to 6, or `"sun"` to `"sat"`.' ,
        } ,

        weekdays :
        {
            title    : 'Block days of the week (`disabledWeekdays`)' ,
            text     : 'From 0 (Sunday) to 6, or from `"sun"` to `"sat"`, alone or in a list. These numbers do not depend on `weekStartsOn`. A blocked weekday is only greyed ; a blocked date is struck through too, because it is an exception.' ,
            weekends : 'Week-ends blocked' ,
            both     : 'Week-ends and dates blocked' ,
        } ,

        periods :
        {
            title  : 'Block months and years (`disabledMonths`, `disabledYears`)' ,
            text   : 'Click the month or the year at the top : the rules show in those grids. `disabledMonths` takes a month from 0 to 11 (every year), a `{ year , month }` pair, a list or a `( year , month )` function. `disabledYears` takes a year, a `{ from , to }` range, a list or a `( year )` function. **A rule holds for everything inside it** : a blocked year greys its twelve months, a blocked month greys all its days. A blocked month can still be walked through.' ,
            summer : 'July and August blocked, every year' ,
            future : 'Nothing from {0} on' ,
        } ,

        emptyMonths :
        {
            title   : 'A month whose days are all blocked (`deriveEmptyMonths`)' ,
            text    : 'Every day of March {0} is blocked, but not the month itself : in the grid of months it can be chosen, and leads to a month that is all grey. With `deriveEmptyMonths`, the grid checks the days and strikes the month through. It is an option because that check has a cost. Open the grid of months of {0} to compare.' ,
            without : 'Default : March can be clicked' ,
            derived : 'deriveEmptyMonths : March is struck through' ,
        } ,

        range :
        {
            title : 'Calendar : a range' ,
            text  : 'The same calendar to choose two dates, over one or two months. The range is drawn on hover, and shortcuts can be added.' ,
        } ,

        twoMonths :
        {
            title  : 'Two months (`months="auto"` : two on a computer, one on a phone)' ,
            text   : 'On a phone, the shortcuts become a strip to swipe.' ,
            result : 'From `{0}` to `{1}`' ,
        } ,

        oneMonth : { title : 'A range on a single month' } ,

        blackout :
        {
            title   : 'Blocked dates (`disabledDates`)' ,
            text    : 'The 10th, and the 18th to the 22nd, are blocked. By default a range **stops before** a blocked day. With `allowDisabledInRange` it may cross it : that day is then in the range, without the colour of the others.' ,
            without : 'Default : does not cross' ,
            allowed : 'allowDisabledInRange : may cross' ,
        } ,

        rangeWeekdays :
        {
            title   : 'A range and blocked week-ends' ,
            text    : 'The rule is the same : by default the range **stops on the Friday**, so it is never longer than a working week. With `allowDisabledInRange`, choose two weeks on the right : the week-end shows as a gap in the band.' ,
            without : 'Default : a working week at most' ,
            allowed : 'allowDisabledInRange : may cross' ,
        } ,

        icons :
        {
            title : 'Shortcuts with icons and a separator' ,
            text  : 'Each shortcut can have an `Icon`. A `{ divider : true }` item splits the list.' ,
        } ,

        datePicker :
        {
            title    : 'Input date picker' ,
            text     : 'The field and the calendar share one value : typing a date updates the calendar, choosing a day fills the field and closes the panel. The panel opens under the field on a computer, in the middle of the screen on a phone ; `display="dropdown"` or `display="modal"` forces one of the two.' ,
            main     : { label : 'Date' , helper : 'Type or choose ; the cross clears.' } ,
            dropdown : { label : 'Always under the field' } ,
            modal    : { label : 'Always in the middle of the screen' } ,
            bounds   : { label : 'With min and max' , helper : 'From today to a month from now.' } ,
        } ,

        sizes : { title : 'Sizes' , sm : 'Small' , md : 'Medium' , lg : 'Large' } ,

        formats :
        {
            title    : 'Another format, and a disabled field' ,
            iso      : { label : 'ISO format (yyyy-mm-dd)' , helper : 'With mode and separator.' } ,
            disabled : { label : 'Disabled' } ,
        } ,

        strict :
        {
            title   : 'Refuse what is typed too (`strict`)' ,
            text    : '`disabledDates`, `disabledWeekdays`, `disabledMonths` and `disabledYears` block days in the calendar. With `strict`, they hold for what is **typed** too. Type a Saturday in both fields : the left one takes it, the right one keeps the text, shows an error and does not call `onDate`.' ,
            loose   : { label : 'Week-ends blocked' , helper : 'Blocked on click, accepted from the keyboard.' } ,
            field   : { label : 'Week-ends blocked, with strict' , helper : 'A typed Saturday puts the field in error.' } ,
            given   : 'Given on the left :' ,
            strict  : 'Given on the right :' ,
            refused : 'Last refused :' ,
        } ,

        rangePicker :
        {
            title    : 'Input date range picker' ,
            text     : 'The same for two dates : the panel closes once both are chosen. On a computer, it shows two months.' ,
            main     : { label : 'Period' , helper : 'Type or choose two days ; the cross clears.' } ,
            dropdown : { label : 'Always under the field' } ,
            modal    : { label : 'Always in the middle of the screen' } ,
            bounds   : { label : 'With min and max' , helper : 'From today to a month from now.' } ,
        } ,

        separator :
        {
            title    : 'Another separator, and a disabled field' ,
            custom   : { label : 'Chosen separator (→)' , helper : 'rangeSeparator=" → "' } ,
            disabled : { label : 'Disabled' } ,
        } ,

        strictRange :
        {
            title    : 'A range with `strict`' ,
            text     : '`strict` checks **the start and the end**, not the days between them : for those, `allowDisabledInRange` decides, in the calendar. Type a range that starts on a Saturday.' ,
            weekends : { label : 'Week-ends blocked, with strict' , helper : 'A start or an end on a week-end is refused.' } ,
            blackout : { label : 'Dates blocked, with strict' , helper : 'The 10th, and the 18th to the 22nd of this month, are refused.' } ,
        } ,

        footer :
        {
            title   : 'Apply and Cancel buttons (`footer`)' ,
            text    : 'With these buttons, the field changes on **Apply** only ; **Cancel** or Escape change nothing. They can be shown always (`"always"`), on small screens (`"mobile"`) or on large ones (`"desktop"`). Change the width of the window to compare.' ,
            always  : { label : 'footer="always"' } ,
            mobile  : { label : 'footer="mobile"' , helper : 'On small screens only.' } ,
            desktop : { label : 'footer="desktop"' , helper : 'On large screens only.' } ,
        } ,

        handlers :
        {
            title      : 'When the value is given' ,
            text       : '`onDate` and `onDateRange` are called once at the start, then once per change, even when the function is made again on every render.' ,
            date       : { label : 'onDate' } ,
            range      : { label : 'onDateRange' } ,
            dateCount  : 'Calls of onDate : {0}, last :' ,
            rangeCount : 'Calls of onDateRange : {0}, last :' ,
        } ,

        dateTimePicker :
        {
            title   : 'Input date-time picker' ,
            text    : 'A date and a time in one field, and a panel with the calendar and the hours. The value is the whole text, for example `25/12/2026 14:30` ; the `Date` is given by `onDateTime`. The panel stays open while choosing, and closes on Escape or a click outside.' ,
            main    : { label : 'Appointment' , helper : 'Choose a day then an hour ; the cross clears.' } ,
            seconds : { label : '12-hour time, with seconds' } ,
            modal   : { label : 'Always in the middle of the screen' } ,
            footer  : { label : 'With Apply and Cancel' , helper : 'Nothing changes before “Apply”.' } ,
            bounds  : { label : 'With min and max' , helper : 'From today 9:00 to tomorrow 18:00 : an hour typed outside comes back to the nearest one when the field is left.' } ,
        } ,

        width :
        {
            title   : 'The width of the calendar' ,
            text    : 'A month **fills the width it is given, up to a maximum, then centres**. Each day measures between `cellMin` and `cellMax`. In the panel of a field, where nothing sets a width, the days take their smallest size.' ,
            drag    : '**Drag the corner** at the bottom right of this box.' ,
            compare : 'Three boxes of the same width : only the maximum changes. In the last one it equals the minimum, and the month no longer widens.' ,
            normal  : 'Default maximum' ,
            large   : 'cellMax={ 64 } : wider' ,
            fixed   : 'cellMax={ CALENDAR_CELL_MIN } : fixed' ,
            months  : 'The grids of months and years take the same width, and two months share it (`months={ 2 }`).' ,
        } ,
    } ,
} ;

export default calendar ;
