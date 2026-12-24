/**
 * Default copy of the code blocks (`CodeBlock`, `CodeBlockWithToast`,
 * `MockupCodeBlock`, and those of `Markdown`).
 *
 * `copy` and `copied` are what the button shows, `copyCode` its name for a screen
 * reader ; `success` and `failure` are the messages of `showToast`.
 */
const codeBlock =
{
    fr :
    {
        copied   : '✓ Copié' ,
        copy     : '📋 Copier' ,
        copyCode : 'Copier le code' ,
        failure  : 'La copie a échoué' ,
        success  : 'Code copié' ,
    } ,
    en :
    {
        copied   : '✓ Copied' ,
        copy     : '📋 Copy' ,
        copyCode : 'Copy code' ,
        failure  : 'Copy failed' ,
        success  : 'Code copied!' ,
    } ,
} ;

export default codeBlock ;
