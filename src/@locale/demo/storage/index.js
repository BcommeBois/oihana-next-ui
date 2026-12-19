/**
 * Labels of the storage demos.
 */
const storage =
{
    recentList :
    {
        fr :
        {
            title    : 'Les éléments vus récemment' ,
            intro    : 'useRecentList garde une liste « vus récemment » sur l’appareil, pour un compte et par liste ; RecentRecorder y ajoute ce qu’une page montre ; RecentChipsBar la rend en puces (sous md : le dernier vu et une feuille en bas).' ,
            tries    :
            [
                'Ouvrez plusieurs villes : chacune passe en tête de la barre, sans doublon, quatre au plus.' ,
                'Passez au Sud puis revenez au Nord : chaque liste garde ses villes (deux listes au plus dans le même stockage).' ,
                'Passez au compte B : sa barre est vide — la liste du compte A ne lui est pas montrée.' ,
                'Ouvrez une ville puis « Elle n’existe plus » : elle quitte la barre.' ,
                'Ouvrez la page dans un deuxième onglet : la barre suit.' ,
            ] ,
            accounts : { 'demo-a' : 'Compte A' , 'demo-b' : 'Compte B' } ,
            scopes   : { north : 'Nord' , south : 'Sud' } ,
            none     : 'Aucune ville ouverte.' ,
            remove   : 'Elle n’existe plus' ,
            gone     : 'Introuvable — retirée des éléments vus récemment.' ,
        } ,
        en :
        {
            title    : 'Recently viewed' ,
            intro    : 'useRecentList keeps a « recently viewed » list on the device, for one account and per list ; RecentRecorder adds what a page shows ; RecentChipsBar draws it as chips (under md : the last one viewed and a bottom sheet).' ,
            tries    :
            [
                'Open several cities : each one goes first in the bar, without duplicates, four at most.' ,
                'Switch to South and back to North : each list keeps its cities (two lists at most in the same storage).' ,
                'Switch to account B : its bar is empty — account A’s list is not shown to it.' ,
                'Open a city then « It no longer exists » : it leaves the bar.' ,
                'Open the page in a second tab : the bar follows.' ,
            ] ,
            accounts : { 'demo-a' : 'Account A' , 'demo-b' : 'Account B' } ,
            scopes   : { north : 'North' , south : 'South' } ,
            none     : 'No city opened.' ,
            remove   : 'It no longer exists' ,
            gone     : 'Not found — removed from the recently viewed.' ,
        } ,
    } ,
    storedValue :
    {
        fr :
        {
            title  : 'Un état gardé sur l’appareil' ,
            intro  : 'useStoredValue garde une valeur dans le stockage local (et un cookie, pour que le serveur rende déjà la page dans cet état) et la suit d’un onglet à l’autre. Ouvrez ou fermez le panneau, changez la taille du texte, puis rechargez la page ou ouvrez-la dans un deuxième onglet : l’état suit. La taille n’écrit pas de cookie (cookie : false).' ,
            panel  : 'Un panneau qui se souvient' ,
            opened : 'Ouvert' ,
            closed : 'Fermé' ,
            body   : 'Son état ouvert ou fermé, et la taille de ce texte, survivent au rechargement.' ,
            forget : 'Oublier' ,
            sizes  :
            {
                small  : 'Petit' ,
                normal : 'Normal' ,
                large  : 'Grand' ,
            } ,
        } ,
        en :
        {
            title  : 'A state kept on the device' ,
            intro  : 'useStoredValue keeps a value in local storage (and a cookie, so that the server renders the page already in that state) and follows it from one tab to another. Open or close the panel, change the text size, then reload the page or open it in a second tab : the state follows. The size writes no cookie (cookie : false).' ,
            panel  : 'A panel that remembers' ,
            opened : 'Open' ,
            closed : 'Closed' ,
            body   : 'Its open or closed state, and the size of this text, survive a reload.' ,
            forget : 'Forget' ,
            sizes  :
            {
                small  : 'Small' ,
                normal : 'Normal' ,
                large  : 'Large' ,
            } ,
        } ,
    } ,
} ;

export default storage ;
