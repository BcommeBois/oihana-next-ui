const panelEntry =
{
    fr :
    {
        title       : 'Un panneau ouvert par l’URL' ,
        description : 'createPanelEntry( \'item\' ) : ouvrir pousse une entrée d’historique (?item=…), Retour ferme le panneau au lieu de quitter la page. Suivant / Précédent remplacent l’entrée : Retour ferme toujours, sans repasser par chaque élément. L’adresse se copie, et rouverte dans un nouvel onglet, le panneau s’y ouvre — le fermer retire alors le paramètre sur place.' ,
        open        : 'Ouvrir' ,
        previous    : 'Précédent' ,
        next        : 'Suivant' ,
        close       : 'Fermer' ,
        address     : 'Adresse du panneau' ,
        leave       : 'Quitter vers les onglets' ,
        leaveHelp   : 'Retour depuis la page des onglets revient ici sans rouvrir le panneau.' ,
        current     : 'Paramètre lu : {0}' ,
        none        : 'aucun' ,
        items       :
        {
            mercury : { name : 'Mercure' , text : 'La plus proche du Soleil, une année de 88 jours.' } ,
            venus   : { name : 'Vénus'   , text : 'Une journée plus longue que son année.' } ,
            earth   : { name : 'Terre'   , text : 'La seule planète connue à porter de l’eau liquide en surface.' } ,
            mars    : { name : 'Mars'    , text : 'Le plus haut volcan du système solaire, Olympus Mons.' } ,
        } ,
    } ,

    en :
    {
        title       : 'A panel opened by the URL' ,
        description : 'createPanelEntry( \'item\' ) : opening pushes a history entry (?item=…), Back closes the panel instead of leaving the page. Next / Previous replace the entry : Back still closes, without walking every item. The address can be copied, and reopened in a new tab, the panel opens there — closing it then removes the parameter in place.' ,
        open        : 'Open' ,
        previous    : 'Previous' ,
        next        : 'Next' ,
        close       : 'Close' ,
        address     : 'Address of the panel' ,
        leave       : 'Leave for the tabs' ,
        leaveHelp   : 'Back from the tabs page comes here without opening the panel again.' ,
        current     : 'Parameter read : {0}' ,
        none        : 'none' ,
        items       :
        {
            mercury : { name : 'Mercury' , text : 'The closest to the Sun, a year of 88 days.' } ,
            venus   : { name : 'Venus'   , text : 'A day longer than its year.' } ,
            earth   : { name : 'Earth'   , text : 'The only planet known to carry liquid water on its surface.' } ,
            mars    : { name : 'Mars'    , text : 'The highest volcano of the solar system, Olympus Mons.' } ,
        } ,
    } ,
} ;

export default panelEntry ;
