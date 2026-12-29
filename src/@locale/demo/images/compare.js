/**
 * The texts of `demo/images/ImageCompareDemo`.
 */
const compare =
{
    fr :
    {
        title : 'Comparer deux images' ,
        text  : '`ImageCompare` pose deux images l’une sur l’autre. Glissez la poignée, ou cliquez sur l’image ; au clavier, les flèches, Maj avec une flèche, Début et Fin. Un double-clic sur la poignée la remet à sa place.' ,

        front : 'Le fauteuil {0}, vu de face' ,
        room  : 'Le fauteuil {0} dans un salon' ,

        colors : { linen : 'lin' , sage : 'vert sauge' , terracotta : 'terre cuite' } ,
        names  : { linen : 'Lin' , sage : 'Sauge' , terracotta : 'Terre cuite' } ,

        examples :
        {
            basic    : { title : 'Sans réglage'                             , text : 'Il suffit de `before` et de `after`.' } ,
            labels   : { title : 'Des mots sur les images (`showLabels`)'   , text : '« Avant » et « Après », ou le `label` de chaque image. Un mot s’efface avec son image.' } ,
            led      : { title : 'Conduite par la page (`value`)'           , text : 'Les boutons placent la poignée ; `onChange` dit où elle a été posée. Le cadre est carré, avec `aspectRatio`.' } ,
            vertical : { title : 'De haut en bas (`orientation="vertical"`)' , text : 'La poignée monte et descend.' } ,
        } ,
    } ,

    en :
    {
        title : 'Two images compared' ,
        text  : '`ImageCompare` lays two images one over the other. Drag the handle, or press the image ; on the keyboard, the arrows, Shift with an arrow, Home and End. A double press on the handle puts it back.' ,

        front : 'The {0} armchair, seen from the front' ,
        room  : 'The {0} armchair in a living room' ,

        colors : { linen : 'linen' , sage : 'sage green' , terracotta : 'terracotta' } ,
        names  : { linen : 'Linen' , sage : 'Sage' , terracotta : 'Terracotta' } ,

        examples :
        {
            basic    : { title : 'Without a setting'                         , text : '`before` and `after` are enough.' } ,
            labels   : { title : 'Words on the images (`showLabels`)'        , text : '“Before” and “After”, or the `label` of each image. A word goes with its image.' } ,
            led      : { title : 'Led by the page (`value`)'                 , text : 'The buttons place the handle ; `onChange` says where it was left. The frame is square, with `aspectRatio`.' } ,
            vertical : { title : 'From top to bottom (`orientation="vertical"`)' , text : 'The handle goes up and down.' } ,
        } ,
    } ,
} ;

export default compare ;
