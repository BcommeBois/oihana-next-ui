const progress =
{
    fr :
    {
        simple : 'Une barre simple (`value`)' ,
        label  : 'Avec un nom (`label`)' ,
        value  : 'Avec le pourcentage (`showValue`)' ,
        colors : 'Les couleurs (`color`)' ,
        format : 'Une autre écriture (`formatValue`)' ,
        helper : 'Avec une aide (`helper`)' ,
        error  : 'Avec une erreur (`error`)' ,
        waiting : { title : 'Durée inconnue (sans `value`)' , text : 'Sans valeur, la barre bouge sans s’arrêter.' } ,

        words :
        {
            loading    : 'Chargement' ,
            working    : 'Traitement' ,
            download   : 'Téléchargement' ,
            upload     : 'Envoi' ,
            storage    : 'Espace utilisé' ,
            tasks      : 'Tâches terminées' ,
            level      : 'Niveau' ,
            install    : 'Installation' ,
            installing : 'Installation des dépendances…' ,
            backup     : 'Sauvegarde' ,
            time       : 'Encore 5 minutes environ' ,
            lost       : 'La connexion est perdue. Réessayez.' ,
            analysis   : 'Analyse' ,
        } ,
        units : { gb : '{0} Go' , gbOf : '{0} Go sur {1} Go' , of : '{0} sur {1}' , points : '{0} points sur {1}' } ,

        uses :
        {
            title  : 'Exemples d’usage' ,

            file :
            {
                title   : 'L’envoi d’un fichier' ,
                sending : 'Envoi…' ,
                sent    : 'Le fichier est envoyé.' ,
                size    : '2,4 Mo sur 5,8 Mo' ,
                left    : 'encore 30 s' ,
                done    : 'terminé' ,
                cancel  : 'Annuler' ,
                open    : 'Ouvrir le fichier' ,
            } ,

            profile :
            {
                title  : 'Un profil à remplir' ,
                label  : 'Votre profil' ,
                helper : 'Remplissez votre profil pour utiliser toutes les fonctions.' ,
                infos  : 'Informations' ,
                photo  : 'Photo' ,
                bio    : 'Présentation' ,
                links  : 'Liens' ,
            } ,

            install :
            {
                title     : 'Une installation en quatre étapes' ,
                download  : '1. Téléchargement' ,
                extract   : '2. Extraction' ,
                install   : '3. Installation' ,
                configure : '4. Réglages' ,
            } ,

            storage :
            {
                title     : 'Un espace de stockage' ,
                documents : 'Documents' ,
                photos    : 'Photos' ,
                videos    : 'Vidéos' ,
                other     : 'Autres' ,
                total     : 'Total :' ,
                more      : 'Ajouter de l’espace' ,
            } ,
            skills : 'Des compétences' ,
        } ,
    } ,

    en :
    {
        simple : 'A plain bar (`value`)' ,
        label  : 'With a name (`label`)' ,
        value  : 'With the percentage (`showValue`)' ,
        colors : 'The colours (`color`)' ,
        format : 'Another way to write it (`formatValue`)' ,
        helper : 'With some help (`helper`)' ,
        error  : 'With an error (`error`)' ,

        waiting :
        {
            title : 'Unknown duration (without `value`)' ,
            text  : 'Without a value, the bar moves without stopping.' ,
        } ,

        words :
        {
            loading    : 'Loading' ,
            working    : 'Processing' ,
            download   : 'Download' ,
            upload     : 'Upload' ,
            storage    : 'Space used' ,
            tasks      : 'Tasks done' ,
            level      : 'Level' ,
            install    : 'Installation' ,
            installing : 'Installing the dependencies…' ,
            backup     : 'Backup' ,
            time       : 'About 5 minutes left' ,
            lost       : 'The connection is lost. Try again.' ,
            analysis   : 'Analysis' ,
        } ,
        units : { gb : '{0} GB' , gbOf : '{0} GB of {1} GB' , of : '{0} of {1}' , points : '{0} points of {1}' } ,

        uses :
        {
            title  : 'Examples of use' ,

            file :
            {
                title   : 'Sending a file' ,
                sending : 'Sending…' ,
                sent    : 'The file is sent.' ,
                size    : '2.4 MB of 5.8 MB' ,
                left    : '30 s left' ,
                done    : 'done' ,
                cancel  : 'Cancel' ,
                open    : 'Open the file' ,
            } ,

            profile :
            {
                title  : 'A profile to fill in' ,
                label  : 'Your profile' ,
                helper : 'Fill in your profile to use all the functions.' ,
                infos  : 'Information' ,
                photo  : 'Picture' ,
                bio    : 'About you' ,
                links  : 'Links' ,
            } ,

            install :
            {
                title     : 'An installation in four steps' ,
                download  : '1. Download' ,
                extract   : '2. Extraction' ,
                install   : '3. Installation' ,
                configure : '4. Settings' ,
            } ,

            storage :
            {
                title     : 'A storage space' ,
                documents : 'Documents' ,
                photos    : 'Photos' ,
                videos    : 'Videos' ,
                other     : 'Other' ,
                total     : 'Total:' ,
                more      : 'Add space' ,
            } ,
            skills : 'Skills' ,
        } ,
    } ,
} ;

export default progress ;
