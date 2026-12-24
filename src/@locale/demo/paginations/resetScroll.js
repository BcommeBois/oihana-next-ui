const resetScroll =
{
    fr :
    {
        title : 'Remonter en haut de la page, ou pas (`useResetScroll`)' ,
        text  : 'Descendez jusqu’aux deux boutons, puis comparez. `?page=` fait remonter en haut. `?preview=` laisse la page où elle est : il est dans la liste `ignore` de la vitrine, déclarée une fois pour toutes les pages dans `@configs/ui/dashboard.js`.' ,
        line  : 'Ligne {0}, de quoi faire défiler.' ,
        stays : 'Suivant, sans bouger' ,
        moves : 'Suivant, en haut de la page' ,
    } ,

    en :
    {
        title : 'Back to the top of the page, or not (`useResetScroll`)' ,
        text  : 'Go down to the two buttons, then compare. `?page=` goes back to the top. `?preview=` leaves the page where it is: it is in the `ignore` list of the showcase, declared once for all the pages in `@configs/ui/dashboard.js`.' ,
        line  : 'Line {0}, to have something to scroll.' ,
        stays : 'Next, without moving' ,
        moves : 'Next, at the top of the page' ,
    } ,
} ;

export default resetScroll ;
