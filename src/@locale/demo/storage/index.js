/**
 * Labels of the storage demos.
 */
const storage =
{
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
