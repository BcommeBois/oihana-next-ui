const itemsLayout =
{
    fr :
    {
        title   : 'Une collection, trois affichages (`ItemsLayout`, `LinkCard`)' ,
        text    : 'La même carte s’adapte à la liste, à la grille et à la mosaïque. La dernière s’affiche sans lien (`navigable={ false }`).' ,
        locked  : 'Pas de lien' ,
        restore : 'Tout remettre' ,
        note    : '`ItemComponent` est un composant, pas une fonction : une page dessinée par le serveur peut donc le donner. `itemPropName` change le nom sous lequel il reçoit l’élément, `item` par défaut.' ,

        items :
        {
            aurora : 'Aurore boréale' ,
            dune   : 'Dune au crépuscule' ,
            alley  : 'Ruelle sous la pluie' ,
            bridge : 'Pont de fer' ,
            forest : 'Forêt de brume' ,
            beacon : 'Phare au matin' ,
        } ,
    } ,

    en :
    {
        title   : 'One collection, three displays (`ItemsLayout`, `LinkCard`)' ,
        text    : 'The same card adapts to the list, to the grid and to the mosaic. The last one shows without a link (`navigable={ false }`).' ,
        locked  : 'No link' ,
        restore : 'Put everything back' ,
        note    : '`ItemComponent` is a component, not a function: a page drawn by the server can therefore give it. `itemPropName` changes the name under which it receives the item, `item` by default.' ,

        items :
        {
            aurora : 'Northern lights' ,
            dune   : 'Dune at dusk' ,
            alley  : 'Alley in the rain' ,
            bridge : 'Iron bridge' ,
            forest : 'Misty forest' ,
            beacon : 'Lighthouse in the morning' ,
        } ,
    } ,
} ;

export default itemsLayout ;
