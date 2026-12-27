const linkCardNarrow =
{
    fr :
    {
        title   : 'Une ligne qui change de forme sur un écran étroit (`LinkCard`, `narrow`)' ,
        text    : 'Sous 640 px de large, la vignette devient un petit carré à côté du titre, les étiquettes prennent toute la largeur, et le montant et les boutons passent en bas. Réduisez la fenêtre pour le voir.' ,
        adapted : 'Seconde forme sous 640 px' ,
        note    : 'Le titre, l’image et les boutons ne sont écrits qu’une fois : `right` descend de lui-même, et `end` se place juste avant.' ,

        copy  : 'Copier' ,
        keep  : 'Garder' ,
        more  : 'Plus' ,
        share : 'Partager' ,

        tags : [ 'En plein air' , 'Débutants' , 'Places limitées' ] ,

        rows :
        {
            garden   : { dates : '3 mars' , place : 'Jardin des plantes' , title : 'Atelier semis' } ,
            walk     : { dates : '12 → 19 avril' , place : 'Départ de la gare' , title : 'Une semaine de marche entre les lacs et les refuges, avec un guide, des étapes courtes et le portage des sacs jusqu’au soir' } ,
            painting : { dates : '8 et 9 mars' , place : 'Salle 2' , title : 'Aquarelle, sans zone du milieu' } ,
            music    : { place : 'Kiosque du parc' , title : 'Concert libre, sans ligne du bas' } ,
            photo    : { dates : '22 mars' , place : 'Studio du port' , title : 'Portrait en lumière naturelle, avec une image plus grande' } ,
            cooking  : { dates : '30 mars' , place : 'Cuisine partagée' , title : 'Pain au levain, avec trois boutons' } ,
        } ,
    } ,

    en :
    {
        title   : 'A row that changes shape on a narrow screen (`LinkCard`, `narrow`)' ,
        text    : 'Under 640 px wide, the thumbnail becomes a small square beside the title, the tags take the whole width, and the amount and the buttons move to the bottom. Make the window narrower to see it.' ,
        adapted : 'Second shape under 640 px' ,
        note    : 'The title, the image and the buttons are written once: `right` moves down by itself, and `end` comes just before it.' ,

        copy  : 'Copy' ,
        keep  : 'Keep' ,
        more  : 'More' ,
        share : 'Share' ,

        tags : [ 'Outdoors' , 'Beginners' , 'Limited places' ] ,

        rows :
        {
            garden   : { dates : '3 March' , place : 'Botanical garden' , title : 'Sowing workshop' } ,
            walk     : { dates : '12 → 19 April' , place : 'From the station' , title : 'A week of walking between the lakes and the huts, with a guide, short stages and the bags carried until the evening' } ,
            painting : { dates : '8 and 9 March' , place : 'Room 2' , title : 'Watercolour, without a middle' } ,
            music    : { place : 'Park bandstand' , title : 'Free concert, without a last line' } ,
            photo    : { dates : '22 March' , place : 'Harbour studio' , title : 'Portraits in daylight, with a larger image' } ,
            cooking  : { dates : '30 March' , place : 'Shared kitchen' , title : 'Sourdough bread, with three buttons' } ,
        } ,
    } ,
} ;

export default linkCardNarrow ;
