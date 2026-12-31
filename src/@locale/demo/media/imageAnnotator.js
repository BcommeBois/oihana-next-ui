/**
 * Labels of the lab's page of the annotator.
 */
const imageAnnotator =
{
    fr :
    {
        dialog :
        {
            title       : 'Dans une fenêtre' ,
            description : 'Prenez votre image, ou gardez l’exemple, puis appuyez sur « Annoter ». L’image gardée s’affiche ici. Rouvrez la fenêtre : defaultValue retrouve les annotations, et vous pouvez les changer.' ,
            choose      : 'Prenez une image de votre appareil' ,
            helper      : 'Rien n’est envoyé. Vous pouvez aussi la coller.' ,
            open        : 'Annoter' ,
            example     : 'Reprendre l’exemple' ,
            alt         : 'L’image annotée' ,
            before      : 'L’image à annoter' ,
            size        : '{0} × {1} px, {2}' ,
        } ,

        page :
        {
            title       : 'Dans la page' ,
            description : 'Le même outil sans fenêtre, avec quelques annotations déjà posées. Prenez la première icône pour les déplacer, tirez leurs points, et appuyez deux fois sur le texte pour le changer. Avec le tampon, un appui le pose, et tirer tourne sa pointe ; les numéros se suivent.' ,
            text        : 'Bonjour !' ,
            save        : 'Fabriquer le fichier' ,
            data        : 'Les annotations' ,
            credit      : 'Image de Big Buck Bunny, (c) copyright 2008, Blender Foundation / www.bigbuckbunny.org' ,
        } ,

        choice :
        {
            title       : 'Moins d’outils' ,
            description : 'tools choisit les outils, shapes les formes, stamps les tampons, colors les couleurs, defaultLook la façon de masquer : ici, un cache plein, deux formes et deux couleurs.' ,
            brand       : 'Violet' ,
            alert       : 'Rose' ,
        } ,
    } ,

    en :
    {
        dialog :
        {
            title       : 'In a dialog' ,
            description : 'Take your image, or keep the example, then press « Annotate ». The image you keep shows here. Open the dialog again : defaultValue finds the annotations back, and you can change them.' ,
            choose      : 'Take an image of your device' ,
            helper      : 'Nothing is sent. You can paste it too.' ,
            open        : 'Annotate' ,
            example     : 'Back to the example' ,
            alt         : 'The annotated image' ,
            before      : 'The image to annotate' ,
            size        : '{0} × {1} px, {2}' ,
        } ,

        page :
        {
            title       : 'In the page' ,
            description : 'The same tool without a dialog, with a few annotations already there. Take the first icon to move them, pull their points, and press the text twice to change it. With the stamp, a press puts it, and a drag turns its point ; the numbers follow each other.' ,
            text        : 'Hello!' ,
            save        : 'Make the file' ,
            data        : 'The annotations' ,
            credit      : 'Image from Big Buck Bunny, (c) copyright 2008, Blender Foundation / www.bigbuckbunny.org' ,
        } ,

        choice :
        {
            title       : 'Fewer tools' ,
            description : 'tools chooses the tools, shapes the shapes, stamps the stamps, colors the colours, defaultLook how it hides : here, one plain colour, two shapes and two colours to draw.' ,
            brand       : 'Purple' ,
            alert       : 'Pink' ,
        } ,
    } ,
} ;

export default imageAnnotator ;
