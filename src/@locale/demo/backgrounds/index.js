/**
 * Labels of the background demos.
 */
const backgrounds =
{
    seasonSkin :
    {
        fr :
        {
            title    : 'Un fond de page qui suit les saisons' ,
            intro    : 'resolveSeason dit quelle saison habille la page un jour donné ; PageSkin peint une couche fixe derrière la page, immobile toute l’année, animée pendant une saison ; useThemeSeason est l’interrupteur du lecteur. Ici, trois saisons d’exemple.' ,
            tries    :
            [
                'Choisissez une saison : le fond de la page change et dérive. Sans saison, la texture immobile.' ,
                'Coupez la saison : la texture revient aussitôt, sans recharger ; rallumez-la.' ,
                'Changez le jour : la saison du calendrier suit les fenêtres, y compris celle qui enjambe le Nouvel An.' ,
                'Avec « Réduire les animations » dans le système, le motif reste et ne bouge plus.' ,
            ] ,
            season   : 'Saison montrée' ,
            none     : 'Aucune' ,
            seasons  : { autumn : 'Automne' , summer : 'Été' , winter : 'Hiver' } ,
            turnOff  : 'Couper la saison' ,
            turnOn   : 'Rallumer la saison' ,
            noSwitch : 'Pas de saison : rien à couper.' ,
            day      : 'Le jour' ,
            calendar : 'Saison du calendrier : {0}' ,
            windows  : 'Fenêtres : {0}' ,
        } ,
        en :
        {
            title    : 'A page background that follows the seasons' ,
            intro    : 'resolveSeason tells which season dresses the page on a given day ; PageSkin paints a fixed layer behind the page, still all year, drifting during a season ; useThemeSeason is the reader’s switch. Here, three sample seasons.' ,
            tries    :
            [
                'Pick a season : the page background changes and drifts. With none, the still texture.' ,
                'Turn the season off : the texture comes back at once, without a reload ; turn it back on.' ,
                'Change the day : the calendar’s season follows the windows, the one over the new year included.' ,
                'With « Reduce motion » in the system, the motif stays and stops moving.' ,
            ] ,
            season   : 'Season shown' ,
            none     : 'None' ,
            seasons  : { autumn : 'Autumn' , summer : 'Summer' , winter : 'Winter' } ,
            turnOff  : 'Turn the season off' ,
            turnOn   : 'Turn the season back on' ,
            noSwitch : 'No season : nothing to turn off.' ,
            day      : 'The day' ,
            calendar : 'Season of the calendar : {0}' ,
            windows  : 'Windows : {0}' ,
        } ,
    } ,
} ;

export default backgrounds ;
