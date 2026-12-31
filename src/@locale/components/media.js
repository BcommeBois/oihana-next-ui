/**
 * Default copy of the media components.
 *
 * `photo` is the copy of `PhotoCapture` : its two buttons, the name of each
 * thumbnail and of its remove button (`{0}`, the photo's rank), the message
 * while a photo is prepared, and a file refused — `{0}`, its name — by reason.
 *
 * `dropzone` is the copy of `FileDropzone` : what the zone says — one sentence
 * for a mouse, one for a finger, a phone having nothing to drag — what it says
 * while files hover it, the names of the remove button and of a file that opens
 * (`{0}`, the file's name), and a file refused, by reason : `{0}` is always its
 * name, then `type` none ; `maxSize` and `minSize` its weight and the limit ; `maxFiles`
 * the limit ; `minDimensions` and `maxDimensions` its size and the limit ;
 * `decode` none. A refusal of the host's own `validate` shows its own message,
 * `custom` when it gives none.
 *
 * `uploadQueue` is the copy of `UploadQueue` : the bar of the whole — `{0}`
 * the files over, `{1}` the files started, `{2}` the percent, `{3}` and `{4}`
 * the weight sent and the weight to send — the words of each state (`{0}`,
 * the percent, in `sending`), and the names of the gestures and of a file's
 * bars (`{0}`, the file's name).
 */
