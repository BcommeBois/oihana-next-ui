const range =
{
    fr :
    {
        words :
        {
            volume      : 'Volume' ,
            price       : 'Prix' ,
            budget      : 'Budget' ,
            brightness  : 'Luminosité' ,
            temperature : 'Température' ,
            rating      : 'Note' ,
        } ,
        simple   : 'Simple' ,
        label    : 'Avec un nom (`label`)' ,
        value    : 'Afficher la valeur (`showValue` et `valuePosition`)' ,
        sizes    : 'Les tailles (`size`)' ,
        colors   : 'Les couleurs (`color`)' ,
        steps : { title : 'Des paliers et des repères (`step` et `showMarkers`)' , quarters : 'Par quarts' } ,
        format : { title : 'Un format à soi (`formatValue`)' , done : 'Avancement' } ,

        helper :
        {
            title      : 'Avec une aide (`helper`)' ,
            brightness : 'Règle la luminosité de l’écran.' ,
            volume     : 'De 0 à 100.' ,
        } ,
        error : { title : 'Avec une erreur (`error`)' , text : 'Le budget doit être d’au moins {0}.' } ,
        disabled : 'Désactivé (`disabled`)' ,

        controlled :
        {
            title   : 'Une valeur gardée par la page (`value`)' ,
            current : 'Valeur actuelle :' ,
            mute    : 'Couper' ,
            max     : 'À fond' ,
        } ,

        uses :
        {
            title : 'Des exemples d’usage' ,

            audio :
            {
                title   : 'Réglages du son' ,
                volume  : '🔊 Volume' ,
                bass    : '🎵 Graves' ,
                treble  : '🎼 Aigus' ,
                balance : '⚖️ Balance' ,
                center  : 'Au centre' ,
                left    : 'Gauche {0}' ,
                right   : 'Droite {0}' ,
            } ,

            filter :
            {
                title  : 'Filtrer les produits' ,
                price  : 'Prix le plus haut' ,
                helper : 'Les produits plus chers sont masqués.' ,
                rating : 'Note des clients' ,
                stars  : '{0} étoiles et plus' ,
                apply  : 'Appliquer les filtres' ,
            } ,

            survey :
            {
                title     : 'Votre avis' ,
                happy     : 'Êtes-vous satisfait de notre service ?' ,
                recommend : 'Nous conseilleriez-vous à un ami ?' ,
                helper    : '0 : pas du tout. 10 : tout à fait.' ,
                submit    : 'Envoyer' ,
            } ,

            image :
            {
                title      : 'Retouche d’image' ,
                contrast   : 'Contraste' ,
                saturation : 'Saturation' ,
                blur       : 'Flou' ,
                apply      : 'Appliquer' ,
                reset      : 'Remettre à zéro' ,
            } ,
        } ,

        dual :
        {
            title       : 'Un début et une fin (`range` ou `DualRange`)' ,
            text        : 'Deux poignées choisissent un début et une fin. `value` et `defaultValue` sont des paires `[ début , fin ]`, et `onChange` renvoie la paire dans l’ordre. Uniquement à l’horizontale.' ,
            simple      : 'Avec `Range` et l’option `range`' ,
            alone       : 'Avec le composant `DualRange`, sans l’option' ,
            names       : 'Le nom de chaque poignée (`startAriaLabel` et `endAriaLabel`)' ,
            namesText   : 'Un lecteur d’écran annonce le nom de la poignée, puis la valeur mise en forme (`aria-valuetext`).' ,
            coldest     : 'Température la plus basse' ,
            hottest     : 'Température la plus haute' ,
            gap         : 'Un écart à garder (`minGap`)' ,
            gapText     : 'Les deux poignées ne se rapprochent jamais à moins de 10.' ,
            rail        : 'Un clic sur la ligne' ,
            railText    : 'La poignée la plus proche vient à l’endroit du clic.' ,
            release     : 'Au relâchement (`onChangeEnd`)' ,
            releaseText : '`onChangeEnd` est appelée une seule fois, quand vous lâchez la poignée. Pratique pour un filtre qui interroge un serveur.' ,
            released    : 'Reçu au relâchement :' ,
            controlled  : 'Des valeurs gardées par la page' ,
            chosen      : 'Choix :' ,
            reset       : 'Remettre de {0} à {1}' ,
            year        : 'Une valeur sur la même ligne' ,
            years       : 'Années' ,
            looks       : 'Les couleurs et les tailles' ,
            states      : 'Avec une aide, avec une erreur, désactivé' ,
            helper      : 'Déplacez les deux poignées pour choisir un minimum et un maximum.' ,
            error       : 'Le début doit être d’au moins {0}.' ,
            off         : 'Désactivé' ,
        } ,

        vertical :
        {
            title : 'À la verticale (`orientation="vertical"`)' ,
            text  : 'La hauteur se règle avec `height` (`h-64` par défaut). Les repères ne sont pas dessinés.' ,
        } ,
    } ,

    en :
    {
        words :
        {
            volume      : 'Volume' ,
            price       : 'Price' ,
            budget      : 'Budget' ,
            brightness  : 'Brightness' ,
            temperature : 'Temperature' ,
            rating      : 'Rating' ,
        } ,
        simple   : 'Simple' ,
        label    : 'With a name (`label`)' ,
        value    : 'Showing the value (`showValue` and `valuePosition`)' ,
        sizes    : 'The sizes (`size`)' ,
        colors   : 'The colours (`color`)' ,
        steps : { title : 'Steps and marks (`step` and `showMarkers`)' , quarters : 'By quarters' } ,
        format : { title : 'Your own format (`formatValue`)' , done : 'Progress' } ,

        helper :
        {
            title      : 'With a help text (`helper`)' ,
            brightness : 'Sets the brightness of the screen.' ,
            volume     : 'From 0 to 100.' ,
        } ,
        error : { title : 'With an error (`error`)' , text : 'The budget must be at least {0}.' } ,
        disabled : 'Disabled (`disabled`)' ,

        controlled :
        {
            title   : 'A value kept by the page (`value`)' ,
            current : 'Current value:' ,
            mute    : 'Mute' ,
            max     : 'Full' ,
        } ,

        uses :
        {
            title : 'Examples of use' ,

            audio :
            {
                title   : 'Sound settings' ,
                volume  : '🔊 Volume' ,
                bass    : '🎵 Bass' ,
                treble  : '🎼 Treble' ,
                balance : '⚖️ Balance' ,
                center  : 'Centre' ,
                left    : 'Left {0}' ,
                right   : 'Right {0}' ,
            } ,

            filter :
            {
                title  : 'Filter the products' ,
                price  : 'Highest price' ,
                helper : 'The more expensive products are hidden.' ,
                rating : 'Rating by the customers' ,
                stars  : '{0} stars and more' ,
                apply  : 'Apply the filters' ,
            } ,

            survey :
            {
                title     : 'Your opinion' ,
                happy     : 'Are you happy with our service?' ,
                recommend : 'Would you recommend us to a friend?' ,
                helper    : '0: not at all. 10: absolutely.' ,
                submit    : 'Send' ,
            } ,

            image :
            {
                title      : 'Image editing' ,
                contrast   : 'Contrast' ,
                saturation : 'Saturation' ,
                blur       : 'Blur' ,
                apply      : 'Apply' ,
                reset      : 'Reset' ,
            } ,
        } ,

        dual :
        {
            title       : 'A start and an end (`range` or `DualRange`)' ,
            text        : 'Two handles choose a start and an end. `value` and `defaultValue` are pairs `[ start , end ]`, and `onChange` returns the pair in order. Horizontal only.' ,
            simple      : 'With `Range` and the `range` option' ,
            alone       : 'With the `DualRange` component, without the option' ,
            names       : 'The name of each handle (`startAriaLabel` and `endAriaLabel`)' ,
            namesText   : 'A screen reader announces the name of the handle, then the formatted value (`aria-valuetext`).' ,
            coldest     : 'Lowest temperature' ,
            hottest     : 'Highest temperature' ,
            gap         : 'A gap to keep (`minGap`)' ,
            gapText     : 'The two handles never come closer than 10.' ,
            rail        : 'A click on the line' ,
            railText    : 'The nearest handle comes to the place of the click.' ,
            release     : 'On release (`onChangeEnd`)' ,
            releaseText : '`onChangeEnd` is called only once, when you let the handle go. Handy for a filter that asks a server.' ,
            released    : 'Received on release:' ,
            controlled  : 'Values kept by the page' ,
            chosen      : 'Choice:' ,
            reset       : 'Put back from {0} to {1}' ,
            year        : 'A value on the same line' ,
            years       : 'Years' ,
            looks       : 'The colours and the sizes' ,
            states      : 'With a help text, with an error, disabled' ,
            helper      : 'Move the two handles to choose a minimum and a maximum.' ,
            error       : 'The start must be at least {0}.' ,
            off         : 'Disabled' ,
        } ,

        vertical :
        {
            title : 'Vertical (`orientation="vertical"`)' ,
            text  : 'The height is set with `height` (`h-64` by default). The marks are not drawn.' ,
        } ,
    } ,
} ;

export default range ;
