import searchPalette from './searchPalette' ;

/**
 * Default copy of the search of the menu :
 * {@link module:display/ui/navigation/NavigationSearch} and
 * {@link module:display/ui/NavigationPalette}. The words of the palette, with
 * those that speak of pages.
 *
 * `{0}` is what was typed in `empty`, the number of pages in `count`.
 */
const navigationSearch =
{
    fr :
    {
        ...searchPalette.fr ,
        clearRecent      : 'Vider' ,
        clearRecentTitle : 'Vider les dernières rubriques ouvertes' ,
        count       : '{0} rubriques trouvées' ,
        countOne    : 'Une rubrique trouvée' ,
        empty       : 'Aucune rubrique pour « {0} »' ,
        label       : 'Chercher une rubrique' ,
        placeholder : 'Chercher une rubrique…' ,
        recent      : 'Dernières rubriques ouvertes' ,
        results     : 'Rubriques trouvées' ,
    } ,

    en :
    {
        ...searchPalette.en ,
        clearRecent      : 'Clear' ,
        clearRecentTitle : 'Clear the last pages opened' ,
        count       : '{0} pages found' ,
        countOne    : 'One page found' ,
        empty       : 'No page for “{0}”' ,
        label       : 'Find a page' ,
        placeholder : 'Find a page…' ,
        recent      : 'Last pages opened' ,
        results     : 'Pages found' ,
    } ,
} ;

export default navigationSearch ;