const media =
{
    fr :
    {
        dropzone :
        {
            prompt        : 'Glissez des fichiers ici, ou cliquez pour les choisir' ,
            promptPaste   : 'Glissez ou collez des fichiers ici, ou cliquez pour les choisir' ,
            chooseFolder  : 'Choisir un dossier' ,
            capture       : 'Capturer la page' ,
            captureCheck  : 'Vérifier la capture' ,
            captureKeep   : 'Garder cette image' ,
            captureFailed : 'La page n’a pas pu être capturée. Réessayez, ou choisissez une image.' ,
            touch         : 'Touchez pour choisir des fichiers' ,
            accept        : 'Lâchez pour ajouter' ,
            reject        : 'Ces fichiers ne sont pas acceptés ici' ,
            remove        : 'Retirer « {0} »' ,
            crop          : 'Recadrer « {0} »' ,
            cropTip       : 'Recadrer' ,
            cropFailed    : 'La fenêtre de recadrage n’a pas pu s’ouvrir. Réessayez.' ,
            annotate      : 'Annoter « {0} »' ,
            annotateTip   : 'Annoter' ,
            annotateFailed : 'La fenêtre d’annotation n’a pas pu s’ouvrir. Réessayez.' ,
            trim          : 'Couper « {0} »' ,
            trimTip       : 'Couper' ,
            trimFailed    : 'La fenêtre de découpe n’a pas pu s’ouvrir. Réessayez.' ,
            processing    : 'Vérification des fichiers…' ,
            open          : 'Voir « {0} »' ,
            previewFailed : 'La visionneuse n’a pas pu s’ouvrir. Réessayez.' ,
            unplayable    : 'illisible dans ce navigateur' ,
            moreRefused   : 'Et {0} de plus.' ,
            errors     :
            {
                type          : '« {0} » : ce type de fichier n’est pas accepté.' ,
                maxSize       : '« {0} » : trop lourd ({1}, {2} au plus).' ,
                minSize       : '« {0} » : trop léger ({1}, {2} au moins).' ,
                maxFiles      : { one : '« {0} » : {1} fichier au plus.' , other : '« {0} » : {1} fichiers au plus.' } ,
                minDimensions : '« {0} » : image trop petite ({1}, {2} au moins).' ,
                maxDimensions : '« {0} » : image trop grande ({1}, {2} au plus).' ,
                decode        : '« {0} » : image illisible par ce navigateur.' ,
                custom        : '« {0} » : ce fichier n’est pas accepté ici.' ,
                emptyFolder   : '« {0} » : ce dossier ne contient aucun fichier.' ,
                folder        : '« {0} » est un dossier : ouvrez-le et choisissez ses fichiers.' ,
                folderLimit   : '« {0} » : seuls les {1} premiers fichiers ont été lus.' ,
                unreadable    : '« {0} » n’a pas pu être lu.' ,
            } ,
        } ,

        uploadQueue :
        {
            total :
            {
                label : 'Progression de l’envoi' ,
                text  : '{0} / {1} fichiers · {2} % · {3} sur {4}' ,
            } ,
            status :
            {
                ready      : 'Prêt' ,
                waiting    : 'En attente' ,
                sending    : '{0} %' ,
                preparing  : 'Préparation…' ,
                processing : 'Traitement…' ,
                done       : 'Envoyé' ,
                refused    : 'Refusé' ,
                failed     : 'L’envoi a échoué' ,
                cancelled  : 'Annulé' ,
            } ,
            progress      : 'Envoi de « {0} »' ,
            preparation   : 'Préparation de « {0} »' ,
            open          : 'Voir « {0} »' ,
            previewFailed : 'La visionneuse n’a pas pu s’ouvrir. Réessayez.' ,
            unplayable    : 'illisible dans ce navigateur' ,
            cancel        : 'Annuler l’envoi de « {0} »' ,
            retry         : 'Renvoyer « {0} »' ,
            remove        : 'Retirer « {0} »' ,
            crop          : 'Recadrer « {0} »' ,
            cropTip       : 'Recadrer' ,
            cropFailed    : 'La fenêtre de recadrage n’a pas pu s’ouvrir. Réessayez.' ,
            trim          : 'Couper « {0} »' ,
            trimTip       : 'Couper' ,
            trimFailed    : 'La fenêtre de découpe n’a pas pu s’ouvrir. Réessayez.' ,
        } ,

        photo :
        {
            take       : 'Prendre une photo' ,
            gallery    : 'Galerie' ,
            alt        : 'Photo {0}' ,
            remove     : 'Retirer la photo {0}' ,
            crop       : 'Recadrer la photo {0}' ,
            cropTip    : 'Recadrer' ,
            cropFailed : 'La fenêtre de recadrage n’a pas pu s’ouvrir. Réessayez.' ,
            cameraFailed : 'La caméra n’a pas pu s’ouvrir. Réessayez.' ,
            processing : 'Préparation de la photo…' ,
            count      : '{0} / {1}' ,
            errors     :
            {
                type   : '« {0} » n’est pas une image.' ,
                decode : 'Impossible de lire « {0} » : format non pris en charge par ce navigateur.' ,
                encode : 'Impossible de réduire « {0} ».' ,
            } ,
        } ,
    } ,

    en :
    {
        dropzone :
        {
            prompt        : 'Drag files here, or click to choose them' ,
            promptPaste   : 'Drag or paste files here, or click to choose them' ,
            chooseFolder  : 'Choose a folder' ,
            capture       : 'Capture the page' ,
            captureCheck  : 'Check the capture' ,
            captureKeep   : 'Keep this image' ,
            captureFailed : 'The page could not be captured. Try again, or choose an image.' ,
            touch         : 'Tap to choose files' ,
            accept        : 'Drop to add' ,
            reject        : 'These files are not accepted here' ,
            remove        : 'Remove “{0}”' ,
            crop          : 'Crop “{0}”' ,
            cropTip       : 'Crop' ,
            cropFailed    : 'The crop could not open. Try again.' ,
            annotate      : 'Annotate “{0}”' ,
            annotateTip   : 'Annotate' ,
            annotateFailed : 'The annotation could not open. Try again.' ,
            trim          : 'Cut “{0}”' ,
            trimTip       : 'Cut' ,
            trimFailed    : 'The window that cuts could not open. Try again.' ,
            processing    : 'Checking the files…' ,
            open          : 'See “{0}”' ,
            previewFailed : 'The viewer could not open. Try again.' ,
            unplayable    : 'not playable in this browser' ,
            moreRefused   : 'And {0} more.' ,
            errors     :
            {
                type          : '“{0}” : this type of file is not accepted.' ,
                maxSize       : '“{0}” : too heavy ({1}, {2} at most).' ,
                minSize       : '“{0}” : too light ({1}, {2} at least).' ,
                maxFiles      : { one : '“{0}” : {1} file at most.' , other : '“{0}” : {1} files at most.' } ,
                minDimensions : '“{0}” : image too small ({1}, {2} at least).' ,
                maxDimensions : '“{0}” : image too large ({1}, {2} at most).' ,
                decode        : '“{0}” : this browser cannot read the image.' ,
                custom        : '“{0}” : this file is not accepted here.' ,
                emptyFolder   : '“{0}” : this folder holds no file.' ,
                folder        : '“{0}” is a folder : open it and choose its files.' ,
                folderLimit   : '“{0}” : only the first {1} files were read.' ,
                unreadable    : '“{0}” could not be read.' ,
            } ,
        } ,

        uploadQueue :
        {
            total :
            {
                label : 'Upload progress' ,
                text  : '{0} / {1} files · {2} % · {3} of {4}' ,
            } ,
            status :
            {
                ready      : 'Ready' ,
                waiting    : 'Waiting' ,
                sending    : '{0} %' ,
                preparing  : 'Preparing…' ,
                processing : 'Processing…' ,
                done       : 'Sent' ,
                refused    : 'Refused' ,
                failed     : 'The upload failed' ,
                cancelled  : 'Cancelled' ,
            } ,
            progress      : 'Uploading “{0}”' ,
            preparation   : 'Preparing “{0}”' ,
            open          : 'See “{0}”' ,
            previewFailed : 'The viewer could not open. Try again.' ,
            unplayable    : 'not playable in this browser' ,
            cancel        : 'Cancel the upload of “{0}”' ,
            retry         : 'Send “{0}” again' ,
            remove        : 'Remove “{0}”' ,
            crop          : 'Crop “{0}”' ,
            cropTip       : 'Crop' ,
            cropFailed    : 'The crop could not open. Try again.' ,
            trim          : 'Cut “{0}”' ,
            trimTip       : 'Cut' ,
            trimFailed    : 'The window that cuts could not open. Try again.' ,
        } ,

        photo :
        {
            take       : 'Take a photo' ,
            gallery    : 'Gallery' ,
            alt        : 'Photo {0}' ,
            remove     : 'Remove photo {0}' ,
            crop       : 'Crop photo {0}' ,
            cropTip    : 'Crop' ,
            cropFailed : 'The crop could not open. Try again.' ,
            cameraFailed : 'The camera could not open. Try again.' ,
            processing : 'Preparing the photo…' ,
            count      : '{0} / {1}' ,
            errors     :
            {
                type   : '“{0}” is not an image.' ,
                decode : 'Cannot read “{0}” : this browser does not support its format.' ,
                encode : 'Cannot shrink “{0}”.' ,
            } ,
        } ,
    } ,
} ;

export default media ;
