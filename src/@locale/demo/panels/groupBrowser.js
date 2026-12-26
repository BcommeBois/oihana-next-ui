const groupBrowser =
{
    fr :
    {
        description : 'Une liste de groupes d’un côté, le contenu du groupe choisi de l’autre. Sur un téléphone, la liste d’abord, puis le contenu, avec un retour vers les groupes.' ,

        page :
        {
            title       : 'Dans une page (`GroupBrowser`)' ,
            text        : 'La liste reste en vue pendant que la page défile. Une recherche porte sur tous les groupes à la fois. Un groupe vide est plus pâle.' ,
            label       : 'Rayons' ,
            search      : 'Chercher un produit' ,
            left        : 'Groupes à gauche' ,
            right       : 'Groupes à droite' ,
            side        : 'Côté de la liste' ,
            empty       : 'Rien dans ce rayon pour le moment.' ,
            nothing     : 'Aucun produit trouvé.' ,
            chosen      : 'value = {0}' ,
        } ,

        dialog :
        {
            title  : 'Dans une fenêtre (`fill`)' ,
            text   : 'Chaque colonne défile seule. Le nombre peut être un texte : ici, ce qui est coché.' ,
            open   : 'Composer un panier' ,
            header : 'Composer un panier' ,
            close  : 'Fermer' ,
            status : '{0} produit(s) choisi(s)' ,
        } ,

        sections : { fresh : 'Frais' , grocery : 'Épicerie' , drinks : 'Boissons' } ,

        groups :
        {
            fruits     : { label : 'Fruits'          , items : [ 'Abricot' , 'Ananas' , 'Banane' , 'Cerise' , 'Citron' , 'Fraise' , 'Framboise' , 'Kiwi' , 'Mangue' , 'Melon' , 'Orange' , 'Pêche' , 'Poire' , 'Pomme' , 'Prune' , 'Raisin' ] } ,
            vegetables : { label : 'Légumes'         , items : [ 'Artichaut' , 'Aubergine' , 'Betterave' , 'Brocoli' , 'Carotte' , 'Chou' , 'Concombre' , 'Courgette' , 'Épinard' , 'Haricot vert' , 'Poireau' , 'Poivron' , 'Radis' , 'Tomate' ] } ,
            cheeses    : { label : 'Fromages'        , items : [ 'Brie' , 'Comté' , 'Feta' , 'Mozzarella' , 'Roquefort' ] } ,
            cereals    : { label : 'Pâtes et riz'    , items : [ 'Couscous' , 'Macaroni' , 'Quinoa' , 'Riz complet' , 'Spaghetti' ] } ,
            spices     : { label : 'Épices'          , items : [ 'Cannelle' , 'Cumin' , 'Curcuma' , 'Gingembre' , 'Paprika' , 'Poivre' , 'Safran' ] } ,
            juices     : { label : 'Jus'             , items : [ 'Jus de carotte' , 'Jus d’orange' , 'Jus de pomme' ] } ,
            teas       : { label : 'Thés et tisanes' , items : [ 'Menthe' , 'Rooibos' , 'Thé noir' , 'Thé vert' , 'Verveine' ] } ,
            waters     : { label : 'Eaux'            , items : [] } ,
        } ,
    } ,

    en :
    {
        description : 'A list of groups on one side, the content of the chosen one on the other. On a phone, the list first, then the content, with a way back to the groups.' ,

        page :
        {
            title       : 'In a page (`GroupBrowser`)' ,
            text        : 'The list stays in sight while the page scrolls. A search crosses all the groups at once. An empty group is paler.' ,
            label       : 'Aisles' ,
            search      : 'Search a product' ,
            left        : 'Groups on the left' ,
            right       : 'Groups on the right' ,
            side        : 'Side of the list' ,
            empty       : 'Nothing in this aisle for now.' ,
            nothing     : 'No product found.' ,
            chosen      : 'value = {0}' ,
        } ,

        dialog :
        {
            title  : 'In a dialog (`fill`)' ,
            text   : 'Each column scrolls by itself. The count may be a text: here, what is ticked.' ,
            open   : 'Fill a basket' ,
            header : 'Fill a basket' ,
            close  : 'Close' ,
            status : '{0} product(s) chosen' ,
        } ,

        sections : { fresh : 'Fresh' , grocery : 'Grocery' , drinks : 'Drinks' } ,

        groups :
        {
            fruits     : { label : 'Fruits'         , items : [ 'Apple' , 'Apricot' , 'Banana' , 'Cherry' , 'Grape' , 'Kiwi' , 'Lemon' , 'Mango' , 'Melon' , 'Orange' , 'Peach' , 'Pear' , 'Pineapple' , 'Plum' , 'Raspberry' , 'Strawberry' ] } ,
            vegetables : { label : 'Vegetables'     , items : [ 'Artichoke' , 'Aubergine' , 'Beetroot' , 'Broccoli' , 'Cabbage' , 'Carrot' , 'Courgette' , 'Cucumber' , 'Green bean' , 'Leek' , 'Pepper' , 'Radish' , 'Spinach' , 'Tomato' ] } ,
            cheeses    : { label : 'Cheeses'        , items : [ 'Brie' , 'Cheddar' , 'Feta' , 'Mozzarella' , 'Stilton' ] } ,
            cereals    : { label : 'Pasta and rice' , items : [ 'Brown rice' , 'Couscous' , 'Macaroni' , 'Quinoa' , 'Spaghetti' ] } ,
            spices     : { label : 'Spices'         , items : [ 'Cinnamon' , 'Cumin' , 'Ginger' , 'Paprika' , 'Pepper' , 'Saffron' , 'Turmeric' ] } ,
            juices     : { label : 'Juices'         , items : [ 'Apple juice' , 'Carrot juice' , 'Orange juice' ] } ,
            teas       : { label : 'Teas'           , items : [ 'Black tea' , 'Green tea' , 'Mint' , 'Rooibos' , 'Verbena' ] } ,
            waters     : { label : 'Waters'         , items : [] } ,
        } ,
    } ,
} ;

export default groupBrowser ;
