'use client' ;

/**
 * Markdown component with syntax highlighting and copy functionality.
 *
 * A link with a domain opens in a new tab, a link without one (`/home`, `#top`) in the same tab.
 *
 * Each heading has the `id` GitHub gives it, after `user-content-` : `[text](#a-heading)` leads there.
 * A link to a place of the text stops `--markdown-scroll-margin` (6rem) below the top.
 *
 * The HTML of the text is cleaned : headings, lists, links, images, tables stay ; scripts, frames,
 * forms, `class` and `style` go. For a text of your own that needs them, give your own
 * `rehypePlugins`, `[ rehypeRaw ]` for example : never for a text somebody else wrote.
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
    img ,
    table ,
    hr ,
}
from './markdown/renderers' ;

import dropFields    from './markdown/dropFields' ;
import fragmentLinks from './markdown/fragmentLinks' ;

import breaks        from 'remark-breaks' ;
import gfm           from 'remark-gfm' ;
import externalLinks from 'rehype-external-links' ;
import raw           from 'rehype-raw' ;
import sanitize , { defaultSchema } from 'rehype-sanitize' ;

const defaultRemarkPlugins = [ gfm , breaks ] ;

// An element left out of here leaves its text : the rules of a `<style>`, the options of a `<select>`.
const SCHEMA = { ...defaultSchema , strip : [ ...defaultSchema.strip , 'button' , 'select' , 'style' , 'textarea' ] } ;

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
 * @param {Object} [props.copyButtonProps] - Additional props for the copy button.
 * @param {boolean} [props.showLineNumbers=false] - Show line numbers in code blocks.
 * @param {boolean} [props.showToast=false] - Show toast notification on code copy.
 * @param {number} [props.toastDelay=4000] - Toast notification duration in milliseconds.
 * @param {boolean} [props.mockup=false] - Use DaisyUI mockup-code style for code blocks.
 *
 * @param {string} [props.blockquoteClassName] - Additional CSS classes for blockquotes.
 * @param {boolean} [props.blockquoteHtml=true] - Parse HTML inside blockquotes.
 * @param {boolean} [props.blockquoteShowIcon] - Show icon in blockquotes.
 * @param {string} [props.blockquoteSpacing='my-4'] - Vertical spacing for blockquotes.
 *
 * @param {string} [props.headingPrefix] - Put before the `id` of the headings. For several texts in a page that have the same headings, and links to them.
 * @param {string} [props.linkClassName] - Additional CSS classes for links.
 * @param {string} [props.linkColor] - Link color (primary, info, accent, etc.). Without it, a link has the colour of the text, and is underlined.
 * @param {boolean} [props.linkHover] - Underline the links under the mouse only. By default, when they have a `linkColor`.
 *
 * @param {string} [props.path='components.markdown'] - i18n path the texts of the footnotes are read from ; in English otherwise.
 * @param {Array} [props.rehypePlugins] - Rehype plugins, in place of the default ones. With `rehype-raw` and without `rehype-sanitize`, the HTML of the text runs in the page.
 * @param {Array} [props.remarkPlugins] - Remark plugins for Markdown processing.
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
    copyButtonProps ,
    headingPrefix ,
    linkClassName ,
    linkColor ,
    linkHover = !!linkColor ,
    mockup ,
    path = 'components.markdown' ,
    rehypePlugins ,
    remarkPlugins = defaultRemarkPlugins ,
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
    } ;

    return (
        <div className={ cn( styles.markdown , 'max-w-none' , className ) }>
            <ReactMarkdown
                components    = { components    }
                rehypePlugins = { rehypePlugins === undefined ? getRehypePlugins( headingPrefix , `-${ notes }` ) : rehypePlugins }
                remarkPlugins = { remarkPlugins }
                remarkRehypeOptions = { footnotes }
                { ...rest }
            >
                { children }
            </ReactMarkdown>
        </div>
    ) ;
} ;

Markdown.displayName = 'Markdown' ;

export default Markdown ;