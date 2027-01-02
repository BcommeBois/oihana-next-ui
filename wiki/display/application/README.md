# Setting up an application

What a Next application does once, at its root, to use the library : the context stack, the
theme painted before the first frame, the language agreed between server and client, the keys
kept on the device — and the chrome, mounted where it belongs.

```jsx
import ApplicationProviders from 'oihana-next-ui/display/ApplicationProviders'
import Dashboard            from 'oihana-next-ui/display/ui/Dashboard'
import getThemeScript       from 'oihana-next-ui/contexts/themes/getThemeScript'
```

The demo app of this repository is set up exactly this way : [`src/app/layout.jsx`](../../../src/app/layout.jsx)
and [`src/app/Application.jsx`](../../../src/app/Application.jsx) are the reference.

## Three pieces, three jobs

| Piece | What it is | Where it goes |
|---|---|---|
| `ApplicationProviders` | the contexts every route needs — and **nothing visible** | the root layout |
| `Dashboard` | the chrome : sidebar drawer, navbar | the layouts that show it — often not the root |
| `Application` | this package's own root : the two above, fed with **its own** configuration | the demo app only |

🔑 **Keep the contracts apart from the chrome.** A login, an invitation, an activation screen
read the same configuration, language and theme as the rest, but must not mount a dashboard.
Put `ApplicationProviders` at the root, and `Dashboard` in the layout of the authenticated
routes.

## The root layout

```jsx
// app/layout.jsx — a Server Component
import { cookies } from 'next/headers'

import getThemeScript from 'oihana-next-ui/contexts/themes/getThemeScript'
import config         from '@/configs'
import Providers      from './Providers'

export default async function RootLayout ( { children } )
{
    const initialLang = ( await cookies() ).get( 'lang' )?.value ?? config.defaultLang ;

    return (
        <html lang={ initialLang } suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={ { __html : getThemeScript( { light : config.light , dark : config.dark } ) } } />
            </head>
            <body suppressHydrationWarning>
                <Providers initialLang={ initialLang }>{ children }</Providers>
            </body>
        </html>
    ) ;
}
```

```jsx
// app/Providers.jsx
'use client' ;

import ApplicationProviders from 'oihana-next-ui/display/ApplicationProviders'

import config     from '@/configs'
import languages  from '@/configs/languages'
import locale     from '@/locale'
import navigation from '@/configs/navigation'

const Providers = ( { children , initialLang } ) => (
    <ApplicationProviders
        config               = { config }
        feedbackStorageKey   = "my-app:feedback"
        initialLang          = { initialLang }
        languages            = { languages }
        locale               = { locale }
        navigation           = { navigation }
        navigationStorageKey = "my-app:nav:v1"
    >
        { children }
    </ApplicationProviders>
) ;

export default Providers ;
```

🚨 **The configuration is imported on the client side, never passed down from the server.** A
navigation tree carries its icons — components, that is functions — and Next refuses to hand a
function from a Server Component to a Client Component.
So the server layout passes what it alone knows — the language read from the cookie — and a
small client component imports the rest.

🚨 **Nothing is guessed.** Every setting arrives as a prop. One left out leaves its provider on its
own defaults — never on this package's lab configuration, which would give your application the
wrong navigation and the wrong labels without a word.

## The stack, in order

The order is load-bearing : the configuration is read by everything, the language decides which
locale is resolved, the theme paints before anything is measured, and the leaves are what a page
talks to.

