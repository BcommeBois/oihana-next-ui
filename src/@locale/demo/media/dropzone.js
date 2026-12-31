const dropzone =
{
    fr :
    {
        intro : 'Glissez des fichiers depuis le bureau, ou cliquez sur la zone. Chaque fichier est vérifié avant d’être pris ; un fichier refusé reste dehors, avec sa raison. Un fichier lâché à côté de la zone ne fait rien, et un dossier est refusé avec une phrase. Sur téléphone, la zone s’ouvre au toucher.' ,

        documents :
        {
            title  : 'Des documents' ,
            label  : 'Bons de livraison' ,
            helper : 'PDF, 5 Mo au plus, 3 fichiers au plus' ,
            refuse : 'Essayer sept fichiers refusés' ,
        } ,

        images :
        {
            title  : 'Des images, avec des dimensions minimales' ,
            label  : 'Photos du produit' ,
            helper : 'Images d’au moins 800 × 600 px, réduites à 1600 px (resize), à recadrer si besoin (crop)' ,
        } ,

        avatar :
        {
            title  : 'Un avatar, recadré dès qu’il est choisi' ,
            note   : 'crop={ { required : true , round : true } } : la fenêtre s’ouvre toute seule, et l’annuler ne prend pas l’image. Choisissez-en plusieurs : elles passent l’une après l’autre.' ,
            label  : 'Avatar' ,
            helper : 'Une image d’au moins 128 px, réduite à 512 px' ,
        } ,

        sources :
        {
            title  : 'Coller, ou prendre un dossier' ,
            note   : 'paste : collez une capture d’écran ou un fichier copié, n’importe où dans la page. folders : déposez un dossier, ou choisissez-le avec le bouton. Dans le champ de texte, un texte collé reste un texte.' ,
            label  : 'Pièces du dossier' ,
            helper : 'Tout type, 1000 fichiers par dossier au plus' ,
            field  : 'Collez un texte ici' ,
        } ,

        capture :
        {
            title       : 'Capturer la page' ,
            note        : 'screenCapture : écrivez un message, puis appuyez sur « Capturer la page ». Le navigateur demande quoi partager, la fenêtre se cache un instant, et l’image s’ouvre en plein écran avant d’être prise. Le message reste écrit. annotate : « Annoter » ajoute une flèche ou un texte à la capture, et chaque image de la liste a le même bouton. preview : un appui sur l’image de la liste la rouvre en grand.' ,
            open        : 'Signaler un problème' ,
            unsupported : 'Ce navigateur ne sait pas capturer la page : le bouton n’est pas affiché.' ,
            dialog      : 'Signaler un problème' ,
            message     : 'Que s’est-il passé ?' ,
            label       : 'Images' ,
            helper      : 'Deux images au plus, réduites à 2000 px' ,
            send        : 'Envoyer' ,
        } ,

        form :
        {
            title    : 'Dans un formulaire, avec une règle à soi' ,
            note     : 'name="attachments" : les fichiers partent avec le formulaire. validate refuse ici les exécutables.' ,
            label    : 'Pièces jointes' ,
            helper   : 'Tout type, 10 Mo au plus' ,
            noExe    : 'Pas de fichier exécutable.' ,
            submit   : 'Envoyer' ,
            sent     : 'Reçu par le formulaire' ,
        } ,

        queue :
        {
            title     : 'Envoyer, et suivre chaque fichier' ,
            intro     : 'useUploadQueue tient la file, UploadQueue la montre, useFileDrop fait de toute la carte une cible de dépôt. Le serveur est simulé, assez lent pour voir les barres : choisissez ce qu’il répond. Trois choix restent à l’écran qui envoie : un fichier ou plusieurs, l’un après l’autre ou trois à la fois, envoyés tout de suite ou après un coup d’œil. Un appui sur un fichier l’ouvre, une image se recadre et un son se coupe tant que le fichier n’est pas parti. Avec prepare, chaque fichier est lu avant de partir : sa durée, une image. Un dossier peut être déposé sur la carte.' ,
            helper    : 'Tout type, autant de fichiers que voulu — ou déposez-les n’importe où sur la carte' ,
            helperOne : 'Un seul fichier' ,
            veil      : 'Lâchez pour ajouter à la file' ,
            refused   : 'Ces fichiers ne sont pas acceptés ici' ,
            start     : 'Envoyer les fichiers ({0})' ,
            resume    : 'Reprendre l’envoi' ,
            clear     : 'Retirer les fichiers terminés' ,
            deep      : 'Ajouter un fichier au chemin long' ,
            deepPath  : 'Rapports annuels/2026/Quatrième trimestre/Documents définitifs/Versions relues et approuvées/compte-rendu.txt' ,
            reset     : 'Tout annuler et vider' ,
            reading   : 'Lecture du dossier…' ,
            refusals  : 'Éléments non pris dans le dépôt ({0}) : {1}' ,
            stopped   : 'File arrêtée : le serveur est plein. Les fichiers en attente partiront à la reprise.' ,
            settled   : 'Dernier onSettled' ,
            empty     : 'rien pour l’instant' ,
            settings  :
            {
                concurrency : 'Combien à la fois' ,
                oneByOne    : 'Un par un' ,
                threeAtOnce : 'Trois à la fois' ,
                answer      : 'Ce que répond le serveur' ,
                autoStart   : 'Envoyer dès le dépôt' ,
                oneFile     : 'Un seul fichier' ,
                prepare     : 'Lire chaque fichier avant' ,
            } ,
            answers :
            {
                created   : 'Créé' ,
                duplicate : 'Déjà là' ,
                full      : 'Plein' ,
                network   : 'Réseau coupé' ,
                mixed     : 'Un peu de tout' ,
            } ,
            reasons :
            {
                duplicate   : 'Déjà sur le serveur' ,
                storageFull : 'Le serveur est plein' ,
            } ,
        } ,

        change : 'Dernier onChange' ,
        reject : 'Dernier onReject' ,
        empty  : 'rien pour l’instant' ,
    } ,

    en :
    {
        intro : 'Drag files from the desktop, or click the zone. Every file is checked before it is taken ; a file refused stays out, with its reason. A file dropped beside the zone does nothing, and a folder is refused with a sentence. On a phone, the zone opens with a tap.' ,

        documents :
        {
            title  : 'Documents' ,
            label  : 'Delivery notes' ,
            helper : 'PDF, 5 MB at most, 3 files at most' ,
            refuse : 'Try seven refused files' ,
        } ,

        images :
        {
            title  : 'Images, with minimum dimensions' ,
            label  : 'Product photos' ,
            helper : 'Images of 800 × 600 px at least, shrunk to 1600 px (resize), cropped if needed (crop)' ,
        } ,

        avatar :
        {
            title  : 'An avatar, cropped as it is chosen' ,
            note   : 'crop={ { required : true , round : true } } : the dialog opens by itself, and giving up does not take the image. Choose several : they come one after the other.' ,
            label  : 'Avatar' ,
            helper : 'An image of 128 px at least, shrunk to 512 px' ,
        } ,

        sources :
        {
            title  : 'Paste, or take a folder' ,
            note   : 'paste : paste a screenshot or a copied file, anywhere in the page. folders : drop a folder, or choose it with the button. In the text field, a pasted text stays a text.' ,
            label  : 'Files of the folder' ,
            helper : 'Any type, 1000 files a folder at most' ,
            field  : 'Paste a text here' ,
        } ,

        capture :
        {
            title       : 'Capture the page' ,
            note        : 'screenCapture : write a message, then press “Capture the page”. The browser asks what to share, the dialog goes out of sight for an instant, and the image opens over the whole page before it is taken. The message stays. annotate : “Annotate” adds an arrow or a text to the picture, and each image of the list has the same button. preview : pressing the image in the list opens it in large again.' ,
            open        : 'Report a problem' ,
            unsupported : 'This browser cannot capture the page : the button is not shown.' ,
            dialog      : 'Report a problem' ,
            message     : 'What happened ?' ,
            label       : 'Images' ,
            helper      : 'Two images at most, shrunk to 2000 px' ,
            send        : 'Send' ,
        } ,

        form :
        {
            title    : 'In a form, with a rule of one’s own' ,
            note     : 'name="attachments" : the files are sent with the form. validate refuses executables here.' ,
            label    : 'Attachments' ,
            helper   : 'Any type, 10 MB at most' ,
            noExe    : 'No executable file.' ,
            submit   : 'Send' ,
            sent     : 'Received by the form' ,
        } ,

        queue :
        {
            title     : 'Upload, and follow each file' ,
            intro     : 'useUploadQueue holds the queue, UploadQueue shows it, useFileDrop makes the whole card a drop target. The server is pretended, slow enough to watch the bars : choose what it answers. Three choices are left to the screen that uploads : one file or several, one after the other or three at once, sent at once or after a look. Press a file to open it ; an image can be cropped, and a sound cut, as long as it has not left. With prepare, each file is read before it leaves : its length, an image. A folder can be dropped on the card.' ,
            helper    : 'Any type, as many files as wanted — or drop them anywhere on the card' ,
            helperOne : 'One file' ,
            veil      : 'Drop to add to the queue' ,
            refused   : 'These files are not accepted here' ,
            start     : 'Send the files ({0})' ,
            resume    : 'Resume the upload' ,
            clear     : 'Remove the finished files' ,
            deep      : 'Add a file with a long path' ,
            deepPath  : 'Annual reports/2026/Fourth quarter/Final documents/Reviewed and approved versions/minutes.txt' ,
            reset     : 'Cancel all and empty' ,
            reading   : 'Reading the folder…' ,
            refusals  : 'Items of the drop not taken ({0}) : {1}' ,
            stopped   : 'Queue stopped : the server is full. The waiting files leave when it resumes.' ,
            settled   : 'Last onSettled' ,
            empty     : 'nothing yet' ,
            settings  :
            {
                concurrency : 'How many at once' ,
                oneByOne    : 'One by one' ,
                threeAtOnce : 'Three at once' ,
                answer      : 'What the server answers' ,
                autoStart   : 'Send on drop' ,
                oneFile     : 'One file' ,
                prepare     : 'Read each file first' ,
            } ,
            answers :
            {
                created   : 'Created' ,
                duplicate : 'Already there' ,
                full      : 'Full' ,
                network   : 'Network down' ,
                mixed     : 'A bit of everything' ,
            } ,
            reasons :
            {
                duplicate   : 'Already on the server' ,
                storageFull : 'The server is full' ,
            } ,
        } ,

        change : 'Last onChange' ,
        reject : 'Last onReject' ,
        empty  : 'nothing yet' ,
    } ,
} ;

export default dropzone ;
