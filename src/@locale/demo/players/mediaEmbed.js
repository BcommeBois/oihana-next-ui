/**
 * Labels of the lab's demo of the videos and sounds of another site.
 *
 * The credit is the one the licence of the film asks for, and is the same in
 * every language : it stays in the demo.
 */
const mediaEmbed =
{
    fr :
    {
        title : 'MediaEmbed' ,

        sections :
        {
            consents : 'L’accord du lecteur' ,
            own      : 'Une adresse à vous' ,
            samples  : 'Un exemple par service' ,
            turns    : 'Un seul lecteur à la fois' ,
        } ,

        samples :
        {
            description : 'Tant que « Lire » n’est pas pressé, rien n’est demandé au service, pas même une image : celle que l’on voit est toujours la vôtre, donnée avec poster. Son lecteur prend ensuite la même place : la page ne bouge pas.' ,
            choice      : 'Le service' ,
            names       :
            {
                dailymotion : 'Dailymotion' ,
                soundcloud  : 'SoundCloud' ,
                unknown     : 'Adresse inconnue' ,
                vimeo       : 'Vimeo' ,
                youtube     : 'YouTube' ,
            } ,
            notes :
            {
                dailymotion : 'Dailymotion demande le numéro d’un lecteur créé dans un compte Studio ; sans lui, un lien prend la place du lecteur. Démarrer tout seul est un réglage de ce lecteur.' ,
                soundcloud  : 'Un son a la hauteur que donne son service : 166 pixels pour un titre, 450 pour une liste.' ,
                unknown     : 'Une adresse qu’aucun service ne connaît est un simple lien.' ,
                vimeo       : 'Les vidéos non répertoriées sont lues aussi. Vimeo est toujours prié de ne pas suivre le lecteur.' ,
                youtube     : 'L’image est la vôtre : celle de YouTube lui dirait déjà qui ouvre la page. Son lecteur est celui de youtube-nocookie.com.' ,
            } ,
            titles :
            {
                dailymotion : 'Midnight Sun, Islande' ,
                soundcloud  : 'Flickermood, par Forss' ,
                unknown     : 'Le site du film' ,
                vimeo       : 'Une vidéo de Vimeo' ,
                youtube     : 'Big Buck Bunny' ,
            } ,
        } ,

        consents :
        {
            description : 'Sans réponse connue, la phrase est montrée et chaque clic vaut accord pour ce lecteur seulement. Un site qui a un bandeau de cookies donne la réponse avec consent.' ,
            choice      : 'La réponse' ,
            names       :
            {
                asked   : 'Pas encore donnée' ,
                given   : 'Oui' ,
                refused : 'Non' ,
            } ,
        } ,

        turns :
        {
            description : 'Lancer la vidéo de droite met celle de gauche en pause. Dans l’autre sens, la vidéo de droite s’arrête et son image revient ; l’endroit où elle en était est perdu.' ,
            trailer     : 'Big Buck Bunny, la bande-annonce' ,
        } ,

        own :
        {
            description : 'Collez l’adresse d’une vidéo ou d’un son : la page telle qu’on la partage, un Short, une liste, un lien youtu.be… Sans poster, une icône prend la place de l’image.' ,
            label       : 'Adresse' ,
        } ,
    } ,

    en :
    {
        title : 'MediaEmbed' ,

        sections :
        {
            consents : 'What the reader agrees to' ,
            own      : 'An address of yours' ,
            samples  : 'One of each service' ,
            turns    : 'One player at a time' ,
        } ,

        samples :
        {
            description : 'Until « Play » is pressed, nothing is asked of the service, not even an image : the one you see is always yours, given with poster. Its player then takes the same place : the page does not move.' ,
            choice      : 'The service' ,
            names       :
            {
                dailymotion : 'Dailymotion' ,
                soundcloud  : 'SoundCloud' ,
                unknown     : 'Unknown address' ,
                vimeo       : 'Vimeo' ,
                youtube     : 'YouTube' ,
            } ,
            notes :
            {
                dailymotion : 'Dailymotion asks for the number of a player made in a Studio account ; without it, a link takes the place of the player. Starting by itself is a setting of that player.' ,
                soundcloud  : 'A sound has the height its service gives : 166 pixels for a track, 450 for a list.' ,
                unknown     : 'An address no service knows is a plain link.' ,
                vimeo       : 'Unlisted videos are read too. Vimeo is always asked not to follow the reader.' ,
                youtube     : 'The image is yours : the one of YouTube would already tell it who opens the page. Its player is the one of youtube-nocookie.com.' ,
            } ,
            titles :
            {
                dailymotion : 'Midnight Sun, Iceland' ,
                soundcloud  : 'Flickermood, by Forss' ,
                unknown     : 'The site of the film' ,
                vimeo       : 'A video of Vimeo' ,
                youtube     : 'Big Buck Bunny' ,
            } ,
        } ,

        consents :
        {
            description : 'Without a known answer, the sentence is shown and each click agrees for this player only. A site with a cookie banner gives the answer with consent.' ,
            choice      : 'The answer' ,
            names       :
            {
                asked   : 'Not given yet' ,
                given   : 'Yes' ,
                refused : 'No' ,
            } ,
        } ,

        turns :
        {
            description : 'Starting the video on the right pauses the one on the left. The other way round, the one on the right stops and its image comes back ; its position is lost.' ,
            trailer     : 'Big Buck Bunny, the trailer' ,
        } ,

        own :
        {
            description : 'Paste the address of a video or of a sound : the page as people share it, a Short, a list, a youtu.be link… Without a poster, an icon takes the place of the image.' ,
            label       : 'Address' ,
        } ,
    } ,
} ;

export default mediaEmbed ;
