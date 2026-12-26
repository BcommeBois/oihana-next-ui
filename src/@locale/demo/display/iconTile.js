const iconTile =
{
    fr :
    {
        shapes :
        {
            title : 'Les formes (`shape`)' ,
            text  : 'Seulement celles où le dessin tient en entier : une étoile ou un triangle le couperait.' ,
        } ,

        sizes :
        {
            title  : 'Les tailles (`size`)' ,
            text   : 'De 16 à 48 pixels. `plain` retire la forme : le dessin prend la couleur du texte, et la place occupée reste la même.' ,
            shaped : 'Sur sa forme' ,
            plain  : 'Seul (`plain`)' ,
        } ,

        ink :
        {
            title     : 'Un dessin noir ou blanc (`iconInkOn`)' ,
            text      : 'À gauche, la règle des dessins ; à droite, `readableOn`, faite pour le texte. Un dessin demande moins de contraste : il reste blanc sur les teintes moyennes.' ,
            same      : 'Identique' ,
            different : 'Différent' ,
        } ,

        list :
        {
            title  : 'À côté d’un nom' ,
            text   : 'Sans icône, un point prend sa place, en pointillés s’il n’y a pas de couleur non plus. Les noms restent alignés.' ,
            shaped : 'Sur une forme' ,
            plain  : 'Seul (`plain`)' ,
            rows   : { home : 'Maison' , reading : 'Lecture' , garden : 'Jardin' , sport : 'Sport' , other : 'Autre' } ,
        } ,

        drawing :
        {
            title : 'Le dessin seul (`IconDrawing`)' ,
            text  : 'Il se peint dans la couleur du texte, à la taille donnée par `className`. Le fichier sert de pochoir : un SVG n’exécute aucun code.' ,
        } ,

        limits :
        {
            title   : 'Ce qu’un fichier peut donner' ,
            text    : 'Seule la transparence compte. Un fichier d’un autre site doit autoriser sa lecture (CORS), sinon rien ne s’affiche.' ,
            missing : 'Fichier illisible' ,
            opaque  : 'Fond opaque' ,
            wide    : 'Plus large que haut' ,
        } ,

        trial :
        {
            title : 'Essayer' ,
            text  : 'Le fichier reste dans votre navigateur, rien n’est envoyé.' ,
            file  : 'Une icône (SVG, PNG ou WebP)' ,
            color : 'La couleur' ,
            plain : 'Sans forme (`plain`)' ,
        } ,

        props :
        {
            src   : 'L’adresse du dessin. Sans elle, un point de la couleur prend sa place.' ,
            color : 'La couleur de la forme. Sans elle, les gris du thème.' ,
            shape : 'La forme du fond. Par défaut, `circle`.' ,
            size  : 'La taille. Par défaut, `md` : 24 pixels.' ,
            plain : 'Le dessin seul, sans sa forme.' ,
            ink   : 'La couleur du dessin, à la place du noir ou du blanc calculé.' ,
        } ,
    } ,

    en :
    {
        shapes :
        {
            title : 'The shapes (`shape`)' ,
            text  : 'Only those that hold the whole drawing: a star or a triangle would cut it.' ,
        } ,

        sizes :
        {
            title  : 'The sizes (`size`)' ,
            text   : 'From 16 to 48 pixels. `plain` drops the shape: the drawing takes the colour of the text, and the space it holds stays the same.' ,
            shaped : 'On its shape' ,
            plain  : 'Alone (`plain`)' ,
        } ,

        ink :
        {
            title     : 'A black or white drawing (`iconInkOn`)' ,
            text      : 'On the left, the rule for drawings; on the right, `readableOn`, made for text. A drawing needs less contrast: it stays white on mid tones.' ,
            same      : 'Same' ,
            different : 'Different' ,
        } ,

        list :
        {
            title  : 'Beside a name' ,
            text   : 'Without an icon, a dot takes its place, dashed when there is no colour either. The names stay aligned.' ,
            shaped : 'On a shape' ,
            plain  : 'Alone (`plain`)' ,
            rows   : { home : 'Home' , reading : 'Reading' , garden : 'Garden' , sport : 'Sport' , other : 'Other' } ,
        } ,

        drawing :
        {
            title : 'The drawing alone (`IconDrawing`)' ,
            text  : 'It is painted in the colour of the text, at the size given by `className`. The file is used as a stencil: an SVG runs no code.' ,
        } ,

        limits :
        {
            title   : 'What a file can give' ,
            text    : 'Only the transparency counts. A file of another site has to allow its reading (CORS), or nothing is shown.' ,
            missing : 'Unreadable file' ,
            opaque  : 'Opaque background' ,
            wide    : 'Wider than high' ,
        } ,

        trial :
        {
            title : 'Try it' ,
            text  : 'The file stays in your browser, nothing is sent.' ,
            file  : 'An icon (SVG, PNG or WebP)' ,
            color : 'The colour' ,
            plain : 'Without a shape (`plain`)' ,
        } ,

        props :
        {
            src   : 'The address of the drawing. Without it, a dot of the colour takes its place.' ,
            color : 'The colour of the shape. Without it, the greys of the theme.' ,
            shape : 'The shape behind the drawing. By default, `circle`.' ,
            size  : 'The size. By default, `md`: 24 pixels.' ,
            plain : 'The drawing alone, without its shape.' ,
            ink   : 'The colour of the drawing, instead of the computed black or white.' ,
        } ,
    } ,
} ;

export default iconTile ;
