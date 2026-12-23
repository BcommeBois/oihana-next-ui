/**
 * Labels of the search palette demo.
 */
const palette =
{
    fr :
    {
        title   : 'Une fenêtre pour tout trouver' ,
        intro   : 'Trois sources dans la même fenêtre : des actions et des pages que la page connaît déjà, et des villes données par un service qui met un moment à répondre. Essayez « photo », « partager » ou « zurich ». Une page est un lien ; une action et une ville disent ici ce qui a été choisi.' ,
        open    : 'Ouvrir la recherche' ,
        chosen  : 'Choisi :' ,
        nothing : 'Rien de choisi pour l’instant.' ,
        groups  :
        {
            actions : 'Actions' ,
            cities  : 'Villes' ,
            pages   : 'Pages' ,
        } ,
        actions :
        {
            create : { label : 'Créer un dossier'   , keywords : 'nouveau ajouter' } ,
            export : { label : 'Exporter la liste'  , keywords : 'télécharger CSV' } ,
            share  : { label : 'Partager une photo' , keywords : 'envoyer lien' } ,
        } ,
        pages :
        {
            photo   : { label : 'Photo'  , parents : [ 'Composants' , 'Médias' ] , keywords : 'webcam caméra' } ,
            players : { label : 'Vidéos' , parents : [ 'Composants' , 'Médias' ] , keywords : 'film lecteur' } ,
            texts   : { label : 'Textes' , parents : [ 'Composants' , 'Médias' ] , keywords : 'Markdown CSV JSON' } ,
        } ,
    } ,
    en :
    {
        title   : 'One dialog to find everything' ,
        intro   : 'Three sources in the same dialog : actions and pages the page already knows, and cities given by a service that takes a while to answer. Try “photo”, “share” or “zurich”. A page is a link ; an action and a city say here what was chosen.' ,
        open    : 'Open the search' ,
        chosen  : 'Chosen:' ,
        nothing : 'Nothing chosen yet.' ,
        groups  :
        {
            actions : 'Actions' ,
            cities  : 'Cities' ,
            pages   : 'Pages' ,
        } ,
        actions :
        {
            create : { label : 'Create a folder' , keywords : 'new add' } ,
            export : { label : 'Export the list' , keywords : 'download CSV' } ,
            share  : { label : 'Share a photo'   , keywords : 'send link' } ,
        } ,
        pages :
        {
            photo   : { label : 'Photo'  , parents : [ 'Components' , 'Media' ] , keywords : 'webcam camera' } ,
            players : { label : 'Videos' , parents : [ 'Components' , 'Media' ] , keywords : 'film player' } ,
            texts   : { label : 'Texts'  , parents : [ 'Components' , 'Media' ] , keywords : 'Markdown CSV JSON' } ,
        } ,
    } ,
} ;

export default palette ;
