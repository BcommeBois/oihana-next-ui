# Accessibility

What the library does so that everyone can read a page, use it with a keyboard or hear it, what the
reader may set, and what stays in your hands.

It aims at [WCAG 2.2](https://www.w3.org/TR/WCAG22/), level AA, and does not hold all of it yet. No component has been
audited by a third party, and a page is only as accessible as what you put in it : test yours.

**[The standards, and where the library stands](standards.md)** : WCAG, EN 301 549, the RGAA, who has to follow them, and
each criterion with what is done, what is missing and what is yours.

## Turn it on

The same options in two places, then a button for the reader :

```jsx
// The configuration
export const display = { levels : [ 100 , 125 , 150 , 200 ] }

// The root layout, in <head> : the page is drawn as chosen from its first frame
<script dangerouslySetInnerHTML={ { __html : getDisplayScript( display ) } } />

// The client component
<ApplicationProviders display={ display } …>

// The bar : a settings button, and a sheet on a phone
<Dashboard navbarProps={ { folded : [ 'theme' , 'text' ] , settings : <SettingsPanel /> , controls : { text : true } } }>
```

```jsx
import ApplicationProviders from 'oihana-next-ui/display/ApplicationProviders'
import Dashboard            from 'oihana-next-ui/display/ui/Dashboard'
import SettingsPanel        from 'oihana-next-ui/components/settings/SettingsPanel'
import getDisplayScript     from 'oihana-next-ui/contexts/display/getDisplayScript'
```

Without `display`, the page still follows the browser and the device. The keyboard, the names and the messages below need
nothing. The details : [Setting up an application](../display/application/README.md).

## What the reader may set

| Setting | Where it comes from | To read |
|---|---|---|
| The size of the texts, up to 200 % | `display` on `ApplicationProviders` | [The size of the texts](../display/application/README.md#the-size-of-the-texts) |
| The contrast : the one of the device, normal, more | `display` on `ApplicationProviders` | [The contrast](../display/application/README.md#the-contrast) |
| One text larger or in more contrast, the page as it is | `DisplayScope`, `TextViewer` | [A block alone](../display/application/README.md#a-block-alone) |
| A PDF larger, or with its colours inverted | `PdfViewer` | [`documents`](../components/documents/README.md) |
| The theme : the one of the device, light, dark | `ThemeDropDown`, `ThemeSetting` | [The first frame](../display/application/README.md#the-first-frame) |
| More space between the lines, the words and the letters | `display` on `ApplicationProviders` | [Texts easier to read](../display/application/README.md#texts-easier-to-read) |
| A font made to be read | `display.font` | [Texts easier to read](../display/application/README.md#texts-easier-to-read) |
| Less motion | `display` on `ApplicationProviders` | [Less motion](../display/application/README.md#less-motion) |
| The sounds and the vibrations | `FeedbackProvider` | [`feedback`](../contexts/feedback/README.md) |

`display` is off by default. `SettingsPanel` puts them together, each one also alone in
`components/settings/` : [a panel of settings](../display/application/README.md#a-panel-of-settings). `TextSizeDropDown` is
the button of a bar. `TextViewer` has its own with `showContrast`, `PdfViewer` with `showInvert` in its toolbar.

What the browser and the device ask for counts first : the size of the texts set in the browser, the zoom,
more contrast, less motion, a dark theme. Nothing blocks the zoom with two fingers, unless your `viewport` does.

## Larger texts

Up to 200 %, all that is in `rem` grows, and the components take the layout of a smaller screen :

- the side menu goes behind its button, two areas side by side follow each other, a dropdown becomes a dialog ;
- a long name takes two lines in place of one, and the value of a `BarList` goes under its name ;
- the buttons and the flags that do not fit go to the next line, and the names of a `Dock` take the room they have.

For your own pages, these classes apply :

| Class | When |
|---|---|
| `text-large:` | from 150 % |
| `text-larger:` | at 200 % |
| `spaced:` | with more space in the texts |
| `text-longer:` | from 150 %, or with more space |
| `contrasted:` | in more contrast |

Never a text or an icon in pixels. What follows by itself, what does not, and `useScaledBreakpoint` :
[to adapt a page](../display/application/README.md#the-size-of-the-texts).

## Colours

- **The ink and the grey of a text** have 4.5:1 at least on `base-100` and `base-200`, in the two themes of
  the library. The grey is `text-muted`, never `text-base-content/60`.
- **`primary` as a text** is under it in the two themes, 2.71:1 in the dark one. Keep it for the
  ground of a button. In more contrast, it is over 7:1 on `base-100`.
- **The edge of a field** is light, as daisyUI draws it, and strong in more contrast. For an application without this
  setting, or one that wants strong edges for everyone, the theme gives it :

  ```css
  [data-theme="my-light"] { --field-edge : color-mix( in oklab , var(--color-base-content) 60% , transparent ) ; }
  [data-theme="my-dark"]  { --field-edge : color-mix( in oklab , var(--color-base-content) 50% , transparent ) ; }
  ```

  These two hold 3:1 on the three grounds of the themes of the library. Check yours. A field with a `color`, or in error, keeps its own.
- **A chart** has a legend written beside it, and `Delta` a sign beside its colour. A `Status` is only a
  dot : write what it means next to it.

## The keyboard

- **The focus is seen.** `focus-visible:outline-focus` is its colour : the `primary` of the theme, lighter in
  the dark one. In more contrast, it is black or white, and thicker. For a control of yours :

  ```jsx
  <div className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus" tabIndex={ 0 }>…</div>
  ```

  🚨 A theme of yours whose `primary` is under 3:1 on `base-100` gives another colour :

  ```css
  [data-theme="my-dark"] { --display-focus : #FF8A7E ; }
  ```

- **The focus does not stay under a bar.** The page scrolls it out from under the bar of a `Dashboard` that stays at the
  top, from under a fixed `Dock`, from under the header and the footer of a `Modal`, the buttons of a `Popover`, the hours and the names of a timeline. For a bar of yours, on what scrolls :

  ```jsx
  <div className="overflow-y-auto [--focus-room-top:4.5rem]">…</div>
  ```

  At the bottom, `--focus-room-bottom`, or `useFocusRoom( height )` for a height you measure.
- **The first Tab** of a `Dashboard` shows links to the content and to the menu. `SkipLinks` does it for another layout.
- **A window keeps the focus** until it closes, then gives it back to its button.
- **A group is one stop** : the arrows move in `Tabs`, `IconGrid`, `IndexRail` or a context menu.
- **What is dragged is moved without a mouse** : the lists, the grids, the table, the tree and the `Kanban` with Space and
  the arrows, an event of the `Scheduler` with the arrows, then Enter.
- **Escape closes the bubble** of a `Tooltip`. In more contrast, the pointer can also move onto it, for who enlarges the
  screen and has to go there to read it. For a `tooltip` class of yours on a page without `Tooltip` : `useTooltipEscape()`.
- **The viewers have their keys**, shown by `?` in [`MediaViewer`](../components/media/README.md).

## A screen reader

- **A button with an icon has a name** : its `title`, or its `tooltip`.
- **A field is read with its label, its help and its error**, and `error` marks it as wrong. What a few of them cannot say :
  [3.3.1](standards.md#what-one-understands).
- **The titles of a long page** are a menu of their own with `PageOutline`.
- **A message is announced** when it comes : a toast, an `Alert`, the page of a `Pagination`, an item that is moved. An empty
  list is, when `EmptyState` has `announce`.
- **The open page** is told in the menus, and the current step in `Steps`.
- **The language** of the page is the one the reader chose. The texts of the library follow it : give yours
  in the [`locale`](../contexts/locale/README.md).
- **A chart is one image**, with the name you give it : `ariaLabel` or `ariaLabelledBy`. Without one, it is not there.
  Write the figures that matter in a text or a table.

## Motion

When the device asks for less motion, or the reader in the application, what slides, grows, turns or bounces stops : the transitions of the components, the
animations of `motion`, those of the charts, the smooth scrolling. A change of colour stays, and so does a sign of waiting :
without it, the page would look stuck.

For a page of yours :

- in the classes : `transition-transform motion-reduce:transition-none`, `scroll-smooth motion-reduce:scroll-auto` ;
- in a component : `usePrefersReducedMotion()`, or `prefersReducedMotion()` in a handler.

With `display` on `ApplicationProviders`, one rule stops the whole page, your own transitions and animations included.
Without it, guard yours as above.

`reducedMotion` of `ApplicationProviders` only speaks of the animations of `motion`. A reader who asked for less wins over it.

## Links

- **In a text**, `Markdown` underlines its links. With `linkColor`, only under the mouse, unless `linkHover={ false }` :
  the colour alone then tells a link, so prefer to keep the line.
- **In more contrast**, every `link` of daisyUI is underlined, `link-hover` included.

## On a phone

- The handles and the small buttons are larger under a finger.
- A press that slips a little is still a press.

## What is yours

- One `h1` per page, and titles in order.
- The `alt` of your images, the captions of your videos (`tracks` of `VideoPlayer`).
- A button for each action of a `SwipeableListItem` : not everyone can swipe.
- A name for each chart, each map, each button with an icon.
- The colours of your own theme, in normal and in more contrast.
- Your own classes at 200 % : `md:` does not follow the size of the texts.
- The font made to be read : the library ships none in your pages.

- A way to move an item without dragging it, « Up » and « Down » for one.

## Check your page

Ten minutes, before each release :

1. **The keyboard alone.** Tab through the page, and back with Shift : the focus is always seen, and all that the mouse does can be done.
2. **The texts at 200 %**, with the setting, then with the zoom of the browser. Nothing is cut, nothing runs over.
3. **A width of 320 px.** No scrolling sideways, a table or a planning apart.
4. **More contrast**, then the light and the dark theme. Each text is read.
5. **Less motion**, then **more space in the texts**.
6. **A screen reader**, VoiceOver on a Mac or NVDA on Windows : the titles, the fields, one error, one message.
7. **A tool**, axe or Lighthouse. It finds a part of the faults only : a page without an alert is not a page that conforms.

For a site that has to conform, have it audited : [who has to](standards.md#who-has-to).

## What was tried

The tests of the library guard the contrast of the two themes, the grey of the texts, the focus, less motion and the texts in pixels.
By hand, on 2 January 2027 : Chromium on a Mac, in the dark theme, the dashboards of the lab at 390 and 1440 px with texts at 200 %.

Not tried yet : Safari, Firefox, a real phone, a screen reader from end to end, the whole lab in the light theme.

## Known limits

Those that touch a criterion of WCAG are [in order here](standards.md#what-is-missing-in-order). The others :

- The light `primary` is at 3.00:1 on `base-300` : the focus is just seen there.
- On a photo (`ImageCompare`, `ImageCropper`, `AudioTrimmer`), the outline has the colour of the theme, whatever is under it.
- The colours of a code are pale in normal contrast. In more contrast, a code has one ink.
- A chart stops growing at 150 %.
- The names of a `Dock` grow with the room each item has : with five items on a phone, they stay close to their usual size. The icons follow the size of the texts.
- With more space in the texts, what has a counted height cuts a name earlier : the planning, `CellGrid`, the badges, the chips.
- A map already open keeps its pace when less motion is chosen : the next one that opens follows.

## By family

[Charts](../components/charts/README.md#accessibility) ·
[Maps](../components/maps/README.md#accessibility) ·
[Metrics](../components/metrics/README.md#accessibility) ·
[Planning](../components/scheduler/README.md#accessibility) ·
[Players](../components/players/README.md#the-keyboard) ·
[Media](../components/media/README.md#with-the-keyboard)
