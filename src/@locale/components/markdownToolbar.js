/**
 * Default copy of the bar of a Markdown field (`MarkdownToolbar`, `TextAreaMarkdown`).
 *
 * `label` names the bar, `placeholder` is what a button writes when nothing is selected.
 * `sending` holds the place of an image that is being sent, `failed` says that some were not :
 * `{0}` is the name of the file, or their names.
 */
const markdownToolbar =
{
    fr :
    {
        bold        : 'Gras' ,
        bullets     : 'Liste' ,
        code        : 'Code' ,
        failed      : 'Image non ajoutée : {0}' ,
        heading     : 'Titre' ,
        image       : 'Image' ,
        italic      : 'Italique' ,
        label       : 'Mise en forme' ,
        link        : 'Lien' ,
        numbers     : 'Liste numérotée' ,
        placeholder : 'texte' ,
        quote       : 'Citation' ,
        sending     : 'Envoi de {0}…' ,
        tasks       : 'Tâches' ,
    } ,
    en :
    {
        bold        : 'Bold' ,
        bullets     : 'List' ,
        code        : 'Code' ,
        failed      : 'Image not added: {0}' ,
        heading     : 'Heading' ,
        image       : 'Image' ,
        italic      : 'Italic' ,
        label       : 'Formatting' ,
        link        : 'Link' ,
        numbers     : 'Numbered list' ,
        placeholder : 'text' ,
        quote       : 'Quote' ,
        sending     : 'Sending {0}…' ,
        tasks       : 'Tasks' ,
    } ,
} ;

export default markdownToolbar ;
