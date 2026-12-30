/**
 * PdfMarkdown — Markdown inside a generated PDF : the terms of an invoice,
 * the body of a report, a description typed in a Markdown field, drawn in
 * the page of a template of yours.
 *
 * A primitive of `@react-pdf/renderer`, not of the DOM : it lives in a
 * `<Document>` and nowhere else. The text is parsed as the screen parses it
 * (`parseMarkdown` : GitHub Flavored Markdown) and rendered by
 * `renderMarkdown` into the engine's `Text`, `View`, `Link` and `Image`.
 * Headings, bold, italic, strikethrough, code, lists and task lists, quotes,
 * links, JPEG and PNG images, rules, tables ; raw HTML and footnotes are
 * left out.
 *
 * ⚠️ This file imports `@react-pdf/renderer` at its top : import it from a
 * document template only, which already does, never from a page.
 *
 * @module components/documents/pdf/PdfMarkdown
 *
 * @param {Object} props
 * @param {Object<string, string>} [props.alertLabels] - The titles of the alerts (`> [!NOTE]`), by type : `{ note : 'Good to know' }`. In English by default.
 * @param {boolean} [props.breaks=false] - A newline is a line break, as `remark-breaks` does on screen.
 * @param {string} [props.headingPrefix] - Put before the `id` of the headings. For several texts in a document that have the same headings, and links to them.
 * @param {( url : string ) => ?string} [props.resolveImage] - The address to read for an image, or `null` for its alternative text. ⚠️ On a server, needed for any image but a `data:` one : name the addresses you trust.
 * @param {string} props.source - The Markdown.
 * @param {Object} [props.style] - Style of the block the content is drawn in.
 * @param {Partial<import('./markdownTheme').MarkdownTheme>} [props.theme] - Over the default theme.
 *
 * @example
 * ```jsx
 * <Page size="A4" style={ { padding : mm( 20 ) } }>
 *     <PdfMarkdown source={ terms } theme={ { fontSize : 9 } } />
 * </Page>
 * ```
 */

import { Image , Link , Text , View } from '@react-pdf/renderer' ;

import parseMarkdown from '../../../helpers/markdown/parseMarkdown' ;

import renderMarkdown from './renderMarkdown' ;

const PRIMITIVES = { Image , Link , Text , View } ;

const PdfMarkdown = ( { alertLabels , breaks = false , headingPrefix , resolveImage , source , style , theme } ) => (
    <View style={ style }>
        { renderMarkdown( parseMarkdown( source , { breaks } ) , { alertLabels , headingPrefix , primitives : PRIMITIVES , resolveImage , theme } ) }
    </View>
) ;

PdfMarkdown.displayName = 'PdfMarkdown' ;

export default PdfMarkdown ;
