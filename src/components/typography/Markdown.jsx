'use client' ;

/**
 * Markdown component with syntax highlighting and copy functionality.
 *
 * A link with a domain opens in a new tab, a link without one (`/home`, `#top`) in the same tab.
 *
 * Each heading has the `id` GitHub gives it, after `user-content-` : `[text](#a-heading)` leads there.
 * A link to a place of the text stops `--markdown-scroll-margin` (6rem) below the top.
 *
 * The alerts of GitHub are drawn as such : a quote that starts with `[!NOTE]`, `[!TIP]`,
 * `[!IMPORTANT]`, `[!WARNING]` or `[!CAUTION]`. Words after it are its title :
 * `> [!NOTE] Good to know`.
 *
 * **Drawings of your own.** `components` draws some elements in your way, by the name of their
 * tag ; the others stay as they are. A drawing gets `children`, the attributes the cleaning kept
 * (`href`, `src`, `alt`, `title`, `id`, `className` of a block of code), and `node`, which is not
 * for a tag. Four things to know :
 *
 * - declare the object out of your component : made again at each render, it makes the drawings
 *   again too, and they lose their state ;
 * - give its `id` to a heading, or the links to it lead nowhere ;
 * - an image is in a paragraph : its drawing cannot be a block (`div`, `figure`) ;
 * - `blockquote` draws the alerts too, whose type and title are in `data-alert` and `data-alert-title`,
 *   and `code` the blocks, which have a `data-block`.
 *
 * The HTML of the text is cleaned : headings, lists, links, images, tables stay ; scripts, frames,
 * forms, `class` and `style` go. For a text of your own that needs them, give your own
 * `rehypePlugins`, `[ rehypeRaw ]` for example : never for a text somebody else wrote. The alerts are
 * then left out : to have them, add `helpers/markdown/remarkAlerts` to your `remarkPlugins`, before
 * `remark-breaks`, and let your cleaning keep `data-alert` and `data-alert-title`.
 *
 * @module components/typography/markdown/Markdown
 */

import { useId } from 'react' ;

import styles from './styles/Markdown.module.css' ;

import cn from '../../themes/helpers/cn'

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import ReactMarkdown from 'react-markdown'

import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

import {
    link ,
    blockquote ,
    code ,
    figcaption ,
    figure ,
    h1 ,
    h2 ,
    h3 ,
    h4 ,
    h5 ,
    h6 ,
    kbd ,
    linkedHeadings ,
    mark ,
    p ,
    ul ,
    ol ,
    li ,
    img ,
    table ,
    hr ,
}
from './markdown/renderers' ;

import MarkdownContext from './markdown/context' ;
import ImageZoom       from './markdown/ImageZoom' ;

import dropFields    from './markdown/dropFields' ;
import fragmentLinks from './markdown/fragmentLinks' ;
import markBlocks    from './markdown/markBlocks' ;
import readImages    from './markdown/readImages' ;

import alerts , { ALERT_TYPES } from '../../helpers/markdown/remarkAlerts' ;

import breaks        from 'remark-breaks' ;
import gfm           from 'remark-gfm' ;
import externalLinks from 'rehype-external-links' ;
import raw           from 'rehype-raw' ;
import sanitize , { defaultSchema } from 'rehype-sanitize' ;

const defaultRemarkPlugins = [ gfm , alerts , breaks ] ;

// A cleaning that is not ours would take the title of an alert away.
const remarkPluginsWithoutAlerts = [ gfm , breaks ] ;

// An element left out of here leaves its text : the rules of a `<style>`, the options of a `<select>`.
const SCHEMA =
{
    ...defaultSchema ,
    attributes : { ...defaultSchema.attributes , blockquote : [ ...defaultSchema.attributes.blockquote , [ 'dataAlert' , ...ALERT_TYPES ] , 'dataAlertTitle' ] } ,
    strip      : [ ...defaultSchema.strip , 'button' , 'select' , 'style' , 'textarea' ] ,
    tagNames   : [ ...defaultSchema.tagNames , 'mark' ] ,
} ;

const isGiven = ( [ , drawing ] ) => drawing !== undefined ;

// `sanitize` after `raw`, which makes the elements, and before the plugins we trust.
const getRehypePlugins = ( headingPrefix , notes ) => [ raw , dropFields , [ sanitize , SCHEMA ] , [ fragmentLinks , { headingPrefix , notes } ] , [ externalLinks , { rel : [ 'noopener' , 'noreferrer' ] , target : '_blank' } ] ] ;

