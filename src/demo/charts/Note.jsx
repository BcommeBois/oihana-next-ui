import RichText from '@/demo/RichText' ;

/**
 * A remark under the example of a `Section`.
 *
 * @module demo/charts/Note
 *
 * @param {Object} props
 * @param {string} props.children - The text, with `code` and **strong** in it.
 * @param {Array}  [props.values] - What replaces `{0}`, `{1}`…
 */
const Note = ( { children , values } ) => <p className="text-sm text-base-content/60"><RichText values={ values }>{ children }</RichText></p> ;

export default Note ;
