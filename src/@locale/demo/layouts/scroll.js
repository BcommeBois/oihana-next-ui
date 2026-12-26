const scroll =
{
    fr :
    {
        title       : 'Les zones qui défilent' ,
        description : 'Une barre fine, de la couleur du texte. Sur un Mac au pavé tactile, elle ne se montre que pendant le défilement.' ,
        item        : 'Ligne {0}' ,
        column      : 'Colonne {0}' ,
        list        : { title : 'Une liste' , text : 'La barre est plus marquée quand la souris est sur la zone.' } ,
        fade        : { title : 'Un fondu (`useScrollFade`)' , text : 'Avec `axis : \'y\'`, la liste s’efface en haut ou en bas, là où elle continue.' } ,
        table       : { title : 'Un tableau large' , text : 'La barre du bas reste : à la souris, elle sert à aller sur le côté.' } ,
        ground      : { title : 'Sur un fond de couleur' , text : 'La barre suit la couleur du texte.' } ,
        hidden      : { title : 'Sans barre' , text : 'Une classe suffit : `[scrollbar-width:none]`. Le fondu dit alors qu’il en reste.' } ,
    } ,

    en :
    {
        title       : 'The areas that scroll' ,
        description : 'A thin bar, of the colour of the text. On a Mac with a trackpad, it shows only while scrolling.' ,
        item        : 'Line {0}' ,
        column      : 'Column {0}' ,
        list        : { title : 'A list' , text : 'The bar is stronger while the pointer is on the area.' } ,
        fade        : { title : 'A fade (`useScrollFade`)' , text : 'With `axis : \'y\'`, the list fades at the top or at the bottom, where it goes on.' } ,
        table       : { title : 'A wide table' , text : 'The bar at the bottom stays: with a mouse, it is there to go sideways.' } ,
        ground      : { title : 'On a coloured ground' , text : 'The bar follows the colour of the text.' } ,
        hidden      : { title : 'Without a bar' , text : 'One class is enough: `[scrollbar-width:none]`. The fade then says there is more.' } ,
    } ,
} ;

export default scroll ;