/**
 * Markdown component with syntax highlighting, copy functionality, and customizable rendering.
 *
 * @param {Object} props - Component properties.
 * @param {string} props.children - Markdown content to render.
 * @param {string} [props.className] - Additional CSS classes for the wrapper.
 *
 * @param {Object} [props.codeTheme=oneDark] - Syntax highlighting theme from react-syntax-highlighter.
 * @param {string} [props.codeClassName] - Additional CSS classes for code blocks.
 * @param {string} [props.codeBgColor] - Classes of the background of the code blocks. With `mockup`, give the colour of the text too : `bg-primary text-primary-content`. Without it, the colours of the code are those of `codeTheme`.
 * @param {boolean} [props.showCopyButton=true] - Show copy button on code blocks.
 * @param {Object} [props.copyButtonProps] - Attributes of the copy button : a `className` for one.
 * @param {boolean} [props.showLineNumbers=false] - Show line numbers in code blocks.
 * @param {boolean} [props.showToast=false] - Show toast notification on code copy. The page needs a `ToastProvider`.
 * @param {number} [props.toastDelay=4000] - Toast notification duration in milliseconds.
 * @param {boolean} [props.mockup=false] - Use DaisyUI mockup-code style for code blocks.
 *
 * @param {string} [props.blockquoteClassName] - Additional CSS classes for blockquotes.
 * @param {boolean} [props.blockquoteHtml=true] - Parse HTML inside blockquotes.
 * @param {boolean} [props.blockquoteShowIcon] - Show icon in blockquotes.
 * @param {string} [props.blockquoteSpacing='my-4'] - Vertical spacing for blockquotes.
 *
 * @param {Object<string, React.ElementType>} [props.components] - Your own drawings, by the name of the tag : `{ a : MyLink }`. Those you do not give stay.
 *
 * @param {boolean} [props.headingLinks=false] - Beside each heading, a button that copies its address. Shown under the mouse, with the keyboard, and always on a touch screen.
 * @param {string} [props.headingPrefix] - Put before the `id` of the headings. For several texts in a page that have the same headings, and links to them.
 * @param {boolean} [props.imageCaptions=false] - The title of an image, `![Alt](photo.jpg "Title")`, is written under it. For an image alone in its paragraph, or written alone in HTML.
 * @param {boolean} [props.imageZoom=false] - An image opens in a viewer when it is pressed, and the others follow. Not one that is in a link.
 *
 * @param {string} [props.linkClassName] - Additional CSS classes for links.
 * @param {string} [props.linkColor] - Link color (primary, info, accent, etc.). Without it, a link has the colour of the text, and is underlined.
 * @param {boolean} [props.linkHover] - Underline the links under the mouse only. By default, when they have a `linkColor`.
 *
 * @param {string} [props.path='components.markdown'] - i18n path the texts are read from (footnotes, alerts, images, headings) ; in English otherwise.
 * @param {Array} [props.rehypePlugins] - Rehype plugins, in place of the default ones. With `rehype-raw` and without `rehype-sanitize`, the HTML of the text runs in the page.
 * @param {Array} [props.remarkPlugins] - Remark plugins, in place of the default ones (`remark-gfm`, the alerts, `remark-breaks`).
 * @param {Object} [props.remarkRehypeOptions] - Options of `remark-rehype`.
 *
 * @returns {React.JSX.Element} Rendered Markdown content.
 *
 * @example
 * // Simple usage
 * <Markdown>
 *     # Hello World
 *     This is **bold** and *italic*.
 * </Markdown>
 *
 * @example
 * // Code with syntax highlighting
 * <Markdown showCopyButton showLineNumbers>
 *     ```javascript
 *     const greeting = 'Hello' ;
 *     console.log( greeting ) ;
 *     ```
 * </Markdown>
 *
 * @example
 * // Mockup style code blocks
 * <Markdown mockup showCopyButton codeBgColor="bg-neutral text-neutral-content">
 *     ```bash
 *     npm install
 *     npm run dev
 *     ```
 * </Markdown>
 *
 * @example
 * // Custom blockquote styling
 * <Markdown
 *     blockquoteShowIcon
 *     blockquoteClassName="border-l-primary"
 *     blockquoteSpacing="my-6"
 * >
 *     > This is a **highlighted** quote.
 * </Markdown>
 *
 * @example
 * // Custom link colors
 * <Markdown linkColor="secondary" linkHover={ false }>
 *     [Visit our website](https://example.com)
 * </Markdown>
 *
 * @example
 * // With toast notifications on copy
 * <Markdown showToast toastDelay={ 3000 }>
 *     ```python
 *     def hello():
 *         print("Hello World")
 *     ```
 * </Markdown>
 *
 * @example
 * // Complete configuration
 * <Markdown
 *     className="prose-lg"
 *     codeTheme={ oneDark }
 *     showCopyButton
 *     showLineNumbers
 *     showToast
 *     toastDelay={ 5000 }
 *     blockquoteShowIcon
 *     blockquoteClassName="border-l-accent"
 *     blockquoteSpacing="my-2 sm:my-4"
 *     linkColor="primary"
 *     linkClassName="font-semibold"
 * >
 *     # Documentation
 *
 *     ## Code Example
 *     ```javascript
 *     const app = new App() ;
 *     ```
 *
 *     > **Note**: This is important!
 *
 *     [Read more](https://docs.example.com)
 * </Markdown>
 *
 * @example
 * // Drawings of your own, declared out of the component
 * const COMPONENTS = { a : GuideLink , h4 : GuideStep } ;
 *
 * <Markdown components={ COMPONENTS }>{ text }</Markdown>
 *
 * @example
 * // From imported markdown file
 * import readme from './README.md' ;
 *
 * <Markdown>{ readme }</Markdown>
 */
