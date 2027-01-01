# Documents

A PDF in the page : every page in a scrolling column, a toolbar, zoom, print, download and full
screen — on a phone as on a desktop, which an `<iframe>` cannot do. A PDF **made from
data** : an invoice, a sheet of labels, written as a React component, previewed as it is
typed, downloaded, sent to an API, or rendered by the server. And a PDF **received and
touched** : merged, cut, turned, numbered, signed, watermarked, its form filled. Three
engines, pdf.js through `react-pdf` to read, `@react-pdf/renderer` to write, `pdf-lib`
through `@cantoo/pdf-lib` to edit, all **optional** : an application that never opens a
document installs nothing, one that only reads installs one.

| | |
|---|---|
| `PdfViewer` | the viewer : a document, its pages, its toolbar |
| `TextViewer` | a text file : Markdown, CSV, JSON, log… — [no engine to install](#a-text-file) |
| `PdfToolbar` | the controls, drawn by the viewer or by you inside it |
| `PdfPanel` | the viewer in a side panel — full screen on a phone |
| `PdfThumbnails`, `PdfSearch` | the column of miniatures and the search field, drawn by the viewer when opened |
| `PdfPasswordModal` | the dialog a protected document opens |
| `DocumentFrame` | the four states a viewer needs : loading, failed, empty, engine missing |
| `PdfPreview`, `PdfDownloadButton` | a document of `@react-pdf/renderer` shown in the viewer as it changes, or generated on click and saved |
| `PdfQRCode`, `PdfBarcode` | the codes inside a generated document, drawn by the library's own encoders |
| `PdfMarkdown`, `MarkdownDocument` | Markdown drawn in a page of yours, or a whole document from a Markdown text |
| `PdfSignature` | the strokes of a `SignaturePad`, as vectors in a document |
| `components/documents/engine` | the one module that names `react-pdf` ; `preloadPdf()`, `loadPdf()` |
| `components/documents/engine/renderer` | the one module that names `@react-pdf/renderer` ; `renderToBlob()`, `preloadRenderer()` |
| `components/documents/engine/editor` | the one module that names `@cantoo/pdf-lib` ; `loadEditor()`, `preloadEditor()` |
| `helpers/pdf/edit` | `mergePdfs`, `extractPages`, `rotatePages`, `addPageNumbers`, `stampImage`, `stampSignature`, `watermark`, `listFormFields`, `fillForm` — and `parsePageRange`, `placement`, `loadPdfBytes`, `toPdfFile` ; tested on the engine |
| `hooks/usePdfDocument` | the generation behind `PdfPreview` : a blob and its url, again after each change |
| `helpers/pdf` | `toPdfSource`, `nextZoom`, `mostVisiblePage`, `findInText`, `renderPagesToImages`, `printImages`, `units`, `registerFonts`, `uploadPdf` — pure, tested |
| `helpers/markdown` | `parseMarkdown` (GFM, the screen's grammar), `tableColumns` — pure, tested |

## Setting up

```bash
bun add react-pdf
```

Then serve the engine's files yourself. pdf.js parses in a web worker and reaches, at run
time, for its WebAssembly decoders, its standard fonts and its character maps. By default it
looks for them on a CDN — no document offline, a third party on every first open, a strict
Content-Security-Policy that blocks it. `oihana-copy-pdfjs-assets` copies them under
`public/pdfjs/<version>/`, and the viewer asks for that very folder :

```json
{
    "scripts": {
        "predev":   "oihana-copy-pdfjs-assets",
        "prebuild": "oihana-copy-pdfjs-assets"
    }
}
```

```gitignore
/public/pdfjs/
```

The folder is named after the version `react-pdf` pins — not after a `pdfjs-dist` your
application may have installed for itself : pdf.js refuses an API and a worker of two
versions, and the script resolves the engine **from `react-pdf`** so that can never happen.
Absent, the script says so and exits `0`. The offline service worker keeps `/pdfjs/`
cache-first, beside `/zxing/`.

## The viewer

```jsx
import PdfViewer from 'oihana-next-ui/components/documents/PdfViewer' ;

<PdfViewer className="h-[70vh]" source="/documents/invoice.pdf" />
```

The viewer **fills the box it is given** : set the height on it, through `className`, or put
it in a panel that has one. `source` is a url, a `URL`, a `File` or a `Blob` (dropped, picked,
generated), an `ArrayBuffer` or a `Uint8Array`, or — for a document behind an API —
`{ url , headers , credentials }` :

```jsx
<PdfViewer
    className = "h-full"
    fileName  = "facture-2026-0042.pdf"
    source    = { { url : `${ API }/documents/42` , headers : { Authorization : `Bearer ${ token }` } } }
/>
```

pdf.js sends the headers itself and keeps its range requests : a long document starts showing
before it is fully downloaded, where a `fetch` by hand would wait for the last byte.

### What the reader gets

- **Every page, only the near ones drawn.** The pages are white placeholders of their true
  size from the first paint — the scrollbar and the page numbers are right at once — and a
  page becomes a canvas when it comes within a screen of the viewport (`margin`), a placeholder
  again when it leaves, which frees it. Two hundred pages on a phone cost what three do.
- **Fit and zoom.** At zoom `1` a page is fitted to the frame's width (`fit="width"`, the
  default), to its height (`"page"`), or drawn at its real size (`"none"`). The toolbar steps
  through ½ … 3× ; `defaultZoom` / `zoom` / `onZoomChange` as usual.
- **The current page** follows the scroll — the page showing the most of itself, not the
  first one touching the frame — and `onPageChange( page )` says it. `initialPage` opens
  elsewhere than page 1 ; links inside the document scroll to their page.
- **Print** prints from inside the page, on a phone as on a desktop : every page is drawn at
  `printDpi` (150 by default) into one reused canvas, kept as a JPEG, and handed to the
  browser's print dialog ; past `printLimit` pages (200) the viewer refuses with a notice and
  `onPrintRefused`. **Open in a tab** hands the document to the browser's own reader.
  **Download** saves it under `fileName`, then the file's own name, then the title the
  document carries, always ending in `.pdf`.
- **Search** (the toolbar's magnifier, or Ctrl+F with the viewer focused) finds words without
  caring for case or accents, a partial word accepted, counts them, highlights them in the text
  layer, and walks them with Enter / Shift+Enter. It needs the text layer.
- **Thumbnails** open in a column beside the pages on a desktop (closed by default) ;
  **rotate** turns the whole document by quarter turns. With the viewer focused : Page Up /
  Page Down, Home / End, `+` / `−`, `r`.
- **Full screen** covers the application's window with the viewer — never the browser's own
  full screen, which is the application's to take or not. The same on every device, an iPhone
  included ; `Escape` leaves. When the application is already in the browser's full screen, `Escape`
  closes the viewer and leaves that full screen alone (Keyboard Lock API : Chrome, Edge) ;
  elsewhere one `Escape` closes both. An application that keeps the key for every dialog turns
  on `fullscreenLockEscape` once, at its root — see
  [setting up an application](../../display/application/README.md) — and the viewer leaves the
  lock to it.
- **A protected document** asks its password in a dialog, and asks again when the one given
  is wrong ; giving up shows the failed state.
- `onLoad( { pages , title , pdf } )`, `onError( error )`, `onRenderedChange( count )` — the
  last one is what the demo's « pages drawn » counter reads.

### The toolbar

`toolbar="top"` (default), `"bottom"` or `"both"` draws `PdfToolbar` ; `false` draws none.
`toolbarProps` chooses what it shows — `showZoom`, `showFit`, `showThumbnails`, `showSearch`,
`showRotate`, `showOpenInTab`, `showPrint`, `showDownload`, `showFullscreen` — and `tooltips`
(on by default, opening below a top bar and above a bottom one). `showInvert`, off by default, adds
the inverted colours, [below](#inverted-colours). Inside the
viewer, a toolbar of your own reads the viewer through `usePdfViewer()` — page and pages,
zoom, fit, full screen, and the gestures `goTo`, `zoomIn`, `zoomOut`, `setFit`, `download`,
`print`, `toggleInverted`, `toggleFullscreen` :

```jsx
import PdfToolbar from 'oihana-next-ui/components/documents/PdfToolbar' ;

<PdfViewer className="h-96" source={ file } toolbar={ false }>
    <PdfToolbar showFullscreen={ false } showPrint={ false } />
</PdfViewer>
```

The same gestures sit on the viewer's `ref` (`goTo`, `zoomIn`, `download`… and `pdf`, the
open pdf.js document) for a button that lives outside it.

The words — the toolbar's names, the states, the password dialog — come from the
`components.document` bundle (fr / en) ; `path` points at another.

### Inverted colours

```jsx
<PdfViewer className="h-96" source="/notice.pdf" toolbarProps={ { showInvert : true } } />
```

A button shows the pages and the thumbnails light on dark, and a press again brings them back. The hues stay : a red is a light
red. A PDF is an image : **its photos become negatives**, which is why nothing inverts by itself, not even in the dark theme.

What is printed, downloaded or opened in a tab is the document as it is.

### In a panel

`PdfPanel` is the shape of a document opened from a list : a `SidePanel` anchored to the end
of the screen on a desktop, the whole screen on a phone (`fullScreenBreakpoint="sm"`), with the
viewer inside. It opens and closes as every modal does, with `useModal`, takes every prop of
`PdfViewer`, titles itself after the document, and pins the application's actions under the
viewer through `footerNode` :

```jsx
import PdfPanel from 'oihana-next-ui/components/documents/PdfPanel' ;
import useModal from 'oihana-next-ui/components/modals/hooks/useModal' ;

const { modalRef , open , close } = useModal() ;
const viewer = useRef( null ) ;

<Button onClick={ open }>Open the invoice</Button>

<PdfPanel
    fileName   = "facture-2026-0042.pdf"
    footerNode = { <Button onClick={ () => viewer.current?.download() }>Download</Button> }
    ref        = { modalRef }
    source     = { { url , headers : { Authorization : `Bearer ${ token }` } } }
    viewerRef  = { viewer }
/>
```

### Without the engine

Where `react-pdf` is not installed, the viewer says so and offers « Open in a tab » when the
source is a url — the browser's reader needs no engine. `preloadPdf()` from the engine module
warms the engine up on a page that lists documents, so the first one opens without waiting,
and says `false` where there is no engine.

## A text file

```jsx
import TextViewer from 'oihana-next-ui/components/documents/TextViewer'

<TextViewer className="h-96" source="/notes.md" />
<TextViewer className="h-96" fileName={ file.name } source={ file } type={ file.type } />
<TextViewer className="h-96" fileName="prices.csv" source={ { url , headers : { Authorization } } } />
```

Nothing to install. A Markdown is laid out, a CSV is a table whose first line stays in sight, a JSON is laid out and
coloured, any other text is shown as it is. The code that draws a Markdown or a JSON is loaded with the first one opened.

- **The type decides, else the name.** `text/plain`, which a server says of any text, lets the extension of `fileName` or
  of the address tell a Markdown or a CSV. `format` (`csv`, `json`, `markdown`, `text`) when you know better.
- **Nothing in the file acts on the page.** The HTML of a Markdown is left out, its images are links : a picture on another
  server would tell it who reads the file. The links open in another tab, and those that lead nowhere from here are words.
  An HTML file shows its code. `typography/Markdown` keeps the simple HTML of a text, and its images.
- **A long file** : `maxBytes` (1 MB) is what is downloaded, `maxRows` (1000) what a table draws. Past them, a sentence says so.
  A file cut short is shown plain.
- **A CSV saved by Excel** has its accents, whatever the encoding, and its separator is found among `;`, `,`, tab and `|`.
- **What is not well formed is plain from the start**, without an error : a JSON that does not parse, a quote never closed.
- A JSON keeps its values as they are written : a long identifier is not rounded.
- **The size and the contrast of this text alone** : `showTextSize` (75 % to 200 %) and `showContrast`, both off. `displayKey`
  keeps the choice on the device, for every text that has this key ; without it, the next file starts at 100 % again.
  See [a block alone](../../display/application/README.md#a-block-alone).
- **The keys**, with the focus on the text : ↑ ↓, Page Up / Page Down, Home, End, and with `showTextSize`, + − and 0.
  `ref` gives `{ display , scroller }`, for a viewer around it.

The parts, pure and tested : `helpers/files/textFormat`, `readText`, `decodeText`, `parseCsv`, `indentJson`.

## Creating a document

```bash
bun add @react-pdf/renderer
```

Nothing to serve : the writer carries its own fonts and reaches for no file. It weighs
**1.4 MB minified** — three times the reader —, so the library loads it **only when a
document is generated**, never when a page opens ; a page that shows an invoice's preview
pays for it once, a page that offers a download pays for it on the click.

### A template

A document is a React component made of the engine's primitives — `Document`, `Page`,
`View` (flexbox, through yoga), `Text` (which flows and paginates), `Image`, `Link`, the
`Svg` family — styled with an object close to CSS but **not CSS** : no `<table>`, no grid,
no selectors. An invoice is rows of `View`s ; the ones here —
[`InvoiceDocument`](../../../src/demo/documents/pdf/InvoiceDocument.jsx),
[`LabelSheetDocument`](../../../src/demo/documents/pdf/LabelSheetDocument.jsx),
[`NoteDocument`](../../../src/demo/documents/pdf/NoteDocument.jsx) — are **recipes to copy**,
not components of the library : every business has its own invoice.

Three things a template of yours keeps from them :

- **It is pure.** Words come in as props, amounts and dates are formatted with `Intl` from a
  `locale` prop — `formatNumber( value , locale , { style : 'currency' , currency } )` is the
  library's and runs anywhere — so a route handler with no React context renders it as the
  page does.
- **It imports `@react-pdf/renderer` at its top**, which is why a page imports *it* lazily :
  `import( './InvoiceDocument' )` in an effect, the component kept in state, the element built
  only once it is there. The engine and the template arrive together, after the page.
- **Its footer is `fixed`**, so every page carries the codes and « page n / N » through
  `<Text render={ ( { pageNumber , totalPages } ) => … } />` ; its totals are `wrap={ false }`,
  so they never split across a page.

Hyphenation is **off** : the engine hyphenates English, with Knuth's patterns, whatever the
language, and a French invoice came out with words broken where no reader expects a hyphen.
`loadRenderer( { hyphenate : true } )` keeps the engine's own — on the first call, which
decides. A route handler sets `Font.registerHyphenationCallback( word => [ word ] )` itself.

### Preview, download, upload

```jsx
import PdfPreview        from 'oihana-next-ui/components/documents/PdfPreview' ;
import PdfDownloadButton from 'oihana-next-ui/components/documents/PdfDownloadButton' ;

const element = useMemo( () => <Invoice invoice={ invoice } labels={ labels } locale={ locale } /> , [ invoice , labels , locale ] ) ;

<PdfPreview className="h-[70vh]" document={ element } fileName="facture-2026-0042.pdf" onGenerated={ ( { blob } ) => { last.current = blob ; } } />
<PdfDownloadButton color="primary" document={ element } fileName="facture-2026-0042.pdf" />
```

`PdfPreview` generates the document 300 ms after its last change (`delay`) and hands the blob
to **`PdfViewer`** — never to the engine's own `PDFViewer`, an `<iframe>`, one page on an
iPhone. While the first one is generated the frame says so ; while a later one is, the previous
stays on screen with a thin bar above it. Every prop of the viewer passes : `toolbarProps`,
`fit`, `fileName` for its download button. **`document` is compared by identity** : an element
written inline is a new one on every render, and would generate forever — `useMemo` it on its
data, or let the React Compiler do it. `usePdfDocument( element , { delay } )` is the hook
underneath, for a preview of your own shape : `{ blob , url , loading , error , regenerate }`.

`PdfDownloadButton` generates **on the click** and saves under `fileName`, a spinner meanwhile.
`renderToBlob( element )` from the engine module is the same, outside React.

To store it, `uploadPdf( url , blob , { fileName , fields , headers } )` sends a multipart form
— the file in `file`, the other fields beside it — and throws on a server that says no, with
`status` and `response` on the error. The blob is the one `onGenerated` gave, or
`renderToBlob`'s.

### Codes in a document

```jsx
import PdfQRCode  from 'oihana-next-ui/components/documents/pdf/PdfQRCode' ;
import PdfBarcode from 'oihana-next-ui/components/documents/pdf/PdfBarcode' ;
import { mm }     from 'oihana-next-ui/helpers/pdf/units' ;

<PdfQRCode size={ mm( 18 ) } value={ paymentUrl } />
<PdfBarcode value={ invoice.number } width={ mm( 50 ) } />
<PdfBarcode format="ean_13" value="9501101530003" />
```

They are primitives of the engine, drawn with the library's own encoders — `encodeQRCode`,
`layoutBarcode`, the same grid and the same path as `QRCode` and `Barcode` on screen — into an
`<Svg>`. **Import them from a template only** : like a template, they import
`@react-pdf/renderer` at their top. A barcode's module is 0.33 mm by default, the narrowest a
laser printer draws cleanly ; `width` sets it from the room the code has instead.

### Fonts

The engine's standard faces — Helvetica, Times, Courier — carry the Latin accents and the
euro sign, and need no file : a document set in them is ready. A face of your own is
registered once with `registerFonts( Font , { family , fonts : [ { src , fontWeight } ] } )` —
TTF, OTF or WOFF, **not WOFF2** —, which remembers what it registered : a component or a route
that calls it on every pass registers nothing twice. `Font` is the engine's, from
`loadRenderer()` in the browser or imported in a route.

### Millimetres

A PDF is in points, 72 to the inch ; a label is in millimetres. `helpers/pdf/units` gives
`mm()`, `cm()`, `inch()`, `toMm()`, the usual `PAGE_SIZES` and `pageSize( 'A4' )` for a
`<Page size>` — or `pageSize( { width : 99.1 , height : 38.1 } )` for one label. The sheet of
labels in the demo places each label absolutely from the grid of its stationery reference
(page, label, margins, gaps), so a long name never shifts the next one : what a `print:`
stylesheet used to approximate, now a file the printer takes as it is.

### From Markdown

```jsx
import MarkdownDocument from 'oihana-next-ui/components/documents/pdf/MarkdownDocument' ;
import PdfMarkdown      from 'oihana-next-ui/components/documents/pdf/PdfMarkdown' ;

<MarkdownDocument source={ report } title="Visit report" />            // a whole document, pages numbered

<Page size="A4" style={ { padding : mm( 20 ) } }>                        // or inside a template of yours
    <Header />
    <PdfMarkdown source={ terms } theme={ { fontSize : 9 } } />
</Page>
```

The text of a Markdown field — a description, terms, a report — becomes a PDF with no
template to write. `parseMarkdown` reads it with **the screen's grammar** (GitHub Flavored
Markdown : tables, strikethrough, task lists, bare links ; `breaks` for a line break at every
newline, as `remark-breaks` does in `Markdown`), and `renderMarkdown` turns the tree into the
engine's `Text`, `View`, `Link` and `Image` : headings, bold, italic, strikethrough, inline
and block code (Courier, no highlighting), bulleted, numbered and nested lists, task lists
with a drawn box, quotes, links, rules, **JPEG and PNG images** — the formats the engine
reads ; any other leaves its alternative text in italics rather than fail the document.
**Tables are emulated** in rows of `View`s, since the engine has none : the header in bold on
a grey ground, the alignment of the pipes kept, and the columns weighed by their longest cell
(`tableColumns`), so a quantity stays narrow and a description takes the room. **Raw HTML and
footnotes are left out** : the screen renders them through `rehype-raw`, a PDF has no DOM.

`theme` goes over the defaults of `markdownTheme` one group at a time — `fontSize`,
`headings` (six sizes), `link.color`, `code`, `quote`, `table`… — and a family registered
with `registerFonts` goes in `fontFamily` ; the engine picks bold and italic from the files
given, as it does for Helvetica. `MarkdownDocument` adds the pages (`size`, `margin`), the
document's `title` and `author`, and « page n / N » at the foot (`pageLabel`, `footer`).

Both import the engine at their top : a page imports them lazily, like any template.

**On a server, the images are yours to allow.** There, the engine would read any file of the server, and any address it can
reach. So only the images the text holds itself (`data:`) are drawn, and the others leave their alternative text, unless
`resolveImage` gives an address to read :

```jsx
const resolveImage = url => url.startsWith( 'https://images.example.com/' ) ? url : null ;

<PdfMarkdown resolveImage={ resolveImage } source={ terms } />
```

In a browser, every address is read, as on a page. Everywhere, a link leads to `http`, `https`, `mailto`, `tel` or a place of
the document (`#`) : any other is a text.

**A link to a heading**, `[go](#a-heading)`, leads there : a heading takes the name GitHub gives it as its `id`. An `id` of your
own template works too. Give `headingPrefix` to `PdfMarkdown` when several texts of a document have the same headings.
The page is always the right one. A heading inside a list or a quote, or a `PdfMarkdown` put low in a page, is reached above
its place : the engine counts the height from the block around it.

### A signature in a document

```jsx
import SignaturePad from 'oihana-next-ui/components/inputs/SignaturePad' ;
import PdfSignature from 'oihana-next-ui/components/documents/pdf/PdfSignature' ;

<SignaturePad label="Signature du client" onEnd={ setSignature } />      // on the page

<PdfSignature signature={ receipt.signature } width={ mm( 60 ) } />      // in the template
```

`SignaturePad` (`components/inputs`) takes a signature with a finger, a stylus or a mouse. Its
value is **the strokes, not an image** — `{ width , height , strokes }`, each stroke a list of
`[ x , y , pressure ]` in the pad's own pixels — a few kilobytes an application stores as they
are, shows again at any size (`readOnly`), and turns into what it needs when it needs it :
`helpers/signature/signatureToSvg`, `signatureToPng( { scale , background } )`, or
`PdfSignature`, which draws the same paths into an `<Svg>` of the document — sharp at any zoom
and on any printer, where a PNG shows its pixels. The pen stroke is `perfect-freehand`'s, thick
where the hand slowed, thin where it sped up, and the same `strokesToPaths` draws the pad, the
SVG, the PNG and the PDF. With `name`, a hidden input sends it with a form — a PNG data url by
default, `format="svg"` or `"json"` otherwise. One cannot sign with a keyboard, and the pad does
not pretend one can : it is an image named by its label, and Undo and Clear are real buttons.

**On a phone, the device is handed to the one who signs** : `expandable` adds a button that
opens the pad over the whole window, with Undo, Clear and Confirm, and what is signed there
comes back as the value — a signature of 900 × 400 fitted into the field's pad as any other.
Turning the device makes the pad wider, and the pad says so ; the browser's own full screen,
which could lock the orientation, is the application's to take. **A tap is not a
signature** : below `minPoints` (12) over all its strokes, what was drawn is wiped and the pad
says « too short ». `required` holds the form through a text field the browser validates,
kept out of sight and of the tab order, and the pad says « a signature is required » in its
own words rather than the browser's bubble on a field no one sees. **Every point carries its
time** — `[ x , y , pressure , t ]`, milliseconds since the first point —, so a read-only pad
can `replay` a signature at its real speed (still where motion is reduced), `onEnd` gives its
`duration`, and the speed and pressure are there if a proof ever asks whether a hand drew it.
A signature stored before times were kept is still valid : `t` is optional everywhere.
`guide` says what an empty pad shows — a baseline with a « × » at its start, a dashed box, or
nothing —, and `rotate` (`90`, `-90`) turns the pad by a quarter on screen while the value
stays upright : a tall pad on a phone held upright, the device turned, a wide signature.
**Across a reload**, the value keeps as it is : write it to `helpers/storage` on `onEnd`,
read it back as `defaultValue`, remove it once sent — the demo does.

**A drawn signature is a picture, not a qualified electronic signature.** What gives it the
value of a proof is the application's : who signed (the account, the device), when (the
server's clock), and on what — the digest of the document as it was,
`helpers/crypto/sha256( blob | string )`, stored beside the strokes and the time, so a later
change shows. The Logistics › Receiving scenario does exactly that : the receiver signs, the
digest of the lines, the time and the strokes is computed, and the receipt is generated with
the signature as vectors and the digest printed under it. For a qualified signature, a
provider (eIDAS) — out of scope. Stamping a signature onto a PDF *received* is the editing
engine's, on the roadmap.

### On the server

The same template renders in a route handler, with no browser in the loop — an API that
stores the invoice itself, or mails it :

```js
// app/api/documents/invoice/route.js
import { Font , renderToBuffer } from '@react-pdf/renderer' ;
import Invoice from '@/documents/Invoice' ;

Font.registerHyphenationCallback( word => [ word ] ) ;

export async function POST( request )
{
    const { invoice , labels , locale } = await request.json() ;
    const buffer = await renderToBuffer( <Invoice invoice={ invoice } labels={ labels } locale={ locale } /> ) ;
    return new Response( buffer , { headers : { 'Content-Type' : 'application/pdf' } } ) ;
}
```

Add **`serverExternalPackages : [ '@react-pdf/renderer' ]`** to `next.config` : the writer is
Node code that reads its fonts and streams from `node_modules`, not something to bundle. From
there, `fetch( API , { body : formData } )` to the application's own back end is the same
multipart `uploadPdf` sends from the browser. The demo's
[`/api/documents/invoice`](../../../src/app/api/documents/invoice/route.js) is this route, and
the E-commerce › Invoice scenario sends the same data to it and opens what comes back in a
`PdfPanel`.

## Editing a document

```bash
bun add @cantoo/pdf-lib
```

The maintained fork of `pdf-lib` — the original has not moved since 2022. Pure JavaScript,
no DOM, **600 KB minified**, loaded on the first edit and never before : `loadEditor()` in
`components/documents/engine/editor` is the one `import()` of it. Nothing to serve. A route
handler imports the package itself, and the helpers below run there as they do in the page.

Editing is **functions, not components**. Each takes what the viewer takes — a url,
`{ url , headers }`, a `File`, a `Blob`, bytes — and returns the bytes of a new document ;
`toPdfFile( bytes , name )` makes them a `File` for `PdfViewer`, whose toolbar downloads it,
for `uploadPdf`, or for the next helper :

```js
import mergePdfs      from 'oihana-next-ui/helpers/pdf/edit/mergePdfs' ;
import stampSignature from 'oihana-next-ui/helpers/pdf/edit/stampSignature' ;
import toPdfFile      from 'oihana-next-ui/helpers/pdf/edit/toPdfFile' ;

const signed = await stampSignature( quote , pad.current.value , { anchor : 'bottom-right' , page : 2 , width : 45 } ) ;
const file   = toPdfFile( await mergePdfs( [ signed , terms ] , { title : 'Dossier' } ) , 'dossier.pdf' ) ;

<PdfViewer source={ file } />
```

| | |
|---|---|
| `mergePdfs( sources , { title } )` | several documents end to end ; the first one's properties, or `title` |
| `extractPages( source , pages )` | the pages named, in the order named — `'1-3,5'`, `'4-'`, `[ 3 , 1 ]` ; removing a page is naming the others |
| `rotatePages( source , { angle , pages } )` | quarter turns, one page or all, kept in the file |
| `addPageNumbers( source , { format , position , margin , from , pages } )` | « n / N » in Helvetica ; `pages : '2-'` skips a cover |
| `stampImage( source , image , { page , anchor , x , y , width , opacity } )` | a PNG or JPEG on a page |
| `stampSignature( source , signature , { page , anchor , x , y , width , color } )` | the strokes of a `SignaturePad`, **as vectors** |
| `watermark( source , text , { angle , opacity , pages } )` | a word across the pages, large and light |
| `listFormFields( source )` | `[ { name , type , value , options } ]` — what a form holds |
| `fillForm( source , values , { flatten } )` | by name ; `flatten` makes the values part of the pages |

Positions are said **the way one sees them** : millimetres from a corner (`anchor` :
`'bottom-right'`, `'top-left'`, `'center'`…), the page's top at the top — `placement` turns
them into the points a PDF counts from its bottom-left. `parsePageRange` reads pages as a
print dialog does. A page already rotated is drawn on in its own, unrotated space : a stamp
on a turned page comes out turned with it.

What is **not** done here : extracting text (the viewer's search does that, with pdf.js),
annotations, and a visual editor — the demo composes `FileDropzone`, `SignaturePad` and
`PdfViewer` around the helpers, and that is the shape of an application's own screen.

## 🚨 Why not an `<iframe>`

On a desktop, `<iframe src="file.pdf">` shows the browser's reader. **On an iPhone it shows the
first page only** — a WebKit bug since iOS 8 — and **on Android Chrome it downloads the file**
instead of showing it. Neither takes a header for a document behind an API. An `<iframe>` is a
desktop-only fallback ; the viewer is the same everywhere.

## Offline

The reader's files are kept by the service worker after their first fetch ; the writer needs
none, and is a chunk of the application like any other. **The documents
themselves are not** : whether a PDF opened once is kept for a yard with no network is the
application's decision, not the library's.

## What is not here

Annotating a PDF — highlights, comments, redaction — would need a fourth engine (EmbedPDF, or
a commercial one) : not done, and not planned until a real need shows.
