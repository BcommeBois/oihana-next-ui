/**
 * Labels of the PDF viewer demo.
 */
const viewer =
{
    fr :
    {
        intro : 'Le moteur est pdf.js, chargé à la demande à travers react-pdf et servi par l’application sous /pdfjs/<version>/ — worker, décodeurs WebAssembly et polices, gardés en cache par le service worker. Ouvrez l’onglet Réseau : rien ne vient d’un CDN.' ,
        engine :
        {
            ready   : 'pdf.js {0}' ,
            missing : 'react-pdf n’est pas installé.' ,
            waiting : 'moteur en cours de chargement' ,
        } ,

        viewer :
        {
            title   : 'La visionneuse' ,
            text    : 'Toutes les pages dans une colonne qui défile, la page courante suivie au défilement, le zoom par paliers. Seules les pages proches de l’écran sont dessinées : les autres gardent un espace blanc de leur taille. Les vignettes, la recherche (sans souci de casse ni d’accents, Entrée pour l’occurrence suivante), la rotation, les couleurs inversées (showInvert) ; imprimer depuis la page, à 150 dpi, ou ouvrir le document dans un onglet ; plein écran couvre la fenêtre de l’application avec la visionneuse. Au clavier, la visionneuse ayant le focus : Page précédente / suivante, Début / Fin, + / −, r, Ctrl+F.' ,
            fit     : 'Ajustement' ,
            fits    : { width : 'largeur' , page : 'page' , none : 'réelle' } ,
            toolbar : 'Barre d’outils' ,
            toolbars : { top : 'haut' , bottom : 'bas' , both : 'les deux' , none : 'sans' } ,
            textLayer : 'Couche texte' ,
            textHelp : 'Couche texte : pdf.js dessine la page en image, puis pose par-dessus une couche de texte invisible, au même endroit que dans l’image — c’est elle qui rend le texte sélectionnable, copiable et lisible par un lecteur d’écran. Essayez de sélectionner le texte de la page avec et sans. Sans, le rendu est un peu plus léger : un PDF scanné n’en a pas besoin.' ,
            page    : 'Page {0} sur {1}' ,
            zoom    : 'Zoom {0} %' ,
            tools :
            {
                label : 'Éléments de la barre' ,
                names :
                {
                    tooltips       : 'Infobulles' ,
                    showZoom       : 'Zoom' ,
                    showFit        : 'Ajustement' ,
                    showThumbnails : 'Vignettes' ,
                    showSearch     : 'Recherche' ,
                    showRotate     : 'Rotation' ,
                    showInvert     : 'Couleurs inversées' ,
                    showPrint      : 'Imprimer' ,
                    showOpenInTab  : 'Ouvrir dans un onglet' ,
                    showDownload   : 'Télécharger' ,
                    showFullscreen : 'Plein écran' ,
                } ,
            } ,
        } ,

        dropped :
        {
            title  : 'Un PDF déposé' ,
            text   : 'Un fichier déposé ou choisi s’ouvre tel quel : la visionneuse prend un File comme une adresse. Rien ne part sur le réseau. La croix de la liste le retire ; déposez-en un autre pour le remplacer.' ,
            label  : 'Déposez un PDF' ,
            helper : 'Un seul fichier, 20 Mo au plus.' ,
            empty  : 'Déposez un PDF ci-dessus pour l’ouvrir ici.' ,
        } ,

        long :
        {
            title    : 'Quarante pages' ,
            text     : 'Faites défiler : les pages se dessinent à l’approche et se libèrent en s’éloignant. Le compteur dit combien sont dessinées à cet instant. Essayez les vignettes et la recherche (« line 12 », par exemple).' ,
            rendered : 'Pages dessinées : {0} sur {1}' ,
        } ,

        panel :
        {
            title    : 'Dans un panneau' ,
            text     : 'PdfPanel : la visionneuse dans un panneau latéral sur ordinateur, plein écran sous sm. Il s’ouvre comme toute modale, prend les props de la visionneuse, et un footerNode épingle les actions de l’application sous le document.' ,
            open     : 'Ouvrir dans un panneau' ,
            download : 'Télécharger' ,
            close    : 'Fermer' ,
        } ,

        api :
        {
            title  : 'Un PDF derrière une API' ,
            text   : 'La route /api/documents/sample de la vitrine n’envoie le document qu’avec l’en-tête Authorization. La visionneuse reçoit { url , headers } : pdf.js envoie l’en-tête lui-même et garde ses requêtes par plages. Sans l’en-tête, la route répond 401 et la visionneuse le dit, et la page le toaste par onError — en développement, react-pdf répète aussi l’erreur dans la console.' ,
            header : 'Envoyer l’en-tête' ,
            refused : 'Le serveur a refusé le document ({0}).' ,
            failed  : 'Le document n’a pas pu être ouvert : {0}' ,
        } ,

        secret :
        {
            title : 'Un PDF protégé' ,
            text  : 'Le document demande son mot de passe avant de s’ouvrir, et le redemande s’il est faux. Celui-ci : « oihana ».' ,
            open  : 'Ouvrir le document protégé' ,
        } ,
    } ,
    en :
    {
        intro : 'The engine is pdf.js, loaded on demand through react-pdf and served by the application under /pdfjs/<version>/ — worker, WebAssembly decoders and fonts, kept by the service worker. Open the Network tab: nothing comes from a CDN.' ,
        engine :
        {
            ready   : 'pdf.js {0}' ,
            missing : 'react-pdf is not installed.' ,
            waiting : 'engine loading' ,
        } ,

        viewer :
        {
            title   : 'The viewer' ,
            text    : 'Every page in a scrolling column, the current page followed as you scroll, zoom by steps. Only the pages near the screen are drawn: the others keep a white placeholder of their size. Thumbnails, search (case and accents ignored, Enter for the next match), rotation, inverted colours (showInvert); print from the page, at 150 dpi, or open the document in a tab; full screen covers the application’s window with the viewer. With the keyboard, the viewer focused: Page Up / Down, Home / End, + / −, r, Ctrl+F.' ,
            fit     : 'Fit' ,
            fits    : { width : 'width' , page : 'page' , none : 'actual' } ,
            toolbar : 'Toolbar' ,
            toolbars : { top : 'top' , bottom : 'bottom' , both : 'both' , none : 'none' } ,
            textLayer : 'Text layer' ,
            textHelp : 'Text layer: pdf.js draws the page as an image, then lays an invisible text layer over it, each word where it is in the image — what makes the text selectable, copyable and readable by a screen reader. Try selecting the page’s text with and without it. Without it, drawing is a little lighter: a scanned PDF has no use for it.' ,
            page    : 'Page {0} of {1}' ,
            zoom    : 'Zoom {0}%' ,
            tools :
            {
                label : 'Toolbar items' ,
                names :
                {
                    tooltips       : 'Tooltips' ,
                    showZoom       : 'Zoom' ,
                    showFit        : 'Fit' ,
                    showThumbnails : 'Thumbnails' ,
                    showSearch     : 'Search' ,
                    showRotate     : 'Rotate' ,
                    showInvert     : 'Inverted colours' ,
                    showPrint      : 'Print' ,
                    showOpenInTab  : 'Open in a tab' ,
                    showDownload   : 'Download' ,
                    showFullscreen : 'Full screen' ,
                } ,
            } ,
        } ,

        dropped :
        {
            title  : 'A dropped PDF' ,
            text   : 'A dropped or picked file opens as it is: the viewer takes a File like a url. Nothing goes over the network. The cross in the list removes it; drop another one to replace it.' ,
            label  : 'Drop a PDF' ,
            helper : 'One file, 20 MB at most.' ,
            empty  : 'Drop a PDF above to open it here.' ,
        } ,

        long :
        {
            title    : 'Forty pages' ,
            text     : 'Scroll: pages are drawn as they come near and freed as they go. The counter says how many are drawn right now. Try the thumbnails and the search (« line 12 », say).' ,
            rendered : 'Pages drawn: {0} out of {1}' ,
        } ,

        panel :
        {
            title    : 'In a panel' ,
            text     : 'PdfPanel: the viewer in a side panel on a desktop, full screen below sm. It opens like any modal, takes the viewer’s props, and a footerNode pins the application’s actions under the document.' ,
            open     : 'Open in a panel' ,
            download : 'Download' ,
            close    : 'Close' ,
        } ,

        api :
        {
            title  : 'A PDF behind an API' ,
            text   : 'The showcase’s route /api/documents/sample sends the document only with the Authorization header. The viewer is given { url , headers }: pdf.js sends the header itself and keeps its range requests. Without the header the route answers 401, and the viewer says so, and the page toasts it through onError — in development, react-pdf also repeats the error in the console.' ,
            header : 'Send the header' ,
            refused : 'The server refused the document ({0}).' ,
            failed  : 'The document could not be opened: {0}' ,
        } ,

        secret :
        {
            title : 'A protected PDF' ,
            text  : 'The document asks its password before opening, and asks again when it is wrong. This one: « oihana ».' ,
            open  : 'Open the protected document' ,
        } ,
    } ,
} ;

export default viewer ;
