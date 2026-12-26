const formZone =
{
    fr :
    {
        title       : 'Zone de formulaire (`FormZone`)' ,
        description : 'Un cadre avec son titre, pour un formulaire qui parle de plusieurs sujets : une zone par sujet. Un lecteur d’écran annonce le titre avec les champs.' ,

        simple : { title : 'Une icône, un titre, des champs' , zone : 'Coordonnées' , name : 'Nom' , email : 'Adresse électronique' } ,

        end :
        {
            title : 'Un interrupteur au bout du titre (`titleEnd`)' ,
            text  : 'Éteint, il cache les champs : seul le bandeau reste.' ,
            zone  : 'Rappels' ,
            email : 'Envoyer à' ,
            copy  : 'M’envoyer une copie' ,
        } ,

        detail :
        {
            title : 'Un petit détail après le titre (`detail`)' ,
            zone  : 'Étiquettes' ,
            add   : 'Ajouter' ,
            tag   : 'Étiquette {0}' ,
        } ,

        bare : { title : 'Sans champ : le bandeau seul' , zone : 'Mode hors ligne' } ,
    } ,

    en :
    {
        title       : 'Zone of a form (`FormZone`)' ,
        description : 'A frame with its title, for a form that holds several subjects: one zone each. A screen reader announces the title with the fields.' ,

        simple : { title : 'An icon, a title, some fields' , zone : 'Contact details' , name : 'Name' , email : 'Email address' } ,

        end :
        {
            title : 'A switch at the end of the title (`titleEnd`)' ,
            text  : 'Off, it hides the fields: only the header is left.' ,
            zone  : 'Reminders' ,
            email : 'Send to' ,
            copy  : 'Send me a copy' ,
        } ,

        detail :
        {
            title : 'A short word after the title (`detail`)' ,
            zone  : 'Tags' ,
            add   : 'Add' ,
            tag   : 'Tag {0}' ,
        } ,

        bare : { title : 'Without a field: the header alone' , zone : 'Offline mode' } ,
    } ,
} ;

export default formZone ;
