const form =
{
    fr :
    {
        title       : 'FormModal & ModalFooter' ,
        description : 'Modifiez le nom puis fermez : la question est posée. Enregistrez : le bouton attend, tout est verrouillé, puis la modale se ferme — sauf si le serveur refuse. Modifiez le nom puis rechargez la page : le navigateur pose la question à son tour.' ,

        openForm   : 'Ouvrir le formulaire' ,
        openInfo   : 'Ouvrir une fiche en lecture' ,
        refuse     : 'Le serveur refuse' ,
        nameBadge  : 'nom = {0}' ,
        closeBadge : 'onClose × {0}' ,

        formTitle  : "Renommer l'étiquette" ,
        nameLabel  : 'Nom' ,
        initial    : 'Alpha' ,
        refused    : 'Refusé par le serveur : ce nom est déjà pris. La modale reste ouverte, choisissez-en un autre.' ,
        required   : 'Le nom est obligatoire.' ,
        dirty      : 'Modifications non enregistrées' ,

        infoTitle  : 'Fiche en lecture' ,
        infoClose  : 'Fermer' ,
        infoStatus : 'Aucune décision à prendre ici.' ,
        infoBody   : "Un pied donné onAgree seul n'a qu'un bouton." ,
    } ,
    en :
    {
        title       : 'FormModal & ModalFooter' ,
        description : 'Change the name then close : the question is asked. Save : the button waits, everything locks, then the dialog closes — unless the server refuses. Change the name then reload the page : the browser asks in its turn.' ,

        openForm   : 'Open the form' ,
        openInfo   : 'Open a read-only panel' ,
        refuse     : 'The server refuses' ,
        nameBadge  : 'name = {0}' ,
        closeBadge : 'onClose × {0}' ,

        formTitle  : 'Rename the label' ,
        nameLabel  : 'Name' ,
        initial    : 'Alpha' ,
        refused    : 'Refused by the server : this name is already taken. The dialog stays open, choose another one.' ,
        required   : 'The name is required.' ,
        dirty      : 'Unsaved changes' ,

        infoTitle  : 'Read-only panel' ,
        infoClose  : 'Close' ,
        infoStatus : 'No decision to make here.' ,
        infoBody   : 'A footer given onAgree alone has a single button.' ,
    } ,
} ;

export default form ;
