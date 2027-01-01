const textSize =
{
    fr :
    {
        sample  : 'Un beau matin' ,
        seasons : [ 'Printemps' , 'Été' , 'Automne' ] ,

        choose :
        {
            title : 'Choisir (`useDisplay`)' ,
            text  : 'Toute l’application suit, et le choix reste sur l’appareil. `scale` sert à ce qui est en pixels, comme la hauteur d’un graphique.' ,
            label : 'Taille des textes' ,
            reset : 'Revenir au réglage de départ' ,
        } ,

        titles :
        {
            title : 'Les titres grandissent moins que les textes' ,
            text  : 'Plus un titre est grand, moins il grandit. Leur ordre reste le même à chaque taille.' ,
        } ,

        variant :
        {
            title : 'Adapter une page (`text-large:`)' ,
            text  : '`text-large:` s’applique dès 150 %, `text-larger:` à 200 %. Ici, trois colonnes deviennent une seule.' ,
        } ,

        container :
        {
            title : 'Une requête de conteneur suit toute seule (`@xs:`)' ,
            text  : 'Dès 150 %, les trois colonnes ne tiennent plus dans le bloc : elles passent l’une sous l’autre.' ,
        } ,

        breakpoint :
        {
            title : 'Un point de rupture ne suit pas (`md:`)' ,
            text  : 'Il ne regarde que la largeur de l’écran : les colonnes restent, et se serrent.' ,
        } ,
    } ,

    en :
    {
        sample  : 'One fine morning' ,
        seasons : [ 'Spring' , 'Summer' , 'Autumn' ] ,

        choose :
        {
            title : 'Choose (`useDisplay`)' ,
            text  : 'The whole application follows, and the choice stays on the device. `scale` is for what is in pixels, like the height of a chart.' ,
            label : 'Size of the texts' ,
            reset : 'Back to the first setting' ,
        } ,

        titles :
        {
            title : 'Titles grow less than texts' ,
            text  : 'The bigger a title is, the less it grows. Their order is the same at every size.' ,
        } ,

        variant :
        {
            title : 'Adapt a page (`text-large:`)' ,
            text  : '`text-large:` applies from 150%, `text-larger:` at 200%. Here, three columns become one.' ,
        } ,

        container :
        {
            title : 'A container query follows by itself (`@xs:`)' ,
            text  : 'From 150%, the three columns no longer fit in the block : they go one under the other.' ,
        } ,

        breakpoint :
        {
            title : 'A breakpoint does not follow (`md:`)' ,
            text  : 'It only looks at the width of the screen : the columns stay, and get tight.' ,
        } ,
    } ,
} ;

export default textSize ;
