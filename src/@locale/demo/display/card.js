const card =
{
    fr :
    {
        blurb : 'Une carte a une image, un titre, un texte et des boutons.' ,
        buy   : 'Acheter' ,
        new   : 'Nouveau' ,

        basic :
        {
            title      : 'Une carte simple (`image`, `title`, `actions`)' ,
            text       : 'Une partie que vous ne donnez pas n’est pas dessinée. `image` accepte un élément : ici, un `Picture` avec un badge dans un coin.' ,
            name       : 'Titre de la carte' ,
            photo      : 'Une photo' ,
            fashion    : 'Mode' ,
            products   : 'Produits' ,
            plain      : 'Sans image, avec des badges dans le titre et en bas.' ,
            titleBadge : 'Titre' ,
        } ,

        sizes :
        {
            title    : 'Les tailles et les styles (`size`, `style`)' ,
            text     : 'La taille change l’espace intérieur et le titre. `md` est la taille par défaut.' ,
            size     : 'Taille {0}' ,
            border   : 'Une bordure pleine.' ,
            dash     : 'Une bordure en tirets.' ,
            free     : 'Couleur libre' ,
            freeText : 'Le fond et le texte viennent des classes.' ,
        } ,

        figure :
        {
            title    : 'L’image (`imagePosition`, `imageFull`, `side`)' ,
            top      : 'En haut, par défaut' ,
            bottom   : 'En bas' ,
            full     : 'En fond' ,
            over     : 'Le texte passe par-dessus l’image.' ,
            side     : 'Sur le côté à partir de (`side`)' ,
            sideText : 'En dessous de cette largeur, l’image reste en haut. Réduisez la fenêtre pour voir le changement.' ,
            album    : 'Nouvel album' ,
            listen   : 'Écouter' ,
        } ,

        heading :
        {
            title : 'La balise du titre (`titleAs`)' ,
            text  : 'Le titre est un `h2` par défaut. `titleAs` le change pour suivre les titres de votre page.' ,
            same  : 'L’apparence ne change pas.' ,
            span  : 'Pour une carte décorative : ce n’est plus un titre.' ,
        } ,

        header :
        {
            title    : 'Une icône, une fin de titre, un pied fixe (`icon`, `titleEnd`, `pinActions`)' ,
            text     : '`pinActions` garde les boutons en bas : dans une rangée de cartes, ils sont tous à la même hauteur.' ,
            price    : 'Tarifs' ,
            stock    : 'Inventaire par site, avec un titre assez long pour passer à la ligne' ,
            shipping : 'Livraison' ,
            manage   : 'Gérer' ,
            edit     : 'Modifier' ,
        } ,

        select :
        {
            title      : 'Une carte à choisir (`input`)' ,
            text       : 'Donnez une case ou un bouton radio à `input`, avec `as="label"` : toute la carte se clique, et son contour s’allume.' ,
            note       : 'Le contour prend la couleur du texte de la carte. La carte « Urgent » utilise `text-accent`, et `bodyClassName` remet la couleur du contenu.' ,
            urgent     : 'Urgent' ,
            urgentText : 'Livraison le jour même' ,
            available  : 'Disponible' ,
            out        : 'Épuisée' ,
            few        : 'Stock limité' ,
            yes        : 'Urgent : oui' ,
            no         : 'Urgent : non' ,
            chosen     : 'Taille : {0}' ,
        } ,
    } ,

    en :
    {
        blurb : 'A card has a picture, a title, a text and buttons.' ,
        buy   : 'Buy' ,
        new   : 'New' ,

        basic :
        {
            title      : 'A plain card (`image`, `title`, `actions`)' ,
            text       : 'A part you do not give is not drawn. `image` takes an element: here, a `Picture` with a badge in a corner.' ,
            name       : 'Title of the card' ,
            photo      : 'A photo' ,
            fashion    : 'Fashion' ,
            products   : 'Products' ,
            plain      : 'Without a picture, with badges in the title and at the bottom.' ,
            titleBadge : 'Title' ,
        } ,

        sizes :
        {
            title    : 'The sizes and the styles (`size`, `style`)' ,
            text     : 'The size changes the inner space and the title. `md` is the default size.' ,
            size     : 'Size {0}' ,
            border   : 'A solid border.' ,
            dash     : 'A dashed border.' ,
            free     : 'Free colour' ,
            freeText : 'The background and the text come from the classes.' ,
        } ,

        figure :
        {
            title    : 'The picture (`imagePosition`, `imageFull`, `side`)' ,
            top      : 'At the top, by default' ,
            bottom   : 'At the bottom' ,
            full     : 'In the background' ,
            over     : 'The text goes over the picture.' ,
            side     : 'On the side from (`side`)' ,
            sideText : 'Below this width, the picture stays at the top. Narrow the window to see the change.' ,
            album    : 'New album' ,
            listen   : 'Listen' ,
        } ,

        heading :
        {
            title : 'The tag of the title (`titleAs`)' ,
            text  : 'The title is an `h2` by default. `titleAs` changes it to follow the headings of your page.' ,
            same  : 'The look does not change.' ,
            span  : 'For a decorative card: it is no longer a heading.' ,
        } ,

        header :
        {
            title    : 'An icon, an end of title, a fixed foot (`icon`, `titleEnd`, `pinActions`)' ,
            text     : '`pinActions` keeps the buttons at the bottom: in a row of cards, they are all at the same height.' ,
            price    : 'Prices' ,
            stock    : 'Inventory by site, with a title long enough to go to the next line' ,
            shipping : 'Shipping' ,
            manage   : 'Manage' ,
            edit     : 'Edit' ,
        } ,

        select :
        {
            title      : 'A card to choose (`input`)' ,
            text       : 'Give a checkbox or a radio button to `input`, with `as="label"`: the whole card can be clicked, and its outline lights up.' ,
            note       : 'The outline takes the colour of the text of the card. The “Urgent” card uses `text-accent`, and `bodyClassName` puts the colour of the content back.' ,
            urgent     : 'Urgent' ,
            urgentText : 'Same-day delivery' ,
            available  : 'Available' ,
            out        : 'Out of stock' ,
            few        : 'Few left' ,
            yes        : 'Urgent: yes' ,
            no         : 'Urgent: no' ,
            chosen     : 'Size: {0}' ,
        } ,
    } ,
} ;

export default card ;
