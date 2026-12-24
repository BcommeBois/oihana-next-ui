const picker =
{
    fr :
    {
        selected : 'Couleur choisie :' ,

        field :
        {
            label  : 'Couleur de la marque' ,
            helper : 'Écrivez une valeur hexadécimale, ou ouvrez le nuancier avec le bouton.' ,
        } ,

        clearable :
        {
            label  : 'Couleur effaçable' ,
            helper : '`clearable` : le bouton × vide le champ. Éteint par défaut.' ,
        } ,

        footer :
        {
            label  : 'Couleur à valider' ,
            helper : '`footer` : la couleur n’est retenue qu’avec « Appliquer ». Annuler, cliquer à côté ou Échap ne changent rien.' ,
        } ,
        alpha : { label : 'Couleur avec transparence' , helper : '`alpha` : huit caractères, #RRGGBBAA.' } ,
        sizes : { title : 'Les tailles' , small : 'Petite' , medium : 'Moyenne' , large : 'Grande' } ,
        disabled : 'Désactivé' ,

        orientation :
        {
            title : 'Le sens du nuancier' ,
            text  : 'Le nuancier s’ouvre en largeur, et se replie en hauteur sur un téléphone. `orientation="vertical"` le garde en hauteur.' ,
            label : 'Nuancier en hauteur' ,
        } ,

        panel :
        {
            title : 'Le nuancier seul (`ColorPicker`)' ,
            text  : 'Le même nuancier, posé dans la page sans champ ni fenêtre.' ,
        } ,

        horizontal :
        {
            title     : 'Le nuancier en largeur' ,
            text      : 'Le carré est à gauche, les réglages à droite. Quand la place manque, il se replie : `collapse="viewport"` regarde la largeur de l’écran, `collapse="container"` la sienne.' ,
            viewport  : 'Replié selon l’écran' ,
            container : 'Replié selon son cadre, dont le coin se tire' ,
        } ,

        indicator :
        {
            title : 'La pastille (`ColorIndicator`)' ,
            text  : 'Une pastille de couleur en six tailles, pour les listes et les légendes. La dernière n’a pas de couleur : il reste sa bordure.' ,
        } ,

        round :
        {
            title   : 'La pastille ronde, et l’absence de couleur' ,
            text    : 'La marque posée à côté d’un nom. Une couleur absente n’est jamais un rond gris, qui voudrait dire « sa couleur est le gris ». Chaque paire montre le même réglage avec une couleur, puis sans.' ,
            circle  : 'Une bordure, qui reste quand la couleur manque.' ,
            plain   : 'Rien dans les deux cas : le nom suffit.' ,
            ring    : 'Pas de bordure avec une couleur, un anneau sans.' ,
            dashed  : 'Personne n’a encore choisi de couleur.' ,
            with    : 'un terme avec une couleur' ,
            without : 'un terme sans couleur' ,
        } ,

        wash :
        {
            title : 'La même couleur, en fond léger (`withAlpha`)' ,
            text  : 'Pour un fond derrière des initiales ou une icône. Toutes les écritures de couleur marchent : hexadécimale, `rgb(…)` ou un nom.' ,
        } ,
    } ,

    en :
    {
        selected : 'Chosen colour:' ,
        field : { label : 'Brand colour' , helper : 'Type a hexadecimal value, or open the picker with the button.' } ,

        clearable :
        {
            label  : 'Clearable colour' ,
            helper : '`clearable`: the × button empties the field. Off by default.' ,
        } ,

        footer :
        {
            label  : 'Colour to confirm' ,
            helper : '`footer`: the colour is only kept with “Apply”. Cancel, a click outside or Escape change nothing.' ,
        } ,
        alpha : { label : 'Colour with transparency' , helper : '`alpha`: eight characters, #RRGGBBAA.' } ,
        sizes : { title : 'The sizes' , small : 'Small' , medium : 'Medium' , large : 'Large' } ,
        disabled : 'Disabled' ,

        orientation :
        {
            title : 'The direction of the picker' ,
            text  : 'The picker opens wide, and folds to a tall one on a phone. `orientation="vertical"` keeps it tall.' ,
            label : 'Tall picker' ,
        } ,

        panel :
        {
            title : 'The picker alone (`ColorPicker`)' ,
            text  : 'The same picker, laid in the page without a field or a dialog.' ,
        } ,

        horizontal :
        {
            title     : 'The wide picker' ,
            text      : 'The square is on the left, the settings on the right. When room is short, it folds: `collapse="viewport"` looks at the width of the screen, `collapse="container"` at its own.' ,
            viewport  : 'Folded by the screen' ,
            container : 'Folded by its frame, whose corner can be dragged' ,
        } ,

        indicator :
        {
            title : 'The swatch (`ColorIndicator`)' ,
            text  : 'A colour swatch in six sizes, for lists and legends. The last one has no colour: only its border remains.' ,
        } ,

        round :
        {
            title   : 'The round swatch, and a missing colour' ,
            text    : 'The mark that sits beside a name. A missing colour is never a grey disc, which would mean “its colour is grey”. Each pair shows the same setting with a colour, then without.' ,
            circle  : 'A border, which stays when the colour is missing.' ,
            plain   : 'Nothing either way: the name is enough.' ,
            ring    : 'No border with a colour, a ring without.' ,
            dashed  : 'Nobody has chosen a colour yet.' ,
            with    : 'a term with a colour' ,
            without : 'a term without a colour' ,
        } ,

        wash :
        {
            title : 'The same colour, as a light background (`withAlpha`)' ,
            text  : 'For a background behind initials or an icon. Every way of writing a colour works: hexadecimal, `rgb(…)` or a name.' ,
        } ,
    } ,
} ;

export default picker ;
