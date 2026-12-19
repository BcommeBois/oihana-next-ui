const fieldTable =
{
    fr :
    {
        title       : 'Une fiche : libellé et valeur' ,
        description : 'Une ligne par champ. Le livre est un exemple : un champ vide n’a pas de ligne, une valeur longue passe à la ligne, l’auteur n’est un lien que pour qui a le droit de l’ouvrir.' ,
        can         : 'Avec le droit d’ouvrir la fiche de l’auteur' ,
        tooltip     : 'Ouvrir la fiche de l’auteur' ,
        narrow      : 'Libellés courts, colonne étroite' ,
        empty       : 'Sans aucune ligne, le tableau ne dessine rien : la carte peut se cacher.' ,
        fields :
        {
            author    : 'Auteur' ,
            available : 'Disponible' ,
            ebook     : 'Version numérique' ,
            isbn      : 'ISBN' ,
            link      : 'Notice' ,
            published : 'Paru le' ,
            title     : 'Titre' ,
            width     : 'Format' ,
            weight    : 'Poids' ,
            pages     : 'Pages' ,
        } ,
        book :
        {
            published : '10 décembre 1843' ,
            title     : 'Notes sur la machine analytique' ,
        } ,
    } ,

    en :
    {
        title       : 'A record : label and value' ,
        description : 'One line per field. The book is an example : an empty field has no line, a long value wraps, the author is a link only for a reader allowed to open it.' ,
        can         : 'Allowed to open the author’s page' ,
        tooltip     : 'Open the author’s page' ,
        narrow      : 'Short labels, a narrow column' ,
        empty       : 'Without any line, the table draws nothing : the card can hide itself.' ,
        fields :
        {
            author    : 'Author' ,
            available : 'Available' ,
            ebook     : 'Digital edition' ,
            isbn      : 'ISBN' ,
            link      : 'Record' ,
            published : 'Published' ,
            title     : 'Title' ,
            width     : 'Format' ,
            weight    : 'Weight' ,
            pages     : 'Pages' ,
        } ,
        book :
        {
            published : 'December 10, 1843' ,
            title     : 'Notes on the Analytical Engine' ,
        } ,
    } ,
} ;

export default fieldTable ;
