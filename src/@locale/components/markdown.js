/**
 * Default copy of `Markdown`.
 *
 * `alerts` holds the titles of the alerts (`> [!NOTE]`). `footnotes` is the title above the
 * notes, `backToReference` the name, for a screen reader, of the arrow back to the text : `{0}`
 * is the number of the note.
 *
 * `enlarge` names an image that opens in a viewer (`{0}`, its text), `enlargeImage` one without a
 * text, and `image` is the title of the viewer then. `copyLink`, `linkCopied` and `linkFailed` are
 * the ones of the button of a heading.
 */
const markdown =
{
    fr :
    {
        alerts          : { caution : 'Danger' , important : 'Important' , note : 'Note' , tip : 'Conseil' , warning : 'Attention' } ,
        backToReference : 'Retour au renvoi {0}' ,
        copyLink        : 'Copier le lien vers ce titre' ,
        enlarge         : 'Agrandir : {0}' ,
        enlargeImage    : 'Agrandir l’image' ,
        footnotes       : 'Notes' ,
        image           : 'Image' ,
        linkCopied      : 'Lien copié' ,
        linkFailed      : 'La copie a échoué' ,
    } ,
    en :
    {
        alerts          : { caution : 'Caution' , important : 'Important' , note : 'Note' , tip : 'Tip' , warning : 'Warning' } ,
        backToReference : 'Back to reference {0}' ,
        copyLink        : 'Copy the link to this heading' ,
        enlarge         : 'Enlarge: {0}' ,
        enlargeImage    : 'Enlarge the image' ,
        footnotes       : 'Footnotes' ,
        image           : 'Image' ,
        linkCopied      : 'Link copied' ,
        linkFailed      : 'The copy failed' ,
    } ,
} ;

export default markdown ;