| Provider | What a component reads from it |
|---|---|
| `ConfigProvider` | the configuration — `useConfig( 'ui.sidebar' )` reads a dotted path |
| `LangProvider` | the current language and the list — `useLang` |
| `LocaleProvider` | the translations — `useI18n( 'path.to.bundle' )` |
| `ThemeProvider` | light or dark — `useThemes()` gives `{ isDark , setTheme , theme , toggleIsDark }` |
| `DisplayProvider` | the size of the texts, their spaces, their font, the contrast and less motion — `useDisplay()`. Only with `display`, see [below](#the-size-of-the-texts) |
| `ApplicationProvider` | the shell's state : navbar and sidebar shown, the root's classes |
| `FullScreenProvider` | `useFullscreen()`, derived from the document, so Escape reports itself. **`fullscreenLockEscape`** keeps the Escape key for the page in full screen (Keyboard Lock API, Chrome and Edge) : a dialog or a viewer closes on Escape, full screen is left through the button or by holding Escape — off by default, and `escapeLocked` says whether it took. The reader may choose, with `EscapeLockToggle` : the choice stays on the device and wins over the prop |
| `NavigationProvider` | the menu tree, its open groups, its mode |
| `LoadingProvider` | one global `loading` flag — `useLoading` |
| `ToastProvider` | `useToast()` — `toast( message , level )` ; `useUndo()` — `undoable( message , onUndo )` |
| `FeedbackProvider` | the device's sound and vibration — see the [feedback guide](../../contexts/feedback/README.md) |
| `SelectProvider` | the selection of a list, for the lists that offer one |

Two more are mounted **where they are needed**, not here : `BusyNavigationProvider` around a list
whose filters drive the URL, and `PreviousPathProvider` in a layout that must survive the moves it
remembers — both in the [navigation guide](../../contexts/navigation/README.md).

## The first frame

**The theme is painted before React runs.** `getThemeScript( { light , dark } )` returns a tiny
inline script for `<head>` : it reads the stored choice — the `theme` key of `localStorage`, else
the system's `prefers-color-scheme` — and sets `data-theme` on `<html>` before the first paint.
Without it, a dark-theme reader gets a white flash on every load. `light` and `dark` are the
names of two daisyUI themes. The script changes attributes the server did not render : hence
`suppressHydrationWarning` on `<html>` and `<body>`.

While no theme is chosen, the page keeps following the system once it is open. A theme chosen in
another tab is followed too. `theme` says what is chosen, `'light'`, `'dark'` or `'system'`, and
`setTheme( 'system' )` forgets the choice. `toggleIsDark` only goes from one theme to the other.
Two components for it : `ThemeButton` goes from light to dark in one press, `ThemeDropDown` opens the
three choices.

**Leave the zoom to the reader.** No `maximumScale` nor `userScalable : false` in the `viewport`
of the layout : on a phone, they keep a reader from enlarging the page with two fingers.

**The language is agreed before React runs too.** `LangProvider` keeps the choice in a `lang`
cookie as well as in storage. The server reads the cookie, hands it down as `initialLang`, and
the first client render shows the same language — no flash of the default one. An application whose
pages are prerendered reads no cookie : see [Prerendered pages](../../contexts/locale/README.md#prerendered-pages).

**`splashScreen`** (optional) covers the first paint and fades once mounted. It lets clicks
through on its way out : a veil must not swallow the click of someone already reading.

## The size of the texts

Off by default. With it, the reader enlarges the texts of the whole application, and the spaces
around them, up to 200 %. Two places to fill, with the same options :

```jsx
// The client component
<ApplicationProviders display={ config.display } …>

// The root layout, in <head>
<script dangerouslySetInnerHTML={ { __html : getDisplayScript( config.display ) } } />
```

`display` is `true`, or an object :

| Option | Default | |
|---|---|---|
| `levels` | `[ 100 , 125 , 150 , 200 ]` | the sizes offered, in percent. Out of 100 to 200, a size is left out |
| `defaultText` | `100` | the size while none is chosen |
| `contrast` | `true` | whether the reader chooses the [contrast](#the-contrast) too |
| `motion` | `true` | whether the reader may ask for [less motion](#less-motion) too |
| `spacing` | `true` | whether the reader may ask for [more space in the texts](#texts-easier-to-read) too |
| `font` | — | a [font made to be read](#texts-easier-to-read), which the reader may then choose |
| `storageKey` | `'display'` | where the choices are kept. A new version of the application keeps them |

`TextSizeDropDown` is a button that opens the sizes, with the switches of what follows under them : the spaces, the font, less motion. `Navbar` shows it with
`controls={ { text : true } }`. For a control of your own :

```jsx
const { levels , setText , text } = useDisplay() ;

<SegmentedControl
    ariaLabel = "Size of the texts"
    items     = { levels.map( level => ( { key : level , label : `${ level } %` } ) ) }
    onChange  = { setText }
    value     = { text }
/>
```

`<html>` gets a `font-size` in percent, so the size set in the browser still counts. All that is in
`rem` follows, which is the case of the classes of Tailwind and daisyUI. From `text-2xl`, the titles
grow less than the texts.

**To adapt a page :**

- `text-large:` applies from 150 %, `text-larger:` at 200 % : `grid-cols-3 text-large:grid-cols-1`.
- A container query (`@md:`) follows by itself : it is measured in `rem`.
- The components of the library take the layout of a smaller screen : at 200 %, 1280 px have the room of
  640. The side menu goes behind its button, two areas side by side follow each other, a dropdown becomes a
  dialog. Give their `breakpoint` for 100 %.
- 🚨 In your own code, `md:` and the other breakpoints do not follow. They look at the screen, never at the
  page. Choose among whole classes with `useScaledBreakpoint`, or read a width with the option `scaled` :

  ```jsx
  import useBreakpoint       from 'oihana-next-ui/themes/hooks/useBreakpoint'
  import useScaledBreakpoint from 'oihana-next-ui/themes/hooks/useScaledBreakpoint'

  const ROW = { md : 'md:flex-row' , lg : 'lg:flex-row' , xl : 'xl:flex-row' , '2xl' : '2xl:flex-row' }

  const row    = ROW[ useScaledBreakpoint( 'md' ) ]            // 'xl:flex-row' at 150 %
  const isWide = useBreakpoint( 'md' , { scaled : true } )     // from 1152 px at 150 %
  ```

- `Layout`, `ItemsLayout`, `Masonry` and the sortable grids follow : `{ xs : 1 , md : 2 , xl : 3 }` is read for
  the room that is left. `Grid`, `GridItem`, `Flex` and `StatBand` do not, as a server may draw them. In a
  client component, `useScaledValue` does it, and gives the object back at 100 % :

  ```jsx
  import useScaledValue from 'oihana-next-ui/themes/hooks/useScaledValue'

  <Grid cols={ useScaledValue( { xs : 1 , md : 2 , xl : 3 } ) } gap={ 4 }>{ cards }</Grid>
  ```

  🚨 An item that spans two columns needs it too, in a `Layout` as in a `Grid` : its own `md:` would bring
  back a second column.

  The first drawing of a page that loads is the one of 100 % : the layout settles once React runs.
- The components of the library follow, even where you give pixels : `pixelsPerHour` or `rowHeight` of
  a `Scheduler`, `height` of a chart, `cellSize` of a `CellGrid` are the values at 100 %. Do not
  multiply them yourself. The charts stop at 150 %, and the names of a base map do not grow.
- A long name cut on one line takes two from 150 %, and with [more space in the texts](#texts-easier-to-read), except where the height is counted : the planning,
  `CellGrid`, the badges and the chips. For a name of yours, in a box whose height is free :

  ```jsx
  import { TRUNCATE_NAME } from 'oihana-next-ui/themes/typography/textOverflow'

  <span className={ cn( 'text-sm' , TRUNCATE_NAME ) }>{ name }</span>
  ```

- 🚨 In your own code, what is in pixels does not follow : `text-[13px]`, `<Icon size={ 20 } />`. Write it
  in `rem`, or multiply it by `useDisplay().scale`, `1.5` at 150 %.

## The contrast

It comes with `display`, and goes with the light theme and the dark one. The page follows the
device until the reader chooses :

| `contrast` | |
|---|---|
| `'system'` | the one the device asks for. The default |
| `'normal'` | the colours of the theme, whatever the device asks for |
| `'more'` | the ground is white and the ink black, or nearly black and white in the dark, and the edges are seen |

`ContrastSetting` is in the [panel of settings](#a-panel-of-settings), and `ThemeDropDown` shows the
three choices under the themes. For a control of your own, `useDisplay()` gives `contrast`,
`contrasts` and `setContrast`. `isContrasted` says what the page shows.

**The colours of your theme.** The ground, the ink and the edges change for any theme. The other
colours do not : give stronger ones, after `themes/base.css`. Aim at 7:1 on `base-100`.

```css
[data-theme="my-light"][data-display-contrast="more"] ,
[data-theme="my-light"] [data-display-contrast="more"]
{
    --color-primary         : #A81412 ;
    --color-primary-content : #FFFFFF ;
}
```

The two themes of `themes/daisyui/oihana.css` have theirs.

The focus is then thicker, in black or white, and every `link` of daisyUI is underlined. Nothing to write.

**To adapt a page :** `contrasted:` applies in more contrast, `border-base-content/20
contrasted:border-base-content/60`. `border-base-300` and the fields follow by themselves. A block
with a `data-theme` of its own keeps its normal colours.

## Texts easier to read

Two switches that come with `display`, off until the reader chooses them.

**More space in the texts.** 1.5 between the lines, 0.12 between the letters and 0.16 between the words, the values of
[WCAG 1.4.12](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html), and twice the size of the text between two
paragraphs of a `Markdown`. A code, a chart, a field of one box per letter and the selectable text of a PDF keep theirs.

A text takes about a quarter more room. In your own page :

- `spaced:` applies with this setting, `text-longer:` with this setting or from 150 % : `whitespace-nowrap
  text-longer:whitespace-normal`.
- A height you count in pixels does not grow. Write its line in the same unit, `leading-5`, or `leading-none`.

**Another font**, when the application gives one. It must be a variable of `<html>` :

```jsx
// The root layout
import { Atkinson_Hyperlegible_Next } from 'next/font/google'

const readable = Atkinson_Hyperlegible_Next( { preload : false , subsets : [ 'latin' ] , variable : '--font-readable' } )

<html className={ readable.variable } …>

// The options, for the script and for `ApplicationProviders`
display : { font : 'var(--font-readable)' }
```

It takes the place of `--font-sans`, `--font-serif` and `--font-heading`. A code keeps its own, and so does a font you name
elsewhere. `preload : false` : the browser only loads it for who chooses it. Atkinson Hyperlegible tells apart `I`, `l` and `1` ;
the fonts said to be for dyslexia have not been shown to help.

`SpacingSetting` and `FontSetting` are in the [panel of settings](#a-panel-of-settings), and `TextSizeDropDown` has the
switches too. For a control of your own, `useDisplay()` gives `isSpaced` and `setSpaced`, `isReadable` and `setReadable`.

## Less motion

It comes with `display`, off until the reader chooses it, whatever the contrast. What slides, grows, turns or bounces
then arrives at once, in the whole page : the components, the charts, the animations of `motion`, and yours.
What says to wait goes on : the spinners, a `progress` without a value, and `animate-spin`.

A device that asks for less motion is heard first : the page is calm, the switch is on and cannot be changed.

`MotionSetting` is in the [panel of settings](#a-panel-of-settings), and `TextSizeDropDown` has the switch too. For a
control of your own, `useDisplay()` gives `isCalm` and `setCalm`. What you animate in JavaScript reads
`usePrefersReducedMotion()`, which knows both.

`motion : false` in `display` leaves the setting out, and the page follows the device component by component, as
without `display`.

## A block alone

The reader may want one text larger, and the rest of the page as it is. `DisplayScope` puts a small bar above it :

```jsx
import DisplayScope from 'oihana-next-ui/components/display/DisplayScope'

<DisplayScope>
    <Markdown>{ text }</Markdown>
</DisplayScope>
```

- **Smaller, the size, larger** : 75, 100, 125, 150 and 200 %. A press on the size goes back to 100 %. And **the contrast**, the one
  of the page, which is not there when the page has it already. `showTextSize={ false }` or `showContrast={ false }` leaves one out.
- **Nothing is kept**, unless there is a `storageKey` : every block with this key has the same choice. Add the key to the `keepLocal`
  of the version check, or a new version forgets it.
- **The bar elsewhere** : `tools={ false }`, then `DisplayTools` and `DisplayContent` where you want them inside the scope.
- **It adds to the page** : a page at 200 % and a block at 200 % make 400 %.
- It is zoomed, by CSS. `md:` and the other breakpoints do not see it, a container query does. What opens out of the block has the
  size of the page. Keep a map, a chart, a calendar or something to drag out of it.
- It works without `display` on `ApplicationProviders`. It needs `themes/base.css`.

[`TextViewer`](../../components/documents/README.md#a-text-file) has these tools in its own bar.

## A secondary text

`text-muted` is the grey of the library, from `themes/base.css` : readable on `base-100` and
`base-200`, in both themes. Use it in place of `text-base-content/60`, which is too pale in a light
theme. An icon may be lighter : `text-base-content/60` at least when nothing else says what it does.

## A panel of settings

`SettingsPanel` holds what the reader may choose : the sound, full screen, the theme, the contrast,
the size of the texts, their spaces, their font, less motion, the language. It draws its content alone, for a sheet, a window or a page :

```jsx
<BottomSheet ariaLabel="Settings" onClose={ hide }>
    <SettingsPanel onClose={ hide } title="Settings" />
</BottomSheet>
```

`onClose` is called before full screen, which would cover the sheet. Leave it out in a page.

For the bar of the application, there is no sheet to write : give the panel to `navbarProps.settings`,
in [the chrome](#the-chrome).

With children, it holds those and nothing else :

```jsx
const { setVibration , vibration } = useFeedback() ;

<SettingsPanel>
    <ThemeSetting />
    <TextSizeSetting />
    <SettingRow checked={ vibration } icon={ MdVibration } label="Vibration" onChange={ setVibration } />
    <SettingRow label="View">
        <SegmentedControl ariaLabel="View" items={ views } onChange={ setView } value={ view } />
    </SettingRow>
</SettingsPanel>
```

| Setting | Not drawn |
|---|---|
| `ThemeSetting` | — |
| `ContrastSetting` | without `display` on `ApplicationProviders`, or with `contrast : false` in it |
| `TextSizeSetting` | without `display` on `ApplicationProviders` |
| `SpacingSetting` | without `display` on `ApplicationProviders`, or with `spacing : false` in it |
| `FontSetting` | without a `font` in `display` |
| `MotionSetting` | without `display` on `ApplicationProviders`, or with `motion : false` in it |
| `LangSetting` | when there is one language |
| `SoundSetting` | without a `FeedbackProvider` |
| `FullscreenSetting` | where the browser has none, on an iPhone for one |

They are imported one by one, from `oihana-next-ui/components/settings/…`. Their texts are read in
`components.settings`, in English otherwise.

## What is kept on the device

| Key | Kept by | Set it |
|---|---|---|
| `lang` | `LangProvider` (and its cookie) | — |
| `theme` | the theme script and `ThemeProvider` | — |
| `<navigationStorageKey>` | the menu's open groups | **per application** |
| `rail.storageKey` | the side menu that folds, open or in icons | **per application** |
| `<feedbackStorageKey>:sound`, `:vibration`, `:volume` | `FeedbackProvider` | **per application** |
| `versionCheck.storageKey` | the version check | **per application** |

Name the keys per application : two applications served from one origin share one storage.

🚨 **A new version empties the storage.** When `config.version` changes, `ApplicationProviders`
clears `localStorage` and `sessionStorage` — a fresh start after a release — **except the keys
listed** in `config.versionCheck.keepLocal` and `keepSession` — by name, or by a prefix ending
with `*`. The default is `[ 'lang' , 'theme' ]` : the sound settings and the menu's state are lost
on every release unless you add them.

```js
versionCheck :
{
    storageKey : 'my-app-version' ,
    // A prefix ending with * keeps every key under it : a setting added later is kept too.
    keepLocal  : [ 'lang' , 'theme' , 'my-app:nav:v1' , 'my-app:feedback:*' ] ,
}
```

## The chrome

```jsx
// app/(app)/layout.jsx
'use client' ;

import Dashboard from 'oihana-next-ui/display/ui/Dashboard'

const Layout = ( { children } ) => (
    <Dashboard navbarProps={ { controls : { sound : true } } }>
        { children }
    </Dashboard>
) ;

export default Layout ;
```

- `layout` — `aside` (the default : the navbar inside the content, beside the sidebar) or `top`
  (the navbar across the whole width, above the drawer).
- `navbarProps.controls` — the built-in buttons : `fullscreen`, `lang` and `theme` shown by
  default, `sound` and `text` (the size of the texts) **opt-in**. `navbarProps.right` adds the application's own. A class in place of `true`
  hides one at a width : `{ theme : 'hidden sm:inline-flex' }`.
- `navbarProps.themeMenu` — **opt-in** : the theme is chosen in a list, the one of the device
  included, in place of the button.
- `navbarProps.folded` — **opt-in** : the controls kept behind a settings button at the end of the
  bar, which unfolds them on its side : `[ 'sound' , 'theme' , 'text' ]`. They still answer to
  `controls`, and `controls.settings` hides the button and what it unfolds : `'hidden sm:inline-flex'`
  on a phone, where there is no room to unfold.
- `navbarProps.settings` — **opt-in** : the settings of a phone, `<SettingsPanel />` most often. Under
  `sm`, the bar keeps the search, `right` and one button, which opens them in a sheet. The other
  controls leave it, whatever `controls` says : put in the panel what a phone needs. What is open goes
  from `folded` to the sheet when the width changes, and back.
- `navbarProps.foldedOpen` and `onFoldedOpenChange` — to hold that state yourself, the one of `folded`
  and of the sheet of `settings`.
- `search` — finding a page of the menu, **opt-in** : `{ menu : true }` puts a field above it,
  `{ palette : true }` a dialog behind `⌘K` and a magnifying glass in the navbar. `recentPages`
  keeps the last pages opened : [finding a page](../../contexts/navigation/README.md#finding-a-page).
- `ui.dashboard`, `ui.sidebar`, `ui.navbar`, `ui.logo` in the configuration dress the shell — the
  sidebar's width and pattern, the navbar's look — so a page never has to.

## A side menu that folds into icons

An application with many pages may take `rail` : the menu folds into a column of icons and gives
its width to the page. **Opt-in** — without it, the shell is the one above, unchanged.

```jsx
<Dashboard
    navbarProps = { { hideTitleFrom : 'md' } }
    rail        = { { storageKey : 'my-app:sidebar:v1' , onVersion : openAbout } }
    search      = { { menu : true } }
>
    { children }
</Dashboard>
```

| Screen | By default |
|---|---|
| under `breakpoint` (`md` with `rail`) | the drawer of a phone, never folded |
| from `breakpoint` to `wide` (`lg`) | icons |
| from `wide` up | open |

- What the reader chooses is kept under `storageKey`, **once for each of the last two** : a menu
  opened on a tablet is not open on the desk for all that. Without a key, nothing is kept.
- Folded, a group opens its pages in a panel beside its icon : with the mouse, a tap or the
  keyboard. A page shows its name. The search opens the menu for the time it takes.
- `active` marks the open page : `notch` (joined to the page), `pill` or `line`. The mark slides
  to the new page, unless the reader asked for less motion. `toggle` puts the button that folds
  in the `footer`, or astride the `edge`.
- `onVersion` makes a button of the version. Without it, the version is a text.
- **Two logos.** `ui.logo.compact` holds the small images — `{ light , dark }` — or `Logo` is your
  own component, given `compact`. Both drawings are in the page at once : an SVG that has `id`s
  takes them from `useId`, or one of the two loses its gradients.
- **The widths are CSS variables**, `--sidebar-width` (17rem) and `--rail-width` (4.75rem). They
  replace the ones of `ui.sidebar.className`, which apply in the drawer only. `--rail-page` is the
  colour the notch joins (`base-100`), `--rail-active` the one of the open page : by default
  `primary`, drawn towards the text for it to be read. Check the contrast of your own, 4.5 at least.
- `navigationExclusive` on `ApplicationProviders` keeps [one group open at a
  time](../../contexts/navigation/README.md#which-groups-are-open).

**Before the first frame.** The server knows neither the screen nor the choice kept on the device.
`getSidebarScript` writes the state on `<html>` before the first paint, as `getThemeScript` does for
the theme. Give it the same `storageKey`, `breakpoint` and `wide` as `rail`, and put it after
`getDisplayScript` : larger texts leave less room for the menu.

```jsx
import getSidebarScript from 'oihana-next-ui/display/ui/getSidebarScript'

<script dangerouslySetInnerHTML={ { __html : getSidebarScript( { storageKey : 'my-app:sidebar:v1' } ) } } />
```

🚨 Add the key to `versionCheck.keepLocal`, or the menu forgets its state on every release.

## Offline and updates

- `oihana-inject-version` writes `src/version.js`, `public/version.json` and `public/sw.js` from
  your `package.json` — its `version`, and its `pwa` block (`offline`, `cachePrefix`,
  `offlineShell`, `excludedPaths`). Run it before `dev` and `build`.
- `<ServiceWorker />` (`display/ServiceWorker`), anywhere under the providers, registers it —
  **in production only**, by default : on a development server it registers nothing and removes
  any worker still controlling the origin (`localhost` is shared by every project), so the hot
  reload never fights a cached page. `enabled` tries a worker on a development server anyway ;
  `useServiceWorkerUpdate` and `UpdateModal` take the same option.
- With `pwa.offline`, pages are cached for offline use ; the barcode reader's WebAssembly too,
  when it is served — see the [barcodes guide](../../components/barcodes/README.md).

## Without the providers

A component reached outside the stack does not throw where it can help it : `useFeedback()`
returns `null` and every signal plays, `useNumberFormat()` falls back to the default locale, a
label read through `useI18n` falls back to the component's own English. That is a safety net,
not a set-up : mount the stack.

## In the field

A screen held in a hand — a dock, a van, a shop floor — asks for a few things before any
component, and the library has them :

- **The screen stays on.** `useWakeLock( { enabled } )` holds the Screen Wake Lock, and asks
  for it again when the tab comes back to the front — the browser lets go of it in the
  background, and nothing brings it back otherwise. `WakeLockToggle` is the button, drawn only
  where the API exists ; keeping the screen on is a choice of the moment, nothing is stored.
- **The network is really there.** `navigator.onLine` says an interface is up, not that the
  server answers. `useOnline( { url } )` confirms each change of the browser's word with a small
  `HEAD` of a file the application serves — `/version.json`, which `oihana-inject-version`
  writes — and tries again every half minute while offline. `ConnectionStatus` is the band :
  a word offline, a word when back, nothing otherwise, never a toast ; its `onChange` is what
  an outbox listens to.
- **The thumb bar.** `Dock variant="actions"` is one to three `Button`s fixed at the bottom,
  the primary one at the end : « Finish », « Confirm ». Fixed, the dock reserves its height in
  the page and stays above the virtual keyboard by following the visual viewport. The default
  `variant="navigation"` stays daisyUI's bottom navigation.
- **Keys that act.** `useHotkeys( { 'F1' : fn , 'v' : fn , 'ctrl+s' : fn , 120 : fn } )` — the
  function keys of a hand-held, a trigger that sends a `keyCode`, a letter at a desk. A bare
  letter typed into a field stays a letter ; function keys and Escape go through whatever has
  the focus.

- **The gestures of a list.** `SwipeableListItem` : a row swiped to act on — to the right to
  confirm, to the left to remove, which stops on a button so a slip deletes nothing — the
  same actions kept in the row's buttons, since the gesture is a convenience, never the only
  way. `PullToRefresh` : pulled down from the top, the list loads again, with Chrome's own
  page reload turned off inside the box. `ScanList` and `ScanListField` : what was scanned,
  newest first, a code read again counting one more on its line ; `resolve` gives a code its
  name, the list knows no article.

The Logistics › Receiving scenario uses the field pieces ; the Scanner page shows them alone,
with the scan list ; the Lists page shows the swipe and the pull.