const Markdown =
({
    blockquoteClassName ,
    blockquoteHtml = true ,
    blockquoteShowIcon ,
    blockquoteSpacing = 'my-4' ,
    children ,
    className ,
    codeBgColor ,
    codeClassName ,
    codeTheme = oneDark ,
    components : given ,
    copyButtonProps ,
    headingLinks = false ,
    headingPrefix ,
    imageCaptions = false ,
    imageZoom = false ,
    linkClassName ,
    linkColor ,
    linkHover = !!linkColor ,
    mockup ,
    path = 'components.markdown' ,
    rehypePlugins ,
    remarkPlugins = rehypePlugins ? remarkPluginsWithoutAlerts : defaultRemarkPlugins ,
    remarkRehypeOptions ,
    showCopyButton = true ,
    showLineNumbers = false ,
    showToast = false ,
    toastDelay = 4000 ,
    ...rest
}) =>
{
    // Two texts of a page may both have a note 1.
    const notes = `${ useId() }-` ;

    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const footnotes =
    {
        clobberPrefix     : notes ,
        footnoteBackLabel : ( note , again ) => ( labels.backToReference ?? 'Back to reference {0}' ).replace( '{0}' , again > 1 ? `${ note + 1 }-${ again }` : note + 1 ) ,
        footnoteLabel     : labels.footnotes ?? 'Footnotes' ,
        ...remarkRehypeOptions ,
    } ;

    const components =
    {
        a          : link( linkClassName , linkColor , linkHover ) ,
        blockquote : blockquote( blockquoteClassName , blockquoteHtml , blockquoteShowIcon , blockquoteSpacing ) ,
        code       : code
        (
            codeBgColor ,
            codeClassName ,
            codeTheme ,
            showCopyButton ,
            showLineNumbers ,
            showToast ,
            toastDelay ,
            copyButtonProps,
            mockup
        ) ,
        h1 ,
        h2 ,
        h3 ,
        h4 ,
        h5 ,
        h6 ,
        p ,
        ul ,
        ol ,
        li ,
        hr ,
        table ,
        img ,
        figure ,
        figcaption ,
        kbd ,
        mark ,
        ...( headingLinks ? linkedHeadings : null ) ,
        ...Object.fromEntries( Object.entries( given ?? {} ).filter( isGiven ) ) ,
    } ;

    const plugins = rehypePlugins ?? ( rehypePlugins === undefined ? getRehypePlugins( headingPrefix , `-${ notes }` ) : [] ) ;

    const text = (
        <ReactMarkdown
            components          = { components }
            rehypePlugins       = { [ ...plugins , markBlocks , [ readImages , { captions : imageCaptions , urlTransform : rest.urlTransform , zoom : imageZoom } ] ] }
            remarkPlugins       = { remarkPlugins }
            remarkRehypeOptions = { footnotes }
            { ...rest }
        >
            { children }
        </ReactMarkdown>
    ) ;

    return (
        <div className={ cn( styles.markdown , 'max-w-none' , className ) }>
            { imageZoom
                ? <ImageZoom path={ path }>{ text }</ImageZoom>
                : <MarkdownContext value={ { path } }>{ text }</MarkdownContext>
            }
        </div>
    ) ;
} ;

Markdown.displayName = 'Markdown' ;

export default Markdown ;
