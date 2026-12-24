const basic =
{
    fr :
    {
        avatars : { title : 'Une liste simple (`List`, `ListRow`)' , head : 'Les plus écoutées cette semaine' } ,

        select :
        {
            title : 'Choisir des lignes (`selectable`)' ,
            head  : 'Choisissez des titres pour votre liste' ,
            count : '{0} choisi(s)' ,
            all   : 'Tout choisir' ,
            none  : 'Tout enlever' ,
        } ,

        pages :
        {
            title : 'Page par page (`Pagination`)' ,
            head  : 'Lignes {0} à {1} sur {2}' ,
            item  : 'Ligne {0}' ,
            text  : 'Le texte de la ligne {0}' ,
        } ,
        numbers : { title : 'Avec un rang (`leading`, `growColumn`)' , head : 'Le classement du mois' } ,

        wrap :
        {
            title : 'Un texte sous la ligne (`wrap`)' ,
            head  : 'Avec une description' ,

            texts :
            {
                harbour : 'Un piano, une contrebasse et beaucoup d’air entre les notes. À écouter le soir.' ,
                comet   : 'Trois minutes très vives, portées par une guitare qui ne s’arrête jamais.' ,
                coffee  : 'Une mélodie douce, faite pour les matins où rien ne presse.' ,
            } ,
        } ,

        click :
        {
            title   : 'Des lignes à cliquer (`clickable`)' ,
            head    : 'Cliquez sur une ligne' ,
            clicked : 'Vous avez cliqué sur « {0} ».' ,
        } ,

        users :
        {
            title    : 'Plusieurs actions par ligne (`actions`, `content`)' ,
            head     : 'L’équipe' ,
            roles : { admin : 'Administration' , editor : 'Rédaction' , viewer : 'Lecture' } ,
            active   : 'Présent' ,
            inactive : 'Absent' ,
            edit     : 'Modifier {0}' ,
            share    : 'Partager {0}' ,
            remove   : 'Supprimer {0}' ,
        } ,

        products :
        {
            title : 'Un contenu libre (`leading`, `grow`, `content`)' ,
            head  : 'À la une' ,
            new   : 'Nouveau' ,
            stock : 'En stock' ,
            sale  : 'Promotion' ,
            add   : 'Ajouter au panier' ,
            desk : { title : 'Bureau réglable en hauteur' , text : 'Un moteur silencieux, deux hauteurs en mémoire' } ,
            chair : { title : 'Fauteuil de bureau' , text : 'Un dossier réglable' } ,
        } ,
        songs : { harbour : 'Le port endormi' , comet : 'Comète' , coffee : 'Café du matin' } ,
        play : 'Écouter « {0} »' ,
        like : 'Aimer « {0} »' ,

        props :
        {
            avatar     : 'Une image au début de la ligne. Une case la remplace avec `selectable`.' ,
            selectable : 'Une case à cocher à la place de l’image.' ,
            selected   : 'La ligne est cochée.' ,
            onSelect   : 'Appelée quand la case change, avec le nouvel état.' ,
            titles     : 'Le texte principal et celui du dessous.' ,
            leading    : 'Un contenu avant l’image.' ,
            grow       : 'Un contenu libre dans la colonne qui s’étire.' ,
            growColumn : 'La colonne qui s’étire. Par défaut, la deuxième.' ,
            content    : 'Un contenu entre le texte et les actions.' ,
            wrap       : 'Un contenu sous la ligne.' ,
            actions    : 'Les boutons en fin de ligne.' ,
            clickable  : 'La ligne réagit au survol.' ,
            onClick    : 'Appelée au clic sur la ligne.' ,
        } ,
    } ,

    en :
    {
        avatars : { title : 'A plain list (`List`, `ListRow`)' , head : 'Most played this week' } ,

        select :
        {
            title : 'Choosing rows (`selectable`)' ,
            head  : 'Choose tracks for your list' ,
            count : '{0} chosen' ,
            all   : 'Choose all' ,
            none  : 'Remove all' ,
        } ,

        pages :
        {
            title : 'Page by page (`Pagination`)' ,
            head  : 'Rows {0} to {1} of {2}' ,
            item  : 'Row {0}' ,
            text  : 'The text of row {0}' ,
        } ,
        numbers : { title : 'With a rank (`leading`, `growColumn`)' , head : 'The chart of the month' } ,

        wrap :
        {
            title : 'A text under the row (`wrap`)' ,
            head  : 'With a description' ,

            texts :
            {
                harbour : 'A piano, a double bass and a lot of air between the notes. For the evening.' ,
                comet   : 'Three very lively minutes, carried by a guitar that never stops.' ,
                coffee  : 'A soft melody, made for the mornings when nothing is urgent.' ,
            } ,
        } ,
        click : { title : 'Rows to click (`clickable`)' , head : 'Click a row' , clicked : 'You clicked “{0}”.' } ,

        users :
        {
            title    : 'Several actions by row (`actions`, `content`)' ,
            head     : 'The team' ,
            roles : { admin : 'Admin' , editor : 'Editor' , viewer : 'Viewer' } ,
            active   : 'Present' ,
            inactive : 'Away' ,
            edit     : 'Edit {0}' ,
            share    : 'Share {0}' ,
            remove   : 'Delete {0}' ,
        } ,

        products :
        {
            title : 'A free content (`leading`, `grow`, `content`)' ,
            head  : 'Featured' ,
            new   : 'New' ,
            stock : 'In stock' ,
            sale  : 'Sale' ,
            add   : 'Add to basket' ,
            desk : { title : 'Height-adjustable desk' , text : 'A quiet motor, two heights in memory' } ,
            chair : { title : 'Office chair' , text : 'An adjustable back' } ,
        } ,
        songs : { harbour : 'The sleeping harbour' , comet : 'Comet' , coffee : 'Morning coffee' } ,
        play : 'Play “{0}”' ,
        like : 'Like “{0}”' ,

        props :
        {
            avatar     : 'A picture at the start of the row. A checkbox replaces it with `selectable`.' ,
            selectable : 'A checkbox in place of the picture.' ,
            selected   : 'The row is ticked.' ,
            onSelect   : 'Called when the checkbox changes, with the new state.' ,
            titles     : 'The main text and the one under it.' ,
            leading    : 'A content before the picture.' ,
            grow       : 'A free content in the column that stretches.' ,
            growColumn : 'The column that stretches. By default, the second one.' ,
            content    : 'A content between the text and the actions.' ,
            wrap       : 'A content under the row.' ,
            actions    : 'The buttons at the end of the row.' ,
            clickable  : 'The row reacts on hover.' ,
            onClick    : 'Called on a click on the row.' ,
        } ,
    } ,
} ;

export default basic ;
