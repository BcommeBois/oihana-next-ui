const dateTimeRange =
{
    fr :
    {
        picker :
        {
            title : 'Champ début et fin' ,
            text  : 'Un début et une fin, tapés ou choisis dans un panneau qui a un onglet pour chacun. La valeur est une paire de dates, `{ start , end }`, donnée quand on quitte un champ, avec Entrée ou avec « Appliquer ». **Le début porte la période, la fin change sa durée** : déplacez le début, la fin suit ; mettez la fin avant le début, le début recule.' ,
        } ,

        fields :
        {
            title : 'Les deux champs seuls' ,
            text  : 'Le composant `InputDateTimeRange`, sans panneau. Les règles sont les mêmes.' ,
        } ,

        slot     : { label : 'Créneau' , helper : 'Tapez 14:30 à la place du début, puis quittez le champ : la fin passe à 15:30.' } ,
        empty    : { label : 'Rien de choisi' , helper : 'Le panneau s’ouvre sur le prochain quart d’heure, et propose une fin une heure plus tard.' } ,
        optional : { label : 'Fin facultative' , helper : 'duration={ null } : rien n’est proposé, la fin peut rester vide.' } ,
        bounds   : { label : 'Avec min et max' , helper : 'Entre 9:00 et 18:00 le 28/12/2026 : une heure en dehors est ramenée à la plus proche.' } ,
        free     : { label : 'Sans ajustement' , helper : 'adjust={ false } : chaque date bouge seule, et une fin qui ne suit pas le début est une erreur.' } ,
        ampm     : { label : 'Sur 12 heures' , helper : 'ampm, avec le mois en premier (mode="mm/dd/yyyy").' } ,
        working  : { label : 'Jours ouvrés seulement' , helper : 'strict : un week-end ne se clique pas, et il est refusé quand on le tape.' } ,
        days     : { label : 'Plusieurs jours' , helper : 'display="modal" : le panneau d’un téléphone, quelle que soit la largeur.' } ,
        typed    : { label : 'Au clavier' } ,
    } ,

    en :
    {
        picker :
        {
            title : 'Input date-time range picker' ,
            text  : 'A start and an end, typed or chosen in a panel with one tab for each. The value is a pair of dates, `{ start , end }`, given when a field is left, on Enter or on “Apply”. **The start carries the range, the end changes its length** : move the start and the end follows ; put the end before the start and the start goes back.' ,
        } ,

        fields :
        {
            title : 'The two fields alone' ,
            text  : 'The `InputDateTimeRange` component, without a panel. The rules are the same.' ,
        } ,

        slot     : { label : 'Slot' , helper : 'Type 14:30 over the start, then leave the field : the end becomes 15:30.' } ,
        empty    : { label : 'Nothing chosen yet' , helper : 'The panel opens on the next quarter of an hour, and an end is proposed one hour later.' } ,
        optional : { label : 'Optional end' , helper : 'duration={ null } : nothing is proposed, the end may stay empty.' } ,
        bounds   : { label : 'With min and max' , helper : 'Between 9:00 and 18:00 on 28/12/2026 : an hour outside comes back to the nearest one.' } ,
        free     : { label : 'Without adjustment' , helper : 'adjust={ false } : each date moves alone, and an end that does not follow the start is an error.' } ,
        ampm     : { label : '12-hour time' , helper : 'ampm, with the month first (mode="mm/dd/yyyy").' } ,
        working  : { label : 'Working days only' , helper : 'strict : a week-end cannot be clicked, and is refused when it is typed.' } ,
        days     : { label : 'Several days' , helper : 'display="modal" : the panel of a phone, at any width.' } ,
        typed    : { label : 'Typed only' } ,
    } ,
} ;

export default dateTimeRange ;
