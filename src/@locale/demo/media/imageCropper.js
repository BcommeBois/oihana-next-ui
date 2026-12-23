/**
 * Labels of the lab's page of the cropper.
 */
const imageCropper =
{
    fr :
    {
        page :
        {
            title       : 'Dans la page' ,
            description : 'Déplacez le cadre, tirez ses coins ou ses côtés. Au clavier, Tab choisit le cadre ou un coin, les flèches le bougent, plus vite avec Maj. Le bouton « Position et taille exactes » ouvre quatre champs, pour recadrer sans glisser. Un PNG garde sa transparence.' ,
            choose      : 'Prenez une image de votre appareil' ,
            helper      : 'Rien n’est envoyé' ,
            crop        : 'Recadrer' ,
            example     : 'Reprendre l’exemple' ,
            resize      : 'Réduire à 1600 px (resize)' ,
            result      : 'Le nouveau fichier' ,
            empty       : 'Rien pour l’instant' ,
            failed      : 'Le fichier n’a pas pu être écrit : {0}' ,
            alt         : 'Le résultat du recadrage' ,
            free        : 'Libre' ,
            credit      : 'Image de Big Buck Bunny, (c) copyright 2008, Blender Foundation / www.bigbuckbunny.org' ,
        } ,

        avatar :
        {
            title       : 'Un avatar, dans une fenêtre' ,
            description : 'round montre un cadre rond, mais le fichier reste carré : c’est l’écran qui l’arrondit. Ici, il est réduit à 256 pixels. Rouvrez la fenêtre : defaultValue retrouve le cadre.' ,
            open        : 'Recadrer l’avatar' ,
            alt         : 'L’avatar' ,
        } ,

        refused :
        {
            title       : 'Ce qui n’est pas recadré' ,
            description : 'Un SVG perdrait ses tracés, un GIF son animation.' ,
        } ,
    } ,

    en :
    {
        page :
        {
            title       : 'In the page' ,
            description : 'Move the frame, pull its corners or its sides. With the keyboard, Tab chooses the frame or a corner, the arrows move it, faster with Shift. The « Exact place and size » button opens four fields, to crop without dragging. A PNG keeps its transparency.' ,
            choose      : 'Take an image of your device' ,
            helper      : 'Nothing is sent' ,
            crop        : 'Crop' ,
            example     : 'Back to the example' ,
            resize      : 'Shrink to 1600 px (resize)' ,
            result      : 'The new file' ,
            empty       : 'Nothing yet' ,
            failed      : 'The file could not be written : {0}' ,
            alt         : 'The result of the crop' ,
            free        : 'Free' ,
            credit      : 'Image from Big Buck Bunny, (c) copyright 2008, Blender Foundation / www.bigbuckbunny.org' ,
        } ,

        avatar :
        {
            title       : 'An avatar, in a dialog' ,
            description : 'round shows a round frame, but the file stays square : the screen rounds it. Here it is shrunk to 256 pixels. Open the dialog again : defaultValue finds the frame back.' ,
            open        : 'Crop the avatar' ,
            alt         : 'The avatar' ,
        } ,

        refused :
        {
            title       : 'What is not cropped' ,
            description : 'An SVG would lose its shapes, a GIF its animation.' ,
        } ,
    } ,
} ;

export default imageCropper ;
