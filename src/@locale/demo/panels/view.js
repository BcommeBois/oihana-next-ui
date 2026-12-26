const view =
{
    fr :
    {
        description : 'Deux zones et une séparation à déplacer : avec la souris, le doigt ou les flèches du clavier. Un double clic rend la taille de départ. Sur un téléphone, les zones se suivent.' ,

        record :
        {
            title    : 'Une liste et sa fiche (`collapsible`, `storageKey`)' ,
            text     : 'La liste se replie avec le bouton de la séparation. La taille est retenue sur cet appareil.' ,
            label    : 'Recettes' ,
            duration : '{0} min' ,
            serves   : 'Pour {0} personnes' ,
        } ,

        map :
        {
            title : 'Une carte et ses lieux (`minStart`, `minEnd`)' ,
            text  : 'Chaque zone garde une largeur minimale, et la carte suit pendant le geste.' ,
            label : 'Carte des lieux' ,
            list  : 'Lieux' ,
        } ,

        text :
        {
            title   : 'Un texte et son aperçu (`orientation="vertical"`)' ,
            text    : 'L’une sur l’autre, les zones se partagent une hauteur donnée.' ,
            label   : 'Texte en Markdown' ,
            size    : 'size = {0}' ,
            content : '## Compte rendu\n\nLa réunion a duré **une heure**.\n\n- Le calendrier est validé.\n- Les photos arrivent lundi.\n\n> Prochain point dans deux semaines.' ,
        } ,

        recipes :
        {
            soup   : { name : 'Soupe au potiron'     , steps : 'Faire revenir un oignon, ajouter le potiron en morceaux, couvrir d’eau, cuire vingt-cinq minutes, puis mixer avec un peu de crème.' } ,
            quiche : { name : 'Quiche aux poireaux'  , steps : 'Faire fondre les poireaux, les étaler sur la pâte, verser les œufs battus avec la crème, puis cuire trente-cinq minutes à 180 °C.' } ,
            salad  : { name : 'Salade de lentilles'  , steps : 'Cuire les lentilles, les égoutter tièdes, ajouter une échalote, du persil et une vinaigrette à la moutarde.' } ,
            tart   : { name : 'Tarte aux pommes'     , steps : 'Ranger les pommes en rosace sur la pâte, poudrer de sucre, puis cuire quarante minutes à 190 °C.' } ,
            bread  : { name : 'Pain de campagne'     , steps : 'Mélanger, pétrir dix minutes, laisser lever deux heures, façonner, puis cuire quarante-cinq minutes dans un four très chaud.' } ,
        } ,
    } ,

    en :
    {
        description : 'Two areas and a separator to move: with the mouse, a finger or the arrow keys. A double click gives the first size back. On a phone, the areas follow each other.' ,

        record :
        {
            title    : 'A list and its record (`collapsible`, `storageKey`)' ,
            text     : 'The list folds with the button of the separator. The size is kept on this device.' ,
            label    : 'Recipes' ,
            duration : '{0} min' ,
            serves   : 'Serves {0}' ,
        } ,

        map :
        {
            title : 'A map and its places (`minStart`, `minEnd`)' ,
            text  : 'Each area keeps a least width, and the map follows during the gesture.' ,
            label : 'Map of the places' ,
            list  : 'Places' ,
        } ,

        text :
        {
            title   : 'A text and its preview (`orientation="vertical"`)' ,
            text    : 'One above the other, the areas share a given height.' ,
            label   : 'Markdown text' ,
            size    : 'size = {0}' ,
            content : '## Minutes\n\nThe meeting lasted **an hour**.\n\n- The calendar is approved.\n- The photos come on Monday.\n\n> Next meeting in two weeks.' ,
        } ,

        recipes :
        {
            soup   : { name : 'Pumpkin soup'    , steps : 'Soften an onion, add the pumpkin in pieces, cover with water, cook for twenty-five minutes, then blend with a little cream.' } ,
            quiche : { name : 'Leek quiche'     , steps : 'Soften the leeks, spread them on the pastry, pour the eggs beaten with the cream, then bake for thirty-five minutes at 180 °C.' } ,
            salad  : { name : 'Lentil salad'    , steps : 'Cook the lentils, drain them while warm, add a shallot, some parsley and a mustard dressing.' } ,
            tart   : { name : 'Apple tart'      , steps : 'Lay the apples in circles on the pastry, dust with sugar, then bake for forty minutes at 190 °C.' } ,
            bread  : { name : 'Farmhouse bread' , steps : 'Mix, knead for ten minutes, leave to rise for two hours, shape, then bake for forty-five minutes in a very hot oven.' } ,
        } ,
    } ,
} ;

export default view ;
