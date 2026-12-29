# Oihana Next UI — Changelog

A modular Next.js UI component library built with React 19, Tailwind CSS v4 and DaisyUI v5.

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](http://keepachangelog.com/) and this project adheres to [Semantic Versioning](http://semver.org/).

## [Unreleased]

### Changed - `PagedMenu` keeps a level of its own (2026-12-29)

- `storageKey` keeps the open level on the device, and brings it back after a reload. Off by default ; every group needs an `id`, that no other group of the menu has.
- The menu starts at its first level and no longer shares its groups with the menus of a `NavigationProvider` : a group of the same `id` in the sidebar opened and closed with it, and the group of the current page opened by itself. **To check when upgrading :** under a provider, the level was still there when the menu came back to the page, and after a reload when the provider has a `storageKey` ; give the menu a `storageKey` of its own. `defaultOpen` on a group no longer counts there.
- The button that goes back is in the language of the page and names the level it leaves, « Back: Electronics » ; it said « Back » in every language. `backLabel` writes another text. New texts in `components.pagedMenu`, in French and in English.
- `sameHeight` keeps the height of the tallest level on all of them, so that what is under the menu does not move. Off by default ; give the menu a width, `w-56` or `w-full`.
- Fixed : a divider of a level stayed in sight under the next ones.

### Fixed - The flags of `FlagMenu`, with the keyboard (2026-12-29)

- `FlagMenu`, and the fields in several languages that use it (`I18nInput`, `I18nTextArea`, `I18nTextAreaMarkdown`) : the flags could not be reached with the keyboard, so the text in another language could not be either. Each one is now a button, reached with Tab.
- A screen reader hears the name of the language, « English » rather than « en », and which one is chosen. New helper `helpers/i18n/languageName`.
- **To check when upgrading :** a flag is a `<button>` instead of an `<a>`, and one more stop of the Tab key. Do not wrap the menu, nor one of these fields, in a `<label>` : a click on its text would press the first flag.
- `FlagMenu` can be imported from a server component.

### Fixed - The place of the keyboard, once a menu closes (2026-12-29)

- `Dropdown`, `DisplayDropDown`, and what is built on them (`LinkTabs`, the menus of the players) : after a choice, or Escape, the keyboard started the page again. The focus is back on the button of the menu, unless what was chosen has taken it, or the application keeps the menu open.
- `DisplayDropDown` says whether its list is open, and which mode is the current one.
- `LangDropDown` and `DisplayDropDown` : the current row was dark on dark with some themes. It is in the colour of the text, on a light tint, without `btn-neutral`.

### Fixed - `LangDropDown`, with the keyboard (2026-12-29)

- Enter and Space open the list of languages, in the bar of `Navbar` too : the button took the focus and did nothing. Once a language is chosen, or the list closed with Escape, the focus is back on the button.
- A screen reader hears the name of the language, whether the list is open, and which language is the current one.
- **To check when upgrading :** it is a `<button>` instead of a `<div role="button">`, and is `disabled` instead of `.btn-disabled` when there is only one language.

### Added - The names of the markers, on the map (2026-12-29)

- `MapMarkers` and `MapRoute` : `labels` writes a name beside each marker, off by default. `true` takes the title of the marker, or the `name` of the item ; a function writes another. `MapMarker` takes a `label`, and a `labelOrder` to be served before the others.
- Two names never overlap on a map : a name goes to the right of its marker, or to the left, or is not shown. It comes back when the map zooms. The first items are the first served.
- **To check when upgrading :** a `label` returned by `markerProps` had no effect, and is now written beside the marker, even without `labels`.
- The name takes the click of its marker, and names it aloud when there is no `title` ; a name that is an element says nothing aloud, and the marker takes the `name` of the item. `MapMarker` used alone needs a `title` then. New helper `helpers/geo/placeLabels`. Nothing to install.

### Added - The legend of a map (2026-12-29)

- `Map` and `MapFrame` : `legend` says what the colours mean, under the map, or above or beside it with `position`. An entry shows the marker with its icon, a line for a route or a square for an area. Beside the map, it goes back under or over it on a phone. Give it from the start, `[]` when its entries are not known yet : one that comes later starts the map again. A `height` or a `maxHeight` in percent is the one of the map and its legend together.
- New component `maps/MapLegend`, the same legend anywhere in the page. New text `components.map.legend`, in French and in English.
- `MetricLegend` : an entry takes its own `marker`, or a drawing with `mark`. The legends you have do not change, unless an entry already carries a field of that name.

### Added - A row of cards that scrolls (2026-12-29)

- New component `layouts/Carousel` : a row of cards of any kind, wider than its frame. A finger, a trackpad or two buttons scroll it, and it stops at the edge of a card. The buttons are hidden from a finger. A button goes on by as many whole cards as are seen.
- `title` and `action` above the row, or `label` for a name that is only read aloud ; `itemWidth` and `gap` for the cards ; `showButtons={ false }` without the buttons. When every card fits, there is no button and no fade.
- It never moves by itself, the Tab key brings into view each card that holds a link or a button, and a screen reader hears a list, in a region that has the name of `title` or `label`.
- New texts in `components.carousel`, in French and in English. New helper `helpers/gestures/pagePlace`, where such a row goes for its next page. `useScrollFade` takes a `tolerance`. Nothing to install.

### Fixed - `wrap` alone did nothing (2026-12-29)

- `Flex`, `Layout`, `ItemsLayout` and `SortableFlex` : `wrap` alone, as their documentation writes it, did nothing ; only `wrap="wrap"` did. **To check when upgrading :** a row that asked for it now wraps.

### Fixed - A menu imported alone (2026-12-29)

- `display/ui/navigation/Collapse` could not be imported before the other parts of a menu : « Cannot access 'Collapse' before initialization ».

### Fixed - The line of a label left out of a `PieChart` (2026-12-29)

- `PieChart` : in a box so narrow that a label is left out, its leader line was still drawn, and led to nothing. It is left out too.

## [0.79.0] — 2026-12-29

**Two images compared, and a PIN that takes a whole code.** `ImageCompare` puts two images one over the other, with a handle between them. `InputPin` takes the code a phone fills in, a pasted code and one typed over another. The link back to a list keeps its last query in a built application, the labels around a `PieChart` are no longer cut, the days of a `Scheduler` follow the language, and a calendar opened from a `BottomSheet` no longer closes it.

**To check when upgrading :**

- `InputPin` : with `name`, a form receives the whole code in one field. It received one digit for each box : if your server puts them together, stop doing so.
- `InputPin` : `onComplete` is called once, at the end of the code. When only the first digit is corrected, it now comes once the field is left or Enter is pressed.
- `PreviousPathProvider` : with a `basePath`, `previousUrl` and `trail` no longer start with it. If you take it away yourself, stop doing so.
- `PieChart` : the leader lines are shorter, and the circle may be smaller on a narrow chart. `arcLinkLabelsDiagonalLength` and `arcLinkLabelsStraightLength` give the lines you want.
- `PieChart` : with a `margin` that gives `left` or `right`, the names too long are shortened. Give more room to have them whole.
- `BottomSheet` : if you replaced it because a calendar closed it, you can put it back.
- Nothing to install.

### Fixed - The labels cut at the edge of a `PieChart` (2026-12-29)

- `PieChart` : on a narrow chart, the labels on the sides were cut at the edge. The circle now makes room for each label where it stands, and a name still too long is shortened, with its value whole after it, or left out without the room for both. The circle keeps at least 70 % of the size it had, more in a very narrow box. A label at the top or at the bottom takes no room on the sides.
- The leader lines are shorter : 10 and 12 px, in place of 16 and 24. `arcLinkLabelsDiagonalLength` and `arcLinkLabelsStraightLength` give the ones you want.
- A part of a circle, with `startAngle` and `endAngle`, makes room for its labels too. And once the legend of nivo has hidden an arc, the room is counted again.
- With a `margin` that gives `left` or `right`, the circle keeps its size : the names too long are shortened, or left out without the room for a few letters. They were cut at the edge.

### Fixed - The errors of `PieChart` and `ChordChart` in the console (2026-12-29)

- The labels around these two charts wrote one error each in the console when the page was opened, and kept the color of the text around the chart. They now take the one of the theme, and follow it when it changes.

### Fixed - The days of a `Scheduler` once the language has changed (2026-12-29)

- `Scheduler` : without `weekStartsOn`, a change of language moved the names of the days in the month, and not the days : from English to French, the Sunday was under « Monday » until another month was opened. The week now starts on the first day of the new language at once, in the month, the week and the timeline.
- `useScheduler` : the language is the one of the `LangProvider`. `getViewWindow` takes it as `lang`.

### Fixed - The week of a `Scheduler` where the clocks change at midnight (2026-12-29)

- `Scheduler` : in Egypt, in Chile or in Lebanon, the clocks change at midnight. In the week and the agenda, the events of the days after the change were not drawn, and an event of the month could be one day too early. Nothing changes in the other countries, Europe and North America among them.
- New helper `helpers/date/addDays`, the start of the day that comes some days after another.

### Fixed - A part of the page that arrives after the language has changed (2026-12-29)

- `useI18n`, `useLocale`, `useLang`, `useDateFormat`, `useNumberFormat` and `Delta` : when a page is sent in several parts, in another language than the one the reader has chosen, a part that came late wrote a hydration error and was drawn again from nothing. It is now read as the server wrote it, then put in the language of the reader at once.
- `Navigation`, `RailSidebar` and what reads `useNavigation` : the same goes for their entries, when the menu itself comes late.
- Nothing changes for a reader who has the language of the server, and nothing to change in your code.

### Fixed - The query of the page that was left, once the application is built (2026-12-29)

- `PreviousPathProvider` : in a built application, a list paged, searched or filtered after it was opened was remembered without its last query. The link of `BackLink smart` and the trail then led to the list as it was opened. It was only seen in production : `next dev` hid it.
- `PreviousPathProvider` : in an application with a `basePath`, the page that was left was remembered with it. `BackLink smart` never found its list, and a link made of the trail had the `basePath` twice. `previousUrl` and `trail` are now written without it, as `Link` takes them. If you take it away yourself, stop doing so.
- `PreviousPathProvider` : after a link to an anchor of the page, `#details`, the next link was read as a return, and cut the trail.
- `PreviousPathProvider` : placed in a layout a link leads to, and not in the root one, the first use of the browser's back button did not cut the trail.
- `PreviousPathProvider` : a link followed while the page of a return was still loading was read as this return, and cut the trail.
- `Link`, `LinkButton` and the items of a `Dock` : with `trailingSlash` or a `basePath`, a click on the link of the open page loaded it again. It does nothing, as without them.
- `BackLink` : with the `trailingSlash` of Next, `smart` never found its list, for `/articles` is shown as `/articles/`. The final slash no longer counts.
- No `Suspense` to add around the provider or in the pages.

### Added - Two images compared (2026-12-29)

- New component `images/ImageCompare` : two images one over the other, `before` and `after`, and a handle that uncovers one or the other. It is dragged with the mouse or the finger, and moved with the arrows, `Home` and `End`. A finger that goes across the way of the handle still scrolls the page, and two fingers zoom it.
- `orientation="vertical"` for a handle that goes up and down, `showLabels` to write « Before » and « After » in the corners, `label` in each image for other words, and `value` with `onChange` for a page that leads it.
- New texts in `components.imageCompare`, in French and in English. Nothing to install.

### Fixed - A whole code in the boxes of a PIN (2026-12-29)

- `InputPin` : a code that arrived whole in a box, as a phone may fill it in from a message, left only its last digit. It now goes in all the boxes, over another code too, and `onComplete` is called once.
- `InputPin` : a code typed over another skipped the digits that were the same, and called `onComplete` at each digit, with a mix of the two codes. Typed from the first box, the new code is now said once, at its end. A single digit corrected further on still calls it at once.
- `InputPin` : with `value`, a digit erased in the middle moved the next ones by one box. And a page that empties the code in `onComplete` now empties the boxes, and puts the focus back in the first.
- `InputPin` : a page slow to give `value` back no longer makes a digit typed quickly disappear, and one key too many after the last digit changes nothing.
- `InputPin` : when only the first digit is corrected, `onComplete` waits for the field to be left, or for Enter : another code may be coming. In a form with a button, Enter sends the form, and `onComplete` is not called.
- `InputPin` : disabled while the page checks the code, the field lost the focus. It takes it back once it is enabled again, in the first box, unless the reader went elsewhere.
- `InputPin` : without a `value`, the number of boxes follows `length` when it changes.
- `InputPin` : `readOnly` lets nothing change the code. The Backspace key and a paste did.
- `InputPin` : `name` sends the whole code to a form, in one piece, where it sent one digit for each box.
- `InputPin` : a pasted code with a separator lost its last digits. `123-456` is now read `123456`. A part of a code goes on from the box it is pasted in.
- `InputPin` : on a phone, a `password` that only takes digits opens the keyboard of the digits, and a `pattern` that takes letters opens the one of the letters. `inputMode` chooses it.
- `InputPin` : a screen reader hears the `label` with the boxes, and the error as soon as it comes. The `label` is shown with `useFieldset` too, where it was left out. `aria-label` names the boxes when there is no `label`.
- `InputPin` : `value={ null }` empties the boxes, where it wrote « null ». An `id` is given to the first box only.

### Fixed - What is opened from a `BottomSheet` (2026-12-29)

- `BottomSheet` : a tap in a calendar or a list opened from the sheet closed both, and the choice was lost. Only the backdrop closes the sheet now.
- `BottomSheet` : the Escape key did nothing once something in the sheet had the focus. It closes what is opened from the sheet first, then the sheet.
- `BottomSheet` : a file field whose choice was cancelled closed the sheet.

### Fixed - One group in bold in the menu of the sidebar (2026-12-29)

- `Sidebar`, `Navigation` and the menus made of them : with `/me` in a group and `/me/customers` in another, both groups were in bold at `/me/customers`. Only the group of the active entry is.

## [0.78.0] — 2026-12-29

**Links that lead where they say.** The links, the footnotes, the lists and the images of a Markdown text are repaired, on a page and in a PDF, and the PDF viewer follows the links of a document. A
code block takes the background you give it. The menu of the sidebar tells a screen reader which page is open.

**To check when upgrading :**

- `Markdown` : a link without `linkColor` is now underlined. `linkHover` puts it back as it was.
- `Markdown` : a `codeBgColor` that did nothing until now applies, and so does the text colour given with it. Look at your code blocks if you give one.
- `Markdown` : the headings have an `id`, `user-content-…`. With several texts in a page that have the same headings, give each its `headingPrefix`.
- `Sidebar` : the entry of the open page carries `aria-current`. Nothing to do, unless your own CSS styles that attribute.
- `Map` : if your own CSS colours the buttons of the zoom, look at it again.
- Nothing to install.

### Changed - The number of pages of a document (2026-12-29)

- The text `components.document.pages` reads « Pages: 3 » in place of « 3 page(s) », in French too.

### Fixed - The open page in the menu of the sidebar, for a screen reader (2026-12-29)

- `Sidebar`, `Navigation` and the menus made of them : the entry of the open page carries `aria-current="page"`, so a screen reader says which one it is. Until now only its colour did. An entry the open page is under, `/orders` at `/orders/12`, carries `aria-current="true"`, and so does a closed group that holds the page. The look does not change, with your own `activeClassName` neither.
- With the keyboard, the entry of the open page shows that it has the focus. Nothing showed it.
- `LinkTabs`, `Link`, `LinkButton` and the menus : with `trailingSlash` in Next, `/orders/` is the page of `/orders`.

### Fixed - The buttons of a map on a dark theme (2026-12-29)

- `Map` : the buttons of the zoom, the compass and the full screen are dark on a dark theme. They stayed white.

### Fixed - The links inside a document, in the PDF viewer (2026-12-29)

- `PdfViewer` : a link to another page of the document, those of a table of contents for example, went back to the first page. It now shows the place it leads to in its page, or the top of the page when it gives no place or when the page is turned.

### Fixed - The links to a heading in a PDF (2026-12-29)

- `PdfMarkdown` and `MarkdownDocument` : a link to a heading, `[go](#a-heading)`, leads there. It led nowhere. A place of your own template (`<View id="total">`) still works, whatever the headings of the text.
- Known limit : the page is always the right one, but a heading inside a list or a quote, or a `PdfMarkdown` put low in a page, is reached above its place. `@react-pdf/renderer` counts the height from the block around it.
- `headingPrefix` of `PdfMarkdown` is for several texts in a document that have the same headings.

### Fixed - The links and the footnotes of a Markdown (2026-12-29)

- `Markdown`, and the preview of `TextAreaMarkdown` and `I18nTextAreaMarkdown` : the number of a footnote leads to its text, and the arrow back to the number. They led nowhere. Two texts of a page
  may have the same notes.
- A link to a heading, `[go](#a-heading)`, leads there : each heading has the name GitHub gives it, as `user-content-a-heading`. `headingPrefix` is for several texts in a page that have the same
  headings. A place named in HTML (`<h2 id="part">`, `<a name="part">`) works too.
- The place stops 6rem below the top, for a bar fixed there. `--markdown-scroll-margin` changes it.
- In a list whose items are apart, the text of an item went under its number or its bullet. It is now beside it.
- A link without `linkColor` is underlined. It looked like the text until the mouse was over it. `linkHover` puts it back as it was.
- The title of a link, `[text](address "title")`, is shown on hover.
- The texts of the footnotes are read at `components.markdown` (`footnotes`, `backToReference`), in French and in English. They were in English only.

### Fixed - Lists, images and forms in a Markdown (2026-12-29)

- `Markdown` : a list that starts at 3 shows 3. It showed 1.
- A task has its box only, without a bullet beside it.
- An image keeps its title, and the size given in HTML (`width="160"`, `width="50%"`).
- The fields of a form that is cleaned leave nothing. Since 0.77.0, they left an empty box, or their text.

### Fixed - The background and the lines of a code block (2026-12-29)

- `Markdown` and `MockupCodeBlock` : the code kept the colour of the page, whatever the background. It now takes the one you give : `codeBgColor="bg-primary text-primary-content"`.
- `codeBgColor` of `Markdown` did nothing without `mockup`. It now replaces the background of the code theme, whose colours stay. `CodeBlock` has `bgColor` for the same use.
- With `mockup`, the blank lines inside the code are kept.
- An empty block showed the word « undefined ». It is now empty.

## [0.77.0] — 2026-12-29

**Safer with what somebody else wrote.** A Markdown text can no longer act in the page of its reader, nor make a server read its own files for a PDF. The cookies stay on `https`, and a browser that
keeps nothing no longer stops the page.

**To check when upgrading :**

- `Markdown` : a text that counts on `class`, `style`, an `iframe` or a form shows differently. If the text is your own, give your `rehypePlugins`, `[ rehypeRaw ]` for example.
- If you already give `rehypePlugins` to `Markdown`, they replace the cleaning. For a text somebody else wrote, add `rehype-sanitize` after `rehype-raw`.
- `PdfMarkdown` and `MarkdownDocument`, on a server : the images no longer show, except `data:` ones. Give `resolveImage` and allow the addresses you trust. In a browser, nothing changes.
- `InputUrl` : its button is disabled for an address that is not in `http` or `https`.
- The cookies are `Secure` on an `https` page. If your own code also writes one of them, write it `Secure` too.
- `rehype-sanitize` comes with the library : nothing to install.

### Security - The HTML of a Markdown is cleaned (2026-12-29)

- `Markdown`, and the preview of `TextAreaMarkdown` and `I18nTextAreaMarkdown` : the HTML written in a text ran in the page. A text somebody else wrote could act in the name of its reader. Scripts,
  frames, forms, `class` and `style` are now removed. The simple HTML stays : `<details>`, `<sub>`, `<kbd>`, images, tables.
- For a text of your own that needs more, give your own `rehypePlugins`, `[ rehypeRaw ]` for example. Never for a text somebody else wrote.
- An image whose address does not start with `/` no longer stops the page in development.
- New dependency : `rehype-sanitize`.

### Security - The images of a Markdown in a PDF made on a server (2026-12-29)

- `PdfMarkdown` and `MarkdownDocument` : on a server, the engine read any address a text gave for an image, a file of the server included. Only the images the text holds itself (`data:`) are drawn
  there, and the others leave their alternative text.
- `resolveImage` is new : it is given the address of an image and answers the one to read, or `null`. In a browser, without it, nothing changes.
- A link leads to `http`, `https`, `mailto`, `tel` or a place of the document. Any other is a text.

### Security - The button of `InputUrl` opens web addresses only (2026-12-29)

- It opened any text written `something://`. It is now disabled unless the address is in `http` or `https`, without a user name in it.
- `helpers/net/openableAddress` is new : the web address a typed text leads to, or `null`.

### Fixed - A browser that keeps nothing (2026-12-29)

- When the storage of the browser is blocked or full, `writeStorage`, `removeStorage`, `useVersionCheck` and the script of the theme no longer throw. `LangProvider` writes as the page opens, so the
  whole page could fail. What cannot be kept may have no effect, the choice of a theme for example.
- `getThemeScript` and `getLangScript` : an option that holds `</script>` no longer closes the script. `helpers/toScriptLiteral` is new, for a script of your own.
- `clearCache` : its documentation says that it checks nothing, and that any visitor can call it once a client component does.

### Fixed - The links of a Markdown to another site open in a new tab (2026-12-29)

- `Markdown` asked for it, but the link did not pass it on. A link without a domain (`/home`, `#top`) stays in the same tab.

### Security - The cookies are `Secure` on an `https` page (2026-12-29)

- `setCookie` and `removeCookie`, and so every cookie of the library : on an `https` page, the browser no longer sends them to an `http` address. On an `http` page, nothing changes.
- A cookie already there becomes `Secure` the next time it is written.
- An `http` page cannot read, replace or remove a `Secure` cookie of the same host. If you go from `https://localhost` to `http://localhost`, clear the cookies of the site.

## [0.76.1] — 2026-12-29

**The names of a `CheckMatrix`, readable on a phone.** In a narrow frame, the name of a row takes the whole line and its boxes go under it.

**To check when upgrading :**

- Nothing to set. A wide `CheckMatrix` does not change.
- In a narrow frame, a row is taller than before : look at the pages where it counts.
- `CheckMatrix` needs a parent that has a width of its own. In a flex row, give it `flex-1`. In a parent that fits its content (`w-fit`), give the parent a width.
- No dependency to add.

### Fixed - The names of a `CheckMatrix` in a narrow frame (2026-12-29)

- `CheckMatrix` : on a phone, the boxes took the whole line. The name of a row had no width left, and its `adornment` stood over the first boxes. The name now takes the line, and its
  boxes go under it, still under their headings.
- The width of the component decides, not the one of the screen : below 24rem up to two columns, 32rem up to four, 42rem beyond. Above, nothing changes, and there is nothing to set.
- When the columns do not all fit, they scroll sideways and the name stays in place.
- The component needs a parent that has a width of its own. In one that fits its content (`w-fit`, or a flex row where it does not grow), it has none.

## [0.76.0] — 2026-12-28

**A clearer way back to no choice.** In the window that picks a row of a long collection, « nobody » is no longer a row that looks like an error : it is a button at the bottom, there only when
there is a choice to undo.

**To check when upgrading :**

- `PagedPickerModal` with `clearLabel` : give `value` too. Without it, the button does not show, and the choice cannot be undone from the window.
- The text of `clearLabel` now names a button. « Nobody » still reads well, « Remove the member » says more.
- `clearIcon` takes a component, `clearIcon={ MdUndo }`, not an element.
- Without `clearLabel`, nothing changes. `OptionPickerModal` does not change.
- No dependency to add.

### Changed - The way back to no choice, in the footer of the window (2026-12-28)

- `PagedPickerModal` : `clearLabel` is now a button in the footer, beside the one that closes. It was a row above the list, drawn as the chosen one while nothing was chosen : with a red
  `primary`, it read as an error.
- The button shows only while `value` holds a row. If you give `clearLabel` without `value`, it no longer shows : give both.
- `clearIcon` is new : the icon of that button, a component. `MdRemoveCircleOutline` by default.

## [0.75.0] — 2026-12-28

**A main menu that folds into icons.** For an application with many pages : open on a computer, in icons on a tablet, a drawer on a phone. And the menu of a phone now works with the keyboard
and a screen reader, in every application.

**To check when upgrading :**

- Nothing to do to keep your menu : `rail` is off by default. The fix of the `Drawer` comes to every application : while the menu of a phone is open, the page behind it cannot be reached.
- For the new menu, `rail` on `Dashboard`, or `ui.dashboard.rail` in the configuration. Beside the page, it starts at `md`, and no more at `lg`, unless you give `breakpoint`.
- Put `getSidebarScript` in the `<head>`, with the same `storageKey`, `breakpoint` and `wide` as `rail`. Without it, the menu may change width while the page loads.
- Add the `storageKey` to `versionCheck.keepLocal`. Without it, the choice of the reader is lost at every new version.
- `Dashboard` goes in a layout, not in a page : drawn again at every page, the menu cannot slide its mark.
- With `rail`, the widths of `ui.sidebar.className` count in the drawer only : use `--sidebar-width` and `--rail-width`. `ui.version.className` is not read.
- A `Logo` of your own is drawn twice in the page : the `id`s of its SVG come from `useId`, or its gradients may be lost.
- If you replace the texts of `components`, `railSidebar` is new : `collapse`, `expand`, `home`, `label`, `version`. Without it, the English words are used.
- No dependency to add.

### Added - A side menu that folds into icons (2026-12-28)

- `Dashboard` : `rail` draws a new side menu, `RailSidebar`, in place of the `Sidebar`. Open on a wide screen, in icons on a tablet, a drawer on a phone, and as the reader last left it with
  `storageKey`. Without `rail`, nothing changes.
- Folded, a group opens its pages in a panel beside its icon, with the mouse, a tap or the keyboard. A page shows its name, a count stays on its icon, an entry with no icon has its first letter.
- `active` marks the open page : `notch`, joined to the page, `pill` or `line`. The mark slides to the page chosen, unless the reader asked for less motion.
- A screen reader hears every name in the folded menu, and which group holds the open page. The marks have an outline for the high contrast mode of the system.
- `toggle` puts the button that folds in the `footer` or on the `edge`, `wide` sets the width where the menu is open by default, `onVersion` makes a button of the version.
- Two logos : `ui.logo.compact` holds the small images, or `Logo` is your own component, given `compact`.
- `getSidebarScript` is new : in the `<head>`, it gives the menu its width before the first paint.
- The widths and the colours are CSS variables : `--sidebar-width`, `--rail-width`, `--rail-page`, `--rail-active`, the last one drawn from `primary` towards the text for it to be read. The words are read at `components.railSidebar`, in French and in English.

### Fixed - The side menu of a phone, with the keyboard and a screen reader (2026-12-28)

- `Drawer`, and so `Dashboard` : opening the menu left the focus in the page behind it, and `Escape` did nothing. The focus now goes into the menu, the page behind is out of reach, `Escape`
  closes, and the focus goes back to the button. A magnified page on a computer has the same menu.
- What closes it, beside the menu, is a real button while it is open. The hidden checkbox behind it is no longer reached by the keyboard.

### Added - One group of the menu open at a time (2026-12-28)

- `NavigationProvider` : `exclusive`, or `navigationExclusive` on `ApplicationProviders`. Opening a group closes its neighbours, not the group it is in. Off by default.
- `Navbar` : `hideTitleFrom` takes the title out of the bar from `md`, `lg` or `xl` up, where the logo of the side menu says it already. Shown everywhere by default.

## [0.74.0] — 2026-12-28

**Tabs that fit a phone.** Below a chosen width, link tabs fold into one button and a list, from the bottom of the screen or from a side. And the mouse works again in the sheets and the
sidebar of a device that also has a touch screen.

**To check when upgrading :**

- `LinkTabs` never folds by itself. For a bar that does, use `ResponsiveLinkTabs` in its place : the props are the same, and it folds below `sm` by default.
- `ResponsiveLinkTabs` with `paramName` asks for a `Suspense` above it, as `LinkTabs` does.
- `BottomSheet` : nothing to change in your code. If you worked around the clicks of the mouse it cancelled, the workaround can go.
- `BottomSheet` : a sheet taller than the screen now scrolls as a whole. If yours holds a list with its own height and its own scroll, check that you do not get two scrollbars.
- `LinkTabs` with `paramName` no longer sends the page back to the top. If you listed its parameter in `scrollReset.ignore` for that, you can take it out.
- If you replace the texts of `components`, `linkTabs` is new : `title`, `change`, `close`. Without it, the English words are used.
- No dependency to add.

### Fixed - Tabs by parameter keep the page where it is (2026-12-28)

- `LinkTabs` with `paramName` : in a `Dashboard`, a click on a tab sent the page back to the top. The page stays now, as the documentation says, and so it does for the tabs of a group.
- `Dropdown` : an item with an `href` takes `scroll={ false }`, as a `next/link` does.
- `helpers/routes/inPlaceNavigation` : `markLinkInPlace` is new. Given to the `onClick` of a link, it keeps the page where it is.

### Added - Tabs that fold into a button on a narrow screen (2026-12-28)

- `ResponsiveLinkTabs` is new, beside `LinkTabs` and with the same props. Below `compactBelow` (`sm` by default, `false` for never), a button names the open page, with its icon
  and its figure, and opens the list of them all, each group under its title.
- `placement` is the side the list comes from : `bottom` (by default, on two columns), `start` or `end` (on one), or one by width : `{ xs : 'bottom' , md : 'end' }`.
- The list closes once the page has changed. With `pendingIndicator`, the chosen row shows that it is waiting. It closes too when the screen widens and the tabs are back.
  By parameter, choosing a row does not move the page.
- `title` and `buttonClassName` set the title of the list and the looks of the button. The words are read at `components.linkTabs`, in French and in English.

### Fixed - The mouse on a device that also has a touch screen (2026-12-28)

- `BottomSheet`, `Sidebar` : a click of the mouse on a link or a button was cancelled when the browser supports touch, the close button included. The mouse, the finger and the
  keyboard now all work, and a drag that starts on a link still does not open it. The swipe that closes keeps its thresholds.
- `Sidebar` : only the travel to the left counts for the swipe that closes. A drag far to the right that came back a little at the end could close it.
- `BottomSheet` : a sheet taller than the screen scrolls. Its end was cut, on a phone held sideways for instance. Pulled down while it is scrolled, it goes back up instead of closing.
- `hooks/useSwipeToClose` is new : the swipe the two share. `helpers/gestures/ignoreDragClick` cancels the click that ends a drag, and no other.

## [0.73.0] — 2026-12-27

**Images that arrive softly.** An icon or a photo can fade in once its file is there, without a loader on every row of a list, and one line turns every fade off.

**To check when upgrading :**

- `fade` is off by default : without it, an icon or a photo is drawn as before.
- For a list of photos, `fade` on `Picture`, or `imageFade` on `LinkCard`, takes the place of the loader : no need for `showLoading={ false }` beside it.
- To turn the fades off in a whole application : `:root { --image-fade : 0ms ; }`, or `<html style={ imageFade( 0 ) }>`. The other animations keep their own setting, `reducedMotion` on
  `ApplicationProviders`.
- A `fallback` of `IconDrawing` or `IconTile` stands in the box of the drawing : give an icon `size-full` to fill it. The one of `Picture` is unchanged : shown when there is no
  address, not when the file is missing.
- The loader of a `Picture` stops when its file is missing : the browser then shows the alternative text, or its broken image.
- No dependency to add, no new text to translate.

### Added - A fade when an icon or a photo arrives (2026-12-27)

- `IconDrawing`, `IconTile`, `Picture` : `fade` shows the image softly once its file is there, in 200 ms, without a loader and without moving anything. Off by default. An
  image the browser already has shows at once, and so does every image for a reader who asked for less motion. `InitialsAvatar` takes `fade` too, and `LinkCard` `imageFade`.
- `IconDrawing`, `IconTile` : `fallback` is shown in the same box when the file cannot be read, never while it is awaited. It works without `fade`.
- The CSS variable `--image-fade` sets the duration, for an application or a part of a page : `:root { --image-fade : 0ms ; }` turns every fade off.
  `themes/helpers/imageFade` writes it as a style : `<html style={ imageFade( 0 ) }>`.
- `FilterBar`, `FilterOption`, `FilterChip`, `OptionFilterPicker`, `ChecklistPanel`, `MenuFilterPanel` : `iconProps` is passed to the icons of the data, with `fade` and `fallback`.
- `IconDrawing` still runs without `'use client'` when neither option is given.

### Fixed - A loader that never stopped on a missing photo (2026-12-27)

- `Picture` : the loader goes away when the file cannot be read. It used to turn forever.
- `hooks/useImageArrival` is new : it tells where the loading of an image stands.

## [0.72.0] — 2026-12-27

**A map that follows the theme.** With a style for each theme, the map changes with the page, and keeps its position and what is drawn on it. The empty date fields and the counts
now speak the language of the page.

**To check when upgrading :**

- A `Map` that already receives `{ light , dark }` now draws the dark one in the dark theme. To keep it light, give it the light one alone.
- A `Map` without `attribution` shows the source credit again. If your page already carries it elsewhere, pass `attribution={ false }`.
- A layer you add to the engine yourself, without `Source` and `Layer`, goes away when the style changes : put it back on `style.load`.
- An empty date field reads `JJ/MM/AAAA` in French : a test that looks for `DD/MM/YYYY` has to change, and a `placeholder` you gave only to translate it can go.
- If you replace the texts of `components.dates`, add `letters` (`day`, `month`, `year`), or the English letters are used.
- The texts with a count you replaced still work. For real plurals, give them `{ one , other }`, and give `codes` and `readings` instead of `total` for `ScanList`.
- No dependency to add.

### Added - A map that follows the theme (2026-12-27)

- `Map` : with `mapStyle={{ light , dark }}`, the map takes the style of the theme, and changes it in place. The centre and the zoom stay, and so do the markers, the
  zones, the routes, the measures and the shapes of `MapDraw`. The pair was accepted before, but its light half was always the one drawn. With a single style,
  or outside a `ThemesProvider`, nothing changes.
- The source credit written by the engine takes the colours of the theme : it was black on white.
- `Map` with a pair starts once the page is hydrated, so that a dark page does not load the light style first.

### Fixed - The source credit missing from the maps (2026-12-27)

- `Map` : without `attribution`, the credit of the engine is shown, as documented. It was not drawn at all, and the licence of OpenStreetMap asks for it.

### Fixed - The shape an empty date field waits for, in the language of the page (2026-12-27)

- `InputDate`, `InputDateRange`, `InputDateTimePicker`, `InputDateTimeRange`, and the fields built on them : an empty field says `JJ/MM/AAAA` in French. It was
  `DD/MM/YYYY` in every language. The letters are read at `components.dates.letters` (`day`, `month`, `year`) ; without them, the English ones are used.
- `InputDateTimePicker` : a `placeholder` given by the host is used. It was ignored.
- `helpers/date/getDatePlaceholder` and `hooks/useDateLetters` are new ; `getDateTimePlaceholder` takes `letters`.

### Fixed - Real plurals in the labels of the components (2026-12-27)

- `AssignmentList`, `AssignmentEditorModal`, `OutboxList`, `ScanList` and the `maxFiles` refusal of `FileDropzone` say « 1 code » or « 2 codes », no longer « 2 code(s) ».
  Their labels are now `{ one , other }`, and a plain text still works.
- `ScanList` : `components.scanList.total` is replaced by `codes` and `readings`, one for each count. A `total` given by the host is used as before.
- `core/i18n/pluralForm` : a plain text is accepted as the form of every count. It used to give the `fallback`.

### Fixed - The title of a short group, hidden under the bar of the page (2026-12-27)

- `GroupBrowser` : from the bottom of a long group, choosing a short one brings the top of the new one back under `stickyTop`. The page stayed where it was, with the
  title behind the bar.

## [0.71.1] — 2026-12-27

**A tooltip read in full.** The one of the filter settings is no longer cut by a folding bar, and a dialog that closes no longer leaves a tooltip behind it.

**To check when upgrading :**

- Nothing to change in your code, no dependency to add, no new text to translate.
- A `Button` of your own with a `tooltip`, in a `ToolbarDisclosure`, is still cut by the fold : give it `tooltipFloat`.
- A folded `ToolbarDisclosure` is `inert` : a test, or a script, that reaches its controls has to open it first.

### Fixed - The tooltip of the filter settings, cut by a folding bar (2026-12-27)

- `FilterSettingsButton` : its tooltip floats, and starts at the edge of the button. In a `ToolbarDisclosure`, it was cut on the left, and at the bottom when the
  filters held on one line. It now waits a moment under the pointer, and does not open under a finger.
- `ToolbarDisclosure` : a folded bar is `inert`. A Tab used to stop on its hidden controls.

### Fixed - A floating tooltip left open by a dialog (2026-12-27)

- `useHoverIntent`, thus every `Tooltip` with `float` : Enter, Space and Escape no longer count as a move with the keyboard. A dialog closed with one of them gives
  the focus back to its button, whose tooltip stayed open. A Tab and the arrows open it as before.

## [0.71.0] — 2026-12-27

**A row that reads well on a phone.** The row of `LinkCard` takes a second shape under 640 px, with its title, its image and its actions still written once.

**To check when upgrading :**

- `narrow` is off by default : a `LinkCard` without it renders exactly as before.
- With `narrow`, an amount that `right` already shows and that you also give as `end` needs `max-sm:hidden` in `right`, or it shows twice.
- `thumbClassName` takes a size (`size-14`). Anything else is written with `max-sm:`, or it reaches the wide row too.
- A `Logo`, or a `ThemedImage` with `preload`, is now fetched as soon as the page starts when it has no `dark` image. `preload={ false }` puts it back.
- No dependency to add, no new text to translate.

### Added - A second shape for the row of `LinkCard` (2026-12-27)

- `LinkCard` : `narrow` gives a row (`display="flex"`) a second shape under `sm`, off by default. A small square `thumb` beside the title and its `subtitle`,
  then `middle` across the whole width, then a last line with `start` on the left and `end` on the right. `thumbClassName` sets the size of the thumbnail.
- The title, the link, the image and `right` stay in the page once, and CSS moves them : `right` comes down after `end`, and no action is written twice.
  `left`, `before`, `after` and what is laid over the image are hidden there, and `accentColor` runs along the left edge of the card.
- From `sm`, on the cards and without `narrow`, nothing changes.

### Fixed - `preload` on `ThemedImage` (2026-12-26)

- `ThemedImage` : `preload` reached no image. It now does, and a `Logo` alone is asked for as soon as the page starts. Beside `dark`, it stays without effect :
  both images would be fetched, and only one is shown.

## [0.70.0] — 2026-12-26

**Maps that measure, and two areas to share out.** A distance or an area is read on the map and handed to the code, a drawing can be undone, and `SplitView` puts
a separator to move between two areas.

**To check when upgrading :**

- `MapDraw` : pulling a handle of a circle or of a rectangle now changes its size, and no longer its form. Those already saved with an odd form stay as they are.
- A locale of your own needs `undo` and `redo` in `components.map.draw` if you turn `undoable` on, `components.map.measure` for `MapMeasure` and
  `components.splitView` for `SplitView`. They are in English otherwise.
- The new props of `MapDraw` are off by default. No dependency to add.

### Added - Measuring on a map (2026-12-26)

- `MapMeasure` (`components/maps`) : a ruler in a corner of the map. Each click adds a point and the distance, or the area, follows. A point is dragged to move
  it. The distance is as the crow flies, an area comes with its perimeter, and gives no figure when its sides cross. `onChange` hands over the figures and the
  points. Nothing to install.
- `helpers/geo` : `measureDistance`, `measureArea`, `measureShape` and `measurePerimeter` (a `GeoShape`, a `Place` or a GeoJSON `Feature`) and `isCrossed`. They
  measure on the ellipsoid of GPS, not on a ball.
- `helpers/numbers` : `formatDistance` (m, km) and `formatArea` (m², ha, km²).
- Labels : `components.map.measure`, in French and in English.

### Added - The area of a drawn shape (2026-12-26)

- `MapDraw` : `showArea`, off by default, writes the area of each shape in its middle. It follows while the shape is drawn, moved or resized.

### Added - « Undo » and « Redo » on a map (2026-12-26)

- `MapDraw` : `undoable`, off by default, adds two buttons to the toolbar. They take back, and put back, a corner, a shape, a move or a deletion ; `onChange`
  follows.
- `MapMeasure` : the same two buttons, for a point added, moved or removed.
- Keys, once the map was clicked : ⌘Z and ⇧⌘Z on a Mac, Ctrl+Z and Ctrl+Y (or Ctrl+Shift+Z) elsewhere. A text field keeps its own.
- Labels to add for an application that writes its own : `undo` and `redo`, in `components.map.draw` and in `components.map.measure`. They are in English otherwise.

### Added - Two scenarios in the showcase (2026-12-26)

- E-commerce, « Order tracking » : an order in two parcels at four moments, their journal, the map, another delivery day, a cancellation that can be undone, a
  problem reported with photos, and the proof of delivery. The checkout leads to it.
- Human resources, a new section, « Leave requests » : an employee asks, by halves of days and without the public holidays of France, a manager accepts or
  refuses, and the team shares one planning.

### Added - Two areas and a separator to move (2026-12-26)

- `SplitView` (`components/panels`) : `start` and `end`, side by side or one above the other (`orientation`), with a separator dragged with a mouse or a finger,
  or moved with the arrows. A double click gives the first size back. `minStart` and `minEnd` keep both areas usable. Under `breakpoint` (`md`) they follow each
  other, without a separator. Nothing to install.
- `collapsible`, off by default, folds the first area, which slides out ; `animate={ false }` folds it at once, as does a device that asks for less motion.
  `storageKey`, off by default, keeps the size on the device.
- `helpers/gestures/splitSize` : the size of the first area, once both least sizes are kept.
- Labels : `components.splitView`, in French and in English.
- Showcase : three examples on the « Panels » page, and the invoice scenario, whose preview can be widened. A guide : `wiki/components/panels`.
- `SplitPanel` does not change.

### Added - A logo for a dark theme while the application loads (2026-12-26)

- `SplashScreen` : `logoDark`, shown instead of `logo` on a dark theme, from the first paint where the page runs `getThemeScript`. Only the logo on show is
  downloaded. Without it, `logo` serves both themes, as before. `ApplicationProviders` takes it in `splashScreen`.

### Fixed - Circles and rectangles in `MapDraw` (2026-12-26)

- A circle given in `defaultValue`, or any shape written with more than nine decimals, did not appear : the drawing engine refused it without a word.
- Pulling a handle of a circle or of a rectangle deformed it, and what was saved was no longer what was seen : a circle kept its old radius. Both now change
  size and keep their form.

## [0.69.0] — 2026-12-26

**Quieter fields, and a choice for the Escape key.** The browser no longer offers under a field what was typed in another form, and the reader chooses whether
Escape closes the open window or leaves full screen.

**To check when upgrading :**

- A field where people give their own details (name, address, sign-in name) now has to say so, with `autoComplete="name"`, `"street-address"` or `"username"` :
  without it, the browser offers nothing.
- An `autoComplete="off"` written by hand is no longer needed on an `Input` of another type than `email`, `password` or `tel`.
- `EscapeLockToggle` reads its texts at `components.escapeLock` : a locale of your own needs its `label` and its `helper`, in English otherwise.
- Two applications served from one origin share the choice of the Escape key, unless each names its `fullscreenStorageKey`.

### Added - Escape in full screen, a choice of the reader (2026-12-26)

- `EscapeLockToggle` (`components/checkboxes`) : a switch for the settings of an application. On, Escape closes the open window and full screen stays ; off, the
  browser leaves full screen. It renders nothing where the browser cannot do it (Safari, Firefox).
- `FullscreenProvider` : keeps that choice on the device, under `storageKey`, and it applies at once, in full screen too. `lockEscape` becomes the value of a
  device that has not chosen : an application that changes nothing behaves as before.
- `useFullscreen` : `lockEscape`, `setLockEscape` and `canLockEscape`.
- `ApplicationProviders` : `fullscreenStorageKey`.
- Labels : `components.escapeLock` (`label`, `helper`), in French and in English.

### Changed - Fields no longer offer what was typed elsewhere (2026-12-26)

- `Input`, and the fields made of it (`InputCounter`, `InputPercentage`, `InputCurrency`, `InputHexColor`, `I18nInput`, `InputModal`…) : `autoComplete` is `'off'`
  by default. `'on'` or a token (`'name'`, `'username'`…) gives the suggestions back, `null` writes no attribute, as before. The types `email`, `password` and
  `tel` are left to the browser.
- `InputPassword` : `autoComplete`, none by default, and the same whether the password is shown or hidden.
- `CropFields`, `DualRangeInput`, `OptionFilterPicker`, `Pagination`, `PdfSearch` and `PdfToolbar` : off too.

## [0.68.1] — 2026-12-26

**Scroll bars that keep quiet.** A thin bar of the colour of the text, on a light theme as on a dark one, and hidden where a component asks for it.

**To check when upgrading :**

- An application gets the new bars by `themes/base.css`, with nothing to change. One that wrote its own colours for them keeps them.
- A strip that hides its bar with `[scrollbar-width:none]` now really hides it : see that something else says it goes on, `useScrollFade` for one.
- No locale key to add, no dependency to add.

### Fixed - the scroll bars (2026-12-26)

- `themes/base.css` : a bar was black on a black track, heavy on a light theme and nearly invisible on a dark one. The track is transparent, and the thumb takes
  the colour of the text, stronger while the pointer is on the area.
- `themes/base.css` : the rule passed over every class, so a component that hides its bar with `[scrollbar-width:none]` still showed it : the shortcuts of
  `Calendar`, `MediaGallery`, and the strips of an application. It is in a layer now, and any class wins over it.
- `GroupBrowser` : the bar of the list no longer covers the counts, and the list fades at the top or at the bottom, where it goes on.
- `Breadcrumbs` : no bar under the trail, the fade says there is more.

### Added - a vertical fade (2026-12-26)

- `useScrollFade( ref , { axis : 'y' } )` : the same fade for a list that scrolls up and down. `scrollFadeMask` takes `axis` too.

### Changed - development packages (2026-12-26)

- `@vis.gl/react-maplibre` goes back to 8.1.3 : 8.2.0 depends on a package still in alpha. What the library asks of an application does not change.

## [0.68.0] — 2026-12-26

**Nothing lost by mistake, and long pages by groups.** The browser asks before an unsaved form is left, a toast can take back what was just done, and
`GroupBrowser` puts a list of groups beside its content. A trail too long for its place fades where it goes on.

**To check when upgrading :**

- `FormModal` and `AssignmentEditorModal` now make the browser ask before the page is reloaded or closed, while something is not saved. An application that
  already does it around them can drop its own code ; `leaveWarning={ false }` turns it off.
- Two groups of locale keys to add for an application that writes its own : `components.groupBrowser` (`label`, `back`) and `components.toast` (`undo`). Without
  them, these words are in English.
- No dependency to add.

### Added - asking before the page is left (2026-12-26)

- `useLeaveWarning( active )` : while something would be lost, the browser asks before
  the page is reloaded or closed. Moves inside the application ask nothing, and iOS
  rarely asks.
- `FormModal` : asks the same way while it is `dirty` or `saving`, and so does
  `AssignmentEditorModal`. **On by default** : `leaveWarning={ false }` leaves the page
  alone.

### Added - a strip that fades where it goes on (2026-12-26)

- `useScrollFade( ref )` : a strip that scrolls sideways fades on the side where more of
  it is hidden, and on that side only. `scrollFadeMask` is the function under it.
- `Breadcrumbs` : a trail too long for its place fades instead of cutting a page in two.

### Changed - the shortcuts of the calendar (2026-12-26)

- `Calendar` : on a phone, the row of shortcuts fades only where there is more to see. It
  faded on both sides at all times, over the first shortcut too.

### Added - a page by groups (2026-12-26)

- `GroupBrowser` : a list of groups on one side, the content of the chosen one beside it ;
  on a phone, one after the other, with a way back. Sections with a title, an icon and a
  count per group, `align` for the side, `breakpoint`, `searching` for a search that
  crosses the groups, `fill` for a dialog.
- Labels : `components.groupBrowser` (`label`, `back`), in French and in English.

### Added - a button in a toast, and « Undo » (2026-12-26)

- `useToast` : `toast( message , level , { action : { label , onAction } } )` shows a
  button beside the close cross. One press closes the message and runs the action, once.
  Such a message shows for 8 seconds, and its time stops while the pointer or the focus is
  on it.
- `useToast` : `delay` in the options of one message, over the one of the hook. `0` keeps
  it until it is closed.
- `useUndo` : `undoable( message , onUndo )` says what was just done, with an « Undo »
  button and ⌘Z on a Mac, Ctrl+Z elsewhere : the last message first, then the one before.
  In a text field, the shortcut stays the one of the field.
- `Alert` : `action`, a button before the close cross, which `option` replaces.
- Label : `components.toast.undo`, in French and in English.

### Changed - development packages (2026-12-26)

- `@vis.gl/react-maplibre` 8.2.0, `terra-draw` 1.42.0, `@biomejs/biome` 2.6.12. What the
  library asks of an application does not change.

## [0.67.0] — 2026-12-26

**Forms with several subjects, figures in columns, rights in a table.** A framed zone for each subject of a form, `Stats` in as many columns as asked, and check
boxes in rows and columns. An error about a file has an icon.

**To check when upgrading :**

- No locale key to add, no dependency to add.
- Look at the errors under `FileDropzone`, `UploadQueue`, `PhotoCapture` and `AudioRecorder` : each has an icon before it. An application that puts its own in
  `error` would show two.

### Added - a zone of a form (2026-12-26)

- New component `components/layouts/FormZone` : a frame with a header (an icon, a title, a short detail, a switch or a button at its end), then the fields of
  one subject. Without a field, only the header is drawn. A screen reader announces the title with the fields.

### Added - the figures in columns (2026-12-26)

- `Stats` : `columns` sets how many blocks there are on a line, for every width or by breakpoint : `{ xs : 1 , sm : 2 , xl : 4 }`. The band takes the whole
  width, with a divider between the columns and between the lines.

### Added - check boxes in rows and columns (2026-12-26)

- New component `components/checkboxes/CheckMatrix` : who may do what, a row for each holder and a column for each right. It ticks nothing by itself :
  `onToggle` receives the row, the column and the state asked for. A row may wait (`busy`), a box may be out of reach (`isDisabled`).

### Changed - an icon before the errors of the files (2026-12-26)

- `FileDropzone`, `UploadQueue`, `PhotoCapture` and `AudioRecorder` : an icon stands before each error, a refused file included. The colour was its only sign.
  A very long file name is cut where it has to be.

## [0.66.2] — 2026-12-26

**The flags of the languages, and the long paths of the upload queue.** A language is under the flag of its country, and the state of a file stays in sight.

**To check when upgrading :**

- No locale key to add, no dependency to add.
- `Flag` : where `lang` is given the code of a **country**, give it to `country`. `lang="gb"` now draws a globe.
- `FlagMenu` with `orientation="vertical"` is now a column : look at the room it has.
- Run `bun audit` : the refreshed packages are not in this one, an application refreshes them in its own lockfile.

### Fixed - the flag of a language (2026-12-26)

- `Flag` : a language is shown under the flag of its country. `sv` gave El Salvador and `ar` Argentina ; `da`, `ja` or `zh` gave nothing. `LangDropDown` and
  `FlagMenu` follow. A language without a flag gets a globe.
- `Flag` takes `country`, for the flag of a country. **`lang` no longer takes one** : `lang="br"` is Breton, `country="br"` is Brazil.
- New helper `helpers/i18n/languageFlag` : the flag of a language, or `null`.
- `FlagMenu` : `orientation="vertical"` sets the flags in a column, under the label. They stayed in a row.

### Fixed - the state of a file with a long path (2026-12-26)

- `UploadQueue` : the path of a folder no longer pushes the state of the file out of sight. What does not fit goes to the next line, the reason of a refusal
  included.
- `FileDropzone` : a long path is cut where it has to be.

### Security - indirect dependencies (2026-12-26)

- `domutils`, `es-toolkit`, `hast-util-raw`, `parse5` and `terser` are refreshed in the lockfile of this repository : no high alert is left in `bun audit`. The
  package does not carry that file : an application refreshes its own.

## [0.66.1] — 2026-12-26

**The colours of the calendar.** An event with a CSS colour of its own has it in every view of the `Scheduler`, the month included.

**To check when upgrading :**

- No locale key to add, no dependency to add.
- Look at the month, and at the all-day band of the week and the day : the events with a CSS colour of their own have a background again.

### Fixed - a free colour lost to a received style (2026-12-26)

- `Scheduler` : an event with a CSS colour of its own has its background and its rule in the month view, and in the all-day band of the week and the day. The
  place it was given in the grid erased them.
- `SchedulerEvent`, `Sparkline` and `TrackerBlock` : a `style` is added to the colour, in place of replacing it. It still wins on the same property.

## [0.66.0] — 2026-12-26

**Icons that come from the data.** An icon chosen by the user is drawn on its colour, in black or white : in a list, on a map, in the filters. A free colour no
longer makes a text hard to read.

**To check when upgrading :**

- No locale key to add, no dependency to add.
- Look at the `Scheduler` whose events have a CSS colour of their own : the text is now the one of the theme, on a stronger background.
- Look at the `LabelBadge` with a custom CSS colour : the text may turn black in `solid`, and is darker or lighter than the colour in `soft` and `outline`. To
  keep your own, give `textColor` and `labelTextColor`.
- An icon served by another domain has to allow the reading (CORS), or nothing is drawn.

### Added - icons that come from the data (2026-12-26)

- New component `components/icons/IconTile` : an icon given by its address (SVG, PNG or WebP), in black or white on a shape of a colour. Seven shapes, five
  sizes. Without an icon, a dot of the colour takes the same space, and the names of a list stay aligned ; `plain` keeps the drawing alone.
- New component `components/icons/IconDrawing` : the drawing alone, painted in the colour of the text. An SVG is never inserted in the page : it runs no code.
  A file of another origin has to allow the reading (CORS).
- New helper `helpers/colors/iconInkOn` : black or white for a drawing on a colour, where `readableOn` answers for a text.
- `MapMarker` and `MapMarkerList` : `iconSrc`, the address of the icon to draw in place of `Icon`.
- `FilterBar`, `OptionFilterPicker`, `ChecklistPanel` and `MenuFilterPanel` : an option takes `iconSrc`, the address of its icon, drawn on its `color` in
  place of the dot. Its chip shows it too. `FilterOption` and `FilterChip` take it directly.
- The showcase has a page about icons.

### Fixed - text that stays readable on a free colour (2026-12-26)

- `LabelBadge` with a custom CSS colour : in `solid`, the text is black or white after its background, in place of always white. In `soft` and `outline`, it is
  the text of the theme with a tint of the colour, in place of the colour itself. `textColor` and `labelTextColor` still win.
- `Scheduler` : an event with a CSS colour of its own keeps the text of the theme, as one with a theme colour does ; its background is as strong as theirs.
- `InputHexColor` : the icon of the preview is black on the bright greens.
- Theme colours (`primary`, `error`…) do not change.

## [0.65.0] — 2026-12-25

**Maps with less to install.** The markers are grouped without `supercluster`, and Next serves the worker of MapLibre : nothing to copy any more. `Stats` can go
to the next line, and an empty chart can say more.

**To check when upgrading :**

- No locale key to add. An application without a map has nothing to do.
- `maplibre-gl` 6.13 or above is required, in place of 6.4.1.
- `supercluster` is no longer a peer dependency : remove it, unless your own code uses it. `cluster` reads `radius`, `maxZoom` and `minPoints` ; any other
  option of `supercluster` it was given is now ignored.
- `oihana-copy-maplibre-worker` is optional : take it out of `predev` and `prebuild`, and delete `public/maplibre/`, unless you give your own `workerUrl`.
- An application that prefixes `MAPLIBRE_WORKER_URL` with its `basePath` stops doing so : it is already there.
- Then open a page with a map, after a real build too : if the background stays empty, the worker did not load.

### Changed - the map engine's worker is served by Next (2026-12-25)

- `Map` : nothing to copy any more. Next emits the worker of MapLibre with the rest of the build, under a name that changes with the version : after an upgrade,
  a browser no longer keeps the worker of the older one.
- `oihana-copy-maplibre-worker` copies the worker alone : `maplibre-gl-shared.mjs` is empty since 6.13.
- The maps guide and the `README` no longer say that the library stays on MapLibre 5.
- The showcase's tooling : `maplibre-gl` 6.23.1, `terra-draw` 1.41.1.

### Changed - markers grouped without `supercluster` (2026-12-25)

- `MapMarkers` groups its points on its own. An application without `supercluster` no longer fails to build with « Module not found » as soon as it uses
  `MapMarkers`, even without `cluster`.
- `cluster` written as an inline object no longer groups every point again at each render.
- New helper `helpers/geo/clusterPoints`, without any dependency : it groups points for every zoom, then reads the ones of a frame.

### Added - figures that go to the next line (2026-12-24)

- `Stats` : with `wrap`, the blocks that do not fit go to the next line, in place of scrolling sideways. Off by default.

### Added - a richer empty chart (2026-12-24)

- Every chart takes `emptyProps`, as `ChartFrame` did alone : an icon, a description or a button next to the message of an empty chart.

### Fixed - the transitions of the sidebar (2026-12-24)

- `Drawer` : when the window crosses the breakpoint, a transition written in the `style` of what the sidebar holds is no longer erased.

## [0.64.1] — 2026-12-24

**Repairs for the phone.** The image of a video can be chosen in a heavy one, a video in full screen hides the page behind it, and the
controls of the navbar leave the title alone.

**To check when upgrading :**

- Nothing to install, no locale key to add, no prop to change. From 0.63.0, read the notes of 0.64.0 too.
- An element of your own put in full screen keeps its background now ; before, it was always transparent.
- An application that copied `:fullscreen` from `themes/base.css`, in place of importing the file, puts its copy in `@layer base`.

### Fixed - a video in full screen (2026-12-24)

- A video of a dialog drawn through a `Portal` can be put in full screen : the preview of `FileDropzone` and `UploadQueue`, or a `Modal` with `portal`. The page
  failed before, with « The element is not in a Document ». A `Portal` of your own takes `contentRef` for that.
- `VideoPlayer` : in full screen, the page no longer shows around a video that has not the shape of the screen, and the corners are square.
- `themes/base.css` : the transparent background of `:fullscreen` is in the `base` layer. An element with a background of its own keeps it in full screen ;
  one without stays transparent, and a plain `<video>` is on black.

### Fixed - the name of a bottom sheet (2026-12-24)

- `BottomSheet` : `ariaLabel` names the dialog for a screen reader. It was lost on the way.

### Fixed - the controls of the navbar on a phone (2026-12-24)

- `Navbar` : without a `center`, the controls take the width they need and the title is cut to the rest. With four or five of them, they covered the
  title on a narrow screen.

### Fixed - the image of a video, on a phone (2026-12-24)

- `VideoFramePicker` : with a video that is slow to move, the slider no longer runs after each instant. The nearest proposed image shows at once, and the
  video moves when the finger rests.
- A video whose decoder stops on the way is opened again at the same instant, in place of giving `unreadable` at once.

## [0.64.0] — 2026-12-24

**Choose the image that stands for a video.** `VideoFramePicker` proposes a few images of a video and reaches any other instant with a
slider ; `readVideoFrames` does the reading without a screen.

**To check when upgrading :**

- Nothing changes on the screens you have : both are new, and there is no dependency to install.
- With `VideoFramePicker`, keep the « Save » button off until `onStatus` gives `ready`.
- By an address, the server of the video must answer partial requests (`Range`), and allow the origin of the page when it is another one.
  The component shows that the video cannot be read otherwise, and gives `unreadable`.
- An application that keeps its own copy of the locale adds `videoFramePicker` to `components`. In English otherwise.

### Added - the image that stands for a video (2026-12-24)

- `VideoFramePicker` chooses an image of a video : a few proposed ones, spread over it, and a slider for any other instant. `onChange` gives
  `{ file , time , width , height }`, a JPEG of 1280 px at most, once the image is chosen and not on the way. Nothing is chosen at first ;
  `defaultValue={ { time } }` opens again at an instant.
- `onStatus` gives one of `VIDEO_FRAME_STATUS` : `loading`, `ready`, `capturing`, `unreadable`. **A « Save » button waits for `ready`** : during `capturing`, the
  image given before is not the one on the screen any more.
- `helpers/media/readVideoFrames` : several images of a video, opened once, given as they come (`onFrame`), with a `signal`.
- `helpers/images/isDarkDrawing` : whether a canvas, an image or a video shows almost nothing.
- `spokenMediaTime` takes a number of decimals for the seconds.
- The locale gains `components.videoFramePicker`. An application that keeps its own copy adds it ; in English otherwise.

### Changed - a lighter package (2026-12-24)

- `CHANGELOG.md` keeps the versions from 0.50.0 on. The older ones move, word for word, to the `changelog/` folder, one file for ten minor versions,
  in the repository and not in the npm package.

## [0.63.0] — 2026-12-24

**Cut a sound, read a photo.** `AudioTrimmer` removes the start and the end of a sound without losing quality, and the recorder and the
lists of files offer it with `trim`. The scanner reads the codes of a photo, tilted labels included. The recorder says where it stands,
the video player takes a length known in advance, and the sort of a table can be kept in the address.

**To check when upgrading :**

- To cut sounds, install the optional `mediabunny` (`bun add mediabunny`). Nothing to do otherwise.
- `trim`, `photo`, `hint` and `sheet` are off by default : no screen changes until you ask for them.
- `AudioRecorder` with `onStatus` : keep the window open while it gives `starting`, `recording` or `paused`.
- An application that keeps its own copy of the locale adds to `components` : `audioTrimmer`, `barcode.scanner.photo`, and the `trim` keys of
  `audioRecorder`, `media.dropzone` and `media.uploadQueue`. In English otherwise.

### Added - cutting a sound (2026-12-24)

- `AudioTrimmer` keeps an extract of a sound as a new file, and `AudioTrimmerModal` does it in a dialog. The whole waveform with two handles, the parts that
  go dimmed, the extract to listen to, « Start here » and « End here » where the listening is, and two fields. `onTrim` gets `{ file , start , end , duration , peaks }`.
- `helpers/audio/trimSound` : the same without a screen, for MP4, Ogg, WebM, MP3, WAV, FLAC and AAC. Nothing is encoded again, and what is cut is not in the new file.
- `trim` on `AudioRecorder`, `FileDropzone` and `UploadQueue` : a button to cut the note, or each sound of the list. A sound cut again opens from the whole one.
  In a queue, only before the file is asked to leave. Off by default.
- `helpers/audio/preloadTrimmer` fetches what cuts a sound ahead of need, for a device that goes offline.
- **They need the new optional `mediabunny`** (`bun add mediabunny`), loaded when a sound is cut. Nothing to do for an application that cuts none.
- `helpers/files/fetchFile` : what an address holds, as a file.
- `ViewerDialog` : `sheet`, for a short content. On a phone, the modal sits at the bottom of the screen with the height of its content, instead of covering it.
  Off by default ; `AudioTrimmerModal` uses it.
- The locale gains `components.audioTrimmer`, and the keys `trim`, `trimTip` and `trimFailed` in `media.dropzone` and `media.uploadQueue`, `trim` and `trimFailed` in
  `audioRecorder`. An application that keeps its own copy adds them ; in English otherwise.

### Added - a recorder that says where it stands, a video whose length is known (2026-12-24)

- `AudioRecorder` : `onStatus( status )` is called each time the recording changes, with the values of `RECORDER_STATUS`, and never at mount. A window can stay
  open while one speaks. At the end of a note, `onChange` comes first, then `idle`.
- `VideoPlayer` : `duration`, in seconds, as on `AudioPlayer`. With `preload="none"`, the length shows and the time bar works before the first play ; the length of
  the file replaces it. `VideoPlayerModal` passes it on, and `MediaViewer` gives the `duration` of an item to its video.
- `helpers/players/withKnownDuration` : the same for a player of your own.

### Changed - a sound whose length is known (2026-12-24)

- `AudioPlayer` : before the file is loaded, the keys no longer skip past the `duration` given, and a `duration` that is not a number above zero is left aside.

### Added - the codes of a photo (2026-12-24)

- `components/barcodes/engine/detectInImage` reads the codes of an image, a photo of a label or a screenshot, with the engines and the fields of the
  scanner : an empty list when there is none, a `CodeReadingError` when the reading could not be done (`noEngine`, `unreadable`).
  It looks for `PHOTO_FORMATS` by default : the formats of the camera, and the Data Matrix of the labels of carriers.
  A tilted label is straightened, to read all its codes ; a linear code is not read past 10 degrees or so otherwise.
- `helpers/barcodes/labelTilt` : how far a label is from lying straight, from the codes found on it. `helpers/images/turnWithin` : the canvas that
  holds a turned image, and the way back to its pixels.
- `BarcodeScanner` : `photo` adds a « Read a photo » button, on the video and on the screens that say why there is none (camera refused, no camera,
  no HTTPS). One code goes to `onDetect`, with `source` at `'photo'` ; several are listed, and the user chooses ; a linear code read from a small
  image is shown first, to be checked. Off by default. `InputScan` passes it on with `scannerProps={ { photo : true } }`.
- `usePhotoReading` : the same thing without the drawing. `helpers/barcodes/readingText` writes a reading as on its label, `isMatrixCode` tells the
  formats that correct their own errors.
- The locale gains `components.barcode.scanner.photo`. An application that keeps its own copy adds it ; in English otherwise.

### Added - the sort of a table, kept in the address (2026-12-24)

- `helpers/sort` : `parseSort` reads `name` or `-total`, and falls back on your default for a column the table does not have ; `formatSort` writes it ;
  `nextSort` gives the sort after a press : the same column turns around, another one opens from the largest value down, or from the smallest up when you name it.
  They work with `useShallowParam`, with `useFilterParams`, and on the server with `searchParams`.
- `TableSortHeader` : `hint` puts a pale double arrow on the columns that sort and are not the sorted one. Their width no longer changes when pressed. Off by default.

## [0.62.0] — 2026-12-24

**A start, an end, and one language.** `InputDateTimeRange` holds a start and an end to the minute, `InputDateTimeRangePicker` adds
its panel. The components no longer mix languages : the calendar, the fields, the maps and the charts read their words in your
locale, and `getLangScript` keeps a prerendered page from showing the wrong one first. The viewer says how many pages a PDF has.

**To check when upgrading :**

- `min` and `max` of `InputDateTimePicker` hold the hour too : a field bounded by `min={ start }` turns off the hours before the start.
  `onDateTime` gives `null` while the hour is half typed.
- An application that keeps its own copy of the locale adds the new texts of `components` : `breadcrumbs`, `calendar`, `chart`,
  `codeBlock`, `dashboard`, `range`, `splashScreen`, and the new keys of `barcode`, `input`, `map`, `mediaViewer` and `picker`. In English otherwise.
- A list built on `getRangeShortcuts()` or `getSingleShortcuts()` passes the labels, to be in the language of the page.
- A list of your own in `info.fields.pdf` adds `'pages'` to show the page count.

### Fixed - the last words written in English, or in French, in the components (2026-12-24)

- Read in your locale from now on, with a `path` prop to read them elsewhere. The props that already named them still win.

| Where | Read in |
|---|---|
| `InputClear`, `InputSearch`, `InputPassword`, `InputPin`, `InputUrl`, `InputEmail` with `multiple`, the « MM/YY » of `InputCardExpiry` | `components.input` |
| `ColorPicker` : the names of its tracks, of its square and of its swatches | `components.picker.color` |
| `Map` and `MapFrame` without a map, `MapGeolocate`, `MapSearch`, the unnamed stops of `MapRoute` | `components.map` |
| The charts and `BarList` without data | `components.chart` |
| `Breadcrumbs` | `components.breadcrumbs` |
| `Dashboard` and `Drawer` : opening and closing the side menu | `components.dashboard` |
| `SplashScreen` | `components.splashScreen` |

- An application that spreads `locale/components` has them already. Without them everything is in English, `MapGeolocate` and `MapSearch`
  included : their buttons were named in French in every language.
- The placeholders are visible : `InputPassword` without a `placeholder` no longer says « Password » on a page in another
  language.
- `ApplicationProviders` draws the splash screen under the language providers, so that it can read its names.

### Fixed - the copy button of a code block could not be seen on a touch screen, nor from the keyboard (2026-12-24)

- `CodeBlock` and `MockupCodeBlock` : always shown on a touch screen, where nothing hovers, and shown once it has the focus. Nothing changes
  under the mouse.
- `CodeBlock` : the button has its own background. Its words had the colour of the page, dark on the dark code until the button was hovered.

### Fixed - texts that stayed in English in the code blocks, the two editors with a preview and the range with two handles (2026-12-24)

- The copy button of `CodeBlock`, its name for a screen reader, that of `MockupCodeBlock`, and the messages of `CodeBlockWithToast` are read
  in `components.codeBlock`. The props `copyButtonText`, `copiedButtonText`, `successMessage` and `errorMessage` still win.
- The names of the two handles of `DualRange`, « Price — start » and « Price — end », are read in `components.range`. `startAriaLabel` and
  `endAriaLabel` still win.
- The preview of `TextAreaCode` and `TextAreaMarkdown`, its title, its tabs and what it shows when empty, is read in `components.input.preview`.
- Without these texts in your locale, they stay in English. `path` reads them elsewhere.
- `Range` with `range` passes every prop to `DualRange` : `startAriaLabel`, `endAriaLabel`, `minGap` and `onChangeEnd` were dropped.

### Added - `getLangScript`, no more instant of the wrong language on a prerendered page (2026-12-24)

- A page built once (`initServerI18n( { static : true } )`) is served in the default language : a reader of another one saw it for an
  instant. This startup script, in `<head>` as `getThemeScript`, hides the page until `LangProvider` has put the language, 3 seconds at most.
- It is off until you add it, and an application that reads the cookie on the server does not need it. It needs `themes/base.css`.

### Added - the viewer says how many pages a PDF has (2026-12-24)

- With `info`, « PDF · 4 pages · 1.1 MB » in the band, and a row « Pages » in the panel. Nothing when the count is not known, or is 0.
- `MediaViewerItem` has `pages`, the name `readMediaInfo` gives it. `helpers/media/fromSchema` reads it in `numberOfPages`, and `fileItem`
  passes on the one of a file not sent yet.
- `MEDIA_FIELDS.PAGES`, among the default fields of a PDF. A list of your own in `info.fields.pdf` does not change : add `'pages'` to it.
- New texts : `components.mediaViewer.fields.pages`, and `components.mediaViewer.pages`, by plural form.

### Fixed - `readPdfInfo` lost the page count when the first page could not be drawn (2026-12-24)

- It gives `{ pages , poster : undefined }`, where it rejected and `readMediaInfo` gave nothing at all.
- It still rejects for a file that cannot be read or asks for a password, for a first page that is broken, and once stopped by `signal`.

### Fixed - `LocaleProvider` gave the texts of a new language one render late (2026-12-24)

- The language and its texts now change in the same render. A component drawn again with `key={ lang }` started with the words of the
  language before, and kept them if it had put them in its state. The dates no longer change one frame ahead of the words.
- With `defaultLang` and the language of the reader different, the first render has the texts of the reader.

### Fixed - `uploadFile` sent a file of its `fields` as the text « [object Blob] » (2026-12-24)

- A `Blob` or a `File` in `fields`, alone or in a list, is now sent as a file of the form : a video can leave with its thumbnail.
- A `File` keeps its name. A `Blob` has none : browsers send it under the name `blob`.
- Texts and numbers are sent as before, `null` and `undefined` are still left out.

### Fixed - the page kept its old theme when the system changed (2026-12-23)

- With no theme chosen, a system that turned dark while the page was open left `data-theme` and `data-dark` as they were, and the components
  that read `useThemes()` drew for the dark on a light page. `ThemesProvider` now writes the attributes, and reads the colours again.
- The same for a theme chosen in another tab.
- Nothing is written when the page opens : that is still the work of the startup script.
- New helper : `prefersDark` in `themes/helpers`.

### Fixed - `InputDateTimePicker` gave 14:03 on the way to 14:30, and let the hours out of `min` and `max` (2026-12-23)

- `onDateTime` gives `null` while the hour is half typed. A day without its hour is still its midnight.
- `min` and `max` hold the hour as well as the day. The panel turns off the hours outside them, on the day of the bound.
- An hour typed outside comes back to the nearest moment when the field is left, or on Enter, never while typing. A value that comes from the
  outside is not touched until it is typed over or picked again.
- **To check** : a `min` or a `max` that carries an hour now counts. A `max` at midnight is still the whole day.
- New helpers : `clampDateTimeText` and `dateTimeBounds` in `helpers/date`, `isCompleteTime` in `helpers/time`.

### Added - `InputDateTimeRangePicker`, the panel of the start and the end (2026-12-23)

- The two fields of `InputDateTimeRange`, and a button in each that opens one panel : a tab for the start, a tab for the end, the calendar,
  the hours, and the length of the range.
- Nothing changes in the fields before « Apply ». « Cancel », Escape and a click outside leave them as they were.
- An empty range opens on the next quarter of an hour, or on the next `minuteStep` : a click on a day always gives an hour too.
- `min` and `max` bound the hours as well as the days.
- Blocked days (`disabledDates`, `disabledWeekdays`, `disabledMonths`, `disabledYears`), `strict` and `onDisabledDate` as in
  `InputDateTimePicker`. `strict` also refuses an end carried to a blocked day by its start.
- New helpers in `helpers/date` : `ceilMinutes`, and `clockDuration`, which counts three days as three days when the clocks change.

### Fixed - « Now » chooses today too in `InputDateTimePicker` (2026-12-23)

- It set the hour and kept the day : on the 28th, « Now » gave the 28th at the hour it is today. It writes both, and so does
  `InputDateTimeRangePicker` for its start.
- With no date yet, it wrote an hour alone, which is not a date. With `ampm` and no footer, it kept the old hour and changed only `AM` / `PM`.
- « Now » is off when today cannot be chosen : outside `min` and `max`, or a blocked day.
- `TimeColumns` : `onNow` receives the moment, for a host that holds a day too, and `isNowDisabled` turns the button off. Without them, it
  sets the hour as before.

### Fixed - The calendar and the hour columns spoke English in every language (2026-12-23)

- The default shortcuts of `Calendar` (« Today », « Last 7 days »…), the names of its arrows, and the names of the `MonthPicker`,
  `YearPicker` and `MonthYearPicker` grids are now read at `components.calendar`, or at another `path`.
- The titles of `TimeColumns` (« Hr », « Min », « Sec ») are read at `components.picker.time`, beside « Now ». `labels` still wins.
- `getRangeShortcuts` and `getSingleShortcuts` accept the labels by id, for a list of one's own built on the default one.

### Fixed - `TimeColumns` read a `Date` bound as midnight (2026-12-23)

- `min` and `max` accept a `Date`, a text or a `Time`. A `Date` was read as 00:00 : `min` blocked nothing, and `max` blocked every hour but
  the first. `InputTimePicker` passes them on, so it is concerned too.

### Added - `InputDateTimeRange`, a start and an end to the minute (2026-12-23)

- Two masked fields, one value : `{ start , end }`, two dates. `Date`, milliseconds and ISO texts are read ; `onChange` gives two `Date`, or
  `null` for an end that is empty.
- The start carries the range, the end changes its length. A new start takes the end along ; an end placed before the start takes the start
  back. `adjust={ false }` leaves each end alone, and an end that does not follow the start is an error.
- `duration` minutes (60) are proposed when there is no end yet ; `duration={ null }` proposes nothing.
- The value changes when a field is left, or on Enter : never on an hour half typed, never when the page opens. A text that is not complete is
  kept, with an error.
- `min` and `max` hold the hour as well as the day.
- New labels in `components.picker.dateTimeRange`.
- New helpers in `helpers/date` : `moveDateTimeRange` (the rule above), `shiftLike`, `parseDateTimeForMode` (the reverse of
  `formatDateTimeForMode`), `formatDuration` (`1 h 30 min`), `toDate`, `buildDateTime`, `buildDateTimeMask`, `splitDateTime` and
  `getDateTimePlaceholder`. The last four come out of `InputDateTimePicker`, which behaves as before.

### Fixed - `BarcodeScanner` said « Aim at a code » without its engine (2026-12-23)

- When the file of `zxing-wasm` is not served, or the network is gone, the scanner now says that its reader could not be loaded, with « Try
  again ». It filmed for ever without reading anything. A browser with its own detector was not concerned.
- « Try again », and `preloadScanner`, fetch the file again. A load that failed once was kept until the page was reloaded.
- A new status, `noEngine`, with its text in `components.barcode.scanner` : an engine that cannot start was an `error` of the camera.

## [0.61.0] — 2026-12-23

**Finding, and narrowing.** A page is found from the menu, or from anywhere with `⌘K`. `FilterBar` draws the filters of a list
from their description, and `MapMarkerList` the points of a map, all of them, for the eye and for the keyboard. A refusal
behind a Server Action is shown at last instead of being tried again.

**To check when upgrading :** the showcase has left the package, `display/Application` and the classes of its demos with it —
look at a few screens. Behind Server Actions, an action has to return `refuse( … )` for the outbox to know a refusal.

### Added - `MapMarkerList` : the points of a map, as a list (2026-12-23)

- The same `items`, `markerProps` and `onSelect` as `MapMarkers`, one row for each place : the list holds them all, even those a bubble groups
  or the frame leaves out. A row shows the colour, the icon and the title of its marker, and a second line with `description`.
- With `mapRef`, choosing a row brings the map to its point, and `zoom` says how close at least. Inside a map, in a `MapControl`, it finds the
  map by itself.
- One stop of the keyboard however long it is : the arrows, `PageUp`, `PageDown`, `Home` and `End` walk it, `Enter` chooses.
- `visible={ false }` hides it from sight until the keyboard enters it. A screen reader always finds it.
- `selected` marks the row of the place on show, and scrolls to it. Its texts are in `components.map.list`.
- The helpers behind it : `placeItems` in `helpers/geo`, `nextIndex` in `helpers/keyboard`.

### Fixed - `MapPopup` scrolled the page as it opened (2026-12-23)

- The focus still goes into the bubble, but the page stays where it is, even when the map is still on its way to the point.
- `focusAfterOpen={ false }` leaves the focus where it was. `focusFirst`, in `helpers/keyboard`, is the focus that does not scroll.

### Changed - `MapPopup` gives the keyboard back (2026-12-23)

- Closed from the keyboard, the bubble returns the focus to the marker, or to the row, it was opened from. It was lost.

### Changed - `BarcodeScanner` opens its camera with `useMediaStream` (2026-12-23)

- The same camera as `CameraCapture`, opened and closed in one place. Its props, its statuses and its texts are the same.
- A camera unplugged, or taken back by the system, while it films is now said (`noCamera`), with « Try again ». The image stayed frozen.
- Changing `formats` or `engine` no longer closes the camera ; `dedupeDelay` and `interval` no longer restart anything.
- `useBarcodeScanner`, in `components/barcodes/hooks`, is the scanner without its drawing.

### Added - `FilterBar` : the filters of a list, from their description (2026-12-23)

- The application describes its criteria, the bar draws the rest : a button for each, the panel it opens, a chip for each applied choice, « clear
  all » from two on, and, with `onHiddenChange`, the button that chooses the criteria to show.
- Eight types : `choice`, `choices`, `menu`, `remote`, `period`, `range`, `toggle`, and `custom` for a panel of the application.
- `onChange` gives only what changed, in one call : « clear all » is one step in the history. The bar writes no address and no cookie,
  `useFilterParams` does.
- An applied criterion always keeps its button and its chip, even hidden, no longer available, or with options that failed to load.
- A guide : `wiki/components/filters`.

### Changed - The panels of the filters (2026-12-23)

- `title` on `OptionFilterPicker`, `ChecklistPanel`, `RemoteFilterPicker`, `PeriodFilterPanel` and `RangeFilterPanel`, over the one of the bundle.
- `RemoteFilterPicker` gives `onSelect` the label of the chosen row, after its key.
- `AnchoredPanel` : the dropdown takes its `title` as its accessible name. It had none.

### Added - The missing pieces of a filter bar (2026-12-23)

- `FilterTrigger` : the button of a criterion. It takes the colour once applied, shows its number of choices from two on, and says whether its
  panel is open (`aria-expanded`), or whether it is pressed for a `toggle`.
- `MenuFilterPanel` : a short menu with no search, for a sort, a state or a scope, with an icon, a colour dot or a count by option.
- `useFilterFormat( path )` : the texts of the chips in the language on screen, « Since Dec 1, 2026 », « 800 – 1,200 px », « ≥ €50 ». Its words are
  `between`, `since` and `until` in `components.filter.period`. `formatPeriod` and `formatRange` are the same without React.
- `isFilterActive`, `countFilterChoices` and `countActiveFilters` : whether a criterion is applied, and how many choices narrow the list. A sort
  marked `counted : false` is left out.

### Added - `OptionFilterPicker` without its search (2026-12-23)

- `showSearch` and `searchThreshold`, as on `ChecklistPanel`, now also work in single choice : a list of three options no longer has to carry a
  search field. Nothing changes without them. For a handful of options, `MenuFilterPanel` has no search at all.

### Added - An outbox behind Server Actions (2026-12-23)

- `actionTransport( { kind : action } )` : the `send` of `OutboxProvider` for an application that calls its API from Server Actions. A network
  lost waits for the network, a kind with no action is refused.
- `refuse( { status , code , message , retryAfter } )` : what such an action **returns** when the server refuses.

### Fixed - A refusal behind a Server Action was tried ten times (2026-12-23)

- The offline guide said to throw the refusal. Of an error thrown by a Server Action the browser gets a `digest` only : the status and the
  reason were lost, and the queue tried again instead of showing the refusal. An action now returns `refuse( … )`, read by `actionTransport`.

### Fixed - Accessibility of the menu and of `Status` (2026-12-23)

- An item of the menu with no `path` is a button, no longer an `<a>` without an address : the keyboard reaches it.
- `Status` : the mark alone has the `img` role, without which its name was not read. Beside a `label` it is silent, unless `ariaLabel` is given.

### Changed - The showcase is no longer in the npm package (2026-12-23)

- `src/app`, `src/demo`, `src/@configs` and the labels of the demos are left out : 6.9 MB instead of 10.2 once installed.
- **`display/Application` is gone from the package** : it was the root of the showcase, with its own settings. Use `ApplicationProviders`.
- An application whose Tailwind reads the sources of the library no longer receives the classes written in the demos only. A class built from
  pieces in the application, and seen until now thanks to a demo, has to be written in full.

### Changed - `Range` (2026-12-23)

- The one-thumb slider has its own component, `SingleRange`, as the two-thumb one has `DualRange`. Nothing changes for `Range`.

### Added - Finding a page from anywhere (2026-12-23)

- `ui.dashboard.search : { palette : true }`, or the `search` prop of `Dashboard` : a dialog that finds a page of the menu, opened by `⌘K` on
  a Mac, by `Ctrl+K` elsewhere, and by a magnifying glass in the navbar. The same keys or `Escape` close it, and it stays shut while another
  dialog is open. Off by default ; `search : true` turns on both the field and the dialog.
- The dialog lists the menu in alphabetical order, in the language shown. Under a search the best match stays first, and the alphabet settles
  the pages that answer as well. `useNavigationSearch( { alphabetical : true } )` does the same for a field of your own.
- `Dashboard` : `recentPages={ { owner , storageKey } }` keeps the last pages opened by an account on the device, offered before a search. Only
  their addresses are kept, and a page no longer in the menu is not offered. « Clear » forgets them. Without it nothing is kept.
- `SearchPalette` : the dialog alone, for results of your own in groups. A result is a link with a `path`, an action with an `onSelect`.
  `action` puts a button facing the title of the first group.
- `Navbar` : `onSearch` draws the magnifying glass, `controls.search` hides or replaces it.
- `SearchResults` : `groups`, and results that are actions.
- `Modal` : `ariaLabel` names a modal that shows no title.
- `useApplePlatform`, `useRecentPages`, `NavigationPalette`, `NavigationSearchButton`, `searchStatus`, `sortByLabel` and `isSamePage`.

### Added - Finding a page from the menu (2026-12-23)

- `ui.dashboard.search : { menu : true }`, or the `search` prop of `Dashboard` : a field above the menu of the sidebar. From the first
  letter, the pages found take the place of the menu, each with the groups it sits under ; the arrows choose, `Enter` opens, `Escape` gives
  the menu back as it was. Off by default.
- Accents, capitals and the order of the words do not count. `keywords`, beside the labels in the `navigation` bundle or on an item, are the
  other names a page is found by.
- A page the application took out of the menu is never proposed.
- The pieces : `useNavigationSearch`, `flattenNavigation`, `rankMatches`, `toSearchWords`, `SearchResults` and `useResultKeys`.

## [0.60.0] — 2026-12-23

**Everything around a media : played, shown, prepared, made.** `VideoPlayer` and `AudioPlayer` play a file with controls
that follow the theme, a waveform and the place where it was left ; `MediaViewer` shows any file, alone or in an album,
and `MediaGallery` the photos and the videos of a product. `TextViewer` reads a text file, `MediaEmbed` a video of
another site once the reader agrees. Before a file is sent, it can be looked at, read and cropped ; files are pasted, and
whole folders dropped. A photo is taken with the camera of a computer, and a voice note recorded and drawn while one
speaks. An application without `react-pdf` or `zxing-wasm` builds again.

### Fixed - An application without `react-pdf` or `zxing-wasm` builds again (2026-12-23)

- Both are optional, yet Turbopack refused to build without them : `MediaViewer`, `MediaViewerModal`, `MediaGallery` and `PdfViewer` for the
  first — were it only to show photos —, `BarcodeScanner`, `InputScan` and `ScanListField` for the second. The viewer now says that the engine
  is missing, as it was meant to.
- The two stylesheets of `react-pdf` are loaded with it, at the first PDF, and no longer with every page that has a viewer.

### Added - A voice note (2026-12-23)

- `components/media/AudioRecorder` : a field that records a voice, with a pause, then gives it to be listened to, done again or removed. The
  waveform is drawn while one speaks ; flat for three seconds, a sentence says so. `onChange( { duration , file , peaks } )`, and with `name`
  the file goes with the form. `maxDuration` is five minutes by default.
- An MP4 when the browser records one, else an Ogg, else a WebM (`helpers/audio/recordingType`). The length is measured without the pauses.
- `hooks/useAudioRecorder` does the same without a drawing. The screen stays on, and what was said is kept when the system cuts the microphone.
- `hooks/useMediaStream` takes `background` (off), to stay open while the page is hidden.

### Added - A photo taken with the camera of a computer (2026-12-23)

- `PhotoCapture` takes `webcam` (off) : on a computer, « Take a photo » opens the camera in a dialog instead of the file chooser. A phone
  and a tablet keep the camera of their system ; `webcam="always"` opens the dialog there too.
- `components/media/CameraCapture` and `CameraCaptureModal` : the camera, a button, then take it again or keep it. Shown as in a mirror,
  the photo is not mirrored ; `mirror={ false }` turns the mirror off. A list of the cameras when there are several, `countdown`, and a sentence for each thing that can go wrong.
- `hooks/useMediaStream` : the camera or the microphone, open while it is needed, closed with the page hidden and on unmount, with a
  `status` and `retry`. `hooks/useMediaDevices` lists what can be chosen.
- `ViewerDialog` takes `fit` (off) : the modal has the height of its content, instead of always 85 % of the screen.
- `helpers/images/captureFrame` : what a video shows, as a file. `helpers/files/fileStamp` : a date for the name of a file.

### Added - Cropping an image before it is sent (2026-12-23)

- `FileDropzone`, `PhotoCapture` and `UploadQueue` take `crop` (off) : a button on each image opens `ImageCropperModal`, and the new
  file takes the place of the other one, in the form too. An object gives the props of the dialog : `crop={ { aspect : 1 } }`.
- `crop={ { required : true } }`, on `FileDropzone` and `PhotoCapture` : the dialog opens as soon as an image is chosen, one after the
  other, and an image given up is not taken.
- An image cropped again opens from the original, with its frame. In the drop zone, the rules are checked again on the cropped file.
- `useUploadQueue` : `replace( id , file )` puts another file in the place of one that has not left, and reads it again with `prepare`.
- The dialog is loaded at the first press.

### Added - ImageCropper : a part of an image, as a new file (2026-12-23)

- `components/media/ImageCropper` : a frame moved over the image, pulled by its corners and its sides, with quarter turns, a mirror,
  free or imposed proportions (`aspect`, `aspects`) and a round frame for an avatar (`round`). The original is not touched. It works
  with the arrows, and without dragging, through four fields in pixels. No dependency added.
- `components/media/ImageCropperModal` : the same in a dialog, with its buttons ; `onCrop` gets the new file and what was done, which
  opens the same frame again (`defaultValue`).
- `helpers/images/cropImage` : the same without a screen. A PNG and a WebP keep their transparency, anything else comes out as a
  JPEG, never above 16.7 million pixels, and the metadata goes.
- `helpers/images/crop/*` are the sums of the frame ; `decodeImage`, `encodeCanvas` and `imageFile` come out of `resizeImage`, which
  does the same as before.
- `components.imageCropper` : the texts, in French and in English.

### Added - Files pasted, and whole folders (2026-12-23)

- `FileDropzone` : `paste` takes a screenshot or a file pasted in the page, under the same checks as a drop. A text pasted in a
  field stays in the field. Off by default.
- `hooks/useFilePaste` : the same, for a screen of your own. A screenshot takes the date and the time as its name.
- `FileDropzone`, `useFileDrop` : `folders` takes the files of a folder dropped, those of its own folders included, 1000 at most.
  The hidden files of the system are passed over. `FileDropzone` also shows a button to choose a folder. Off by default.
- The files of a folder keep their `path`, in the list of `FileDropzone`, in the second argument of the `onDrop` of `useFileDrop`,
  and in the items of `useUploadQueue`.
- `useFileDrop` : `onReject` gives the folders refused and what could not be read, and `reading` says a folder is being read.
- `FILE_REFUSALS` has four more reasons : `folder`, `emptyFolder`, `folderLimit`, `unreadable`.
- `helpers/files/droppedItems`, `readFolders`, `pickedFolder`, `pastedFiles`, `pasteTarget`, `isHiddenPath`, `folderOf`, `compareNames`,
  `refusedFolder` and `helpers/promises/mapPool` are the parts of it.

### Changed - A folder dropped is no longer taken for a file (2026-12-23)

- `FileDropzone` refuses it with a sentence, and `useFileDrop` gives it to `onReject` : before, it reached `onChange` and `onDrop` as
  a file that could not be sent.
- `FileDropzone` opens four images at a time when it checks or shrinks them, and writes five refusals at most, then how many more.

### Added - A file known and seen before it is sent (2026-12-23)

- `helpers/media/readMediaInfo` : the length of a video or of a sound, its size, an image of it, its waveform, read on the device
  for a server that cannot open the file. What cannot be read is left out, and never stops the upload. `playable : false` when this
  browser cannot play it. `kind : 'audio'` for a WebM that holds only a sound. No dependency added.
- `helpers/pdf/readPdfInfo` : the pages of a PDF and an image of the first one, for the `pdf` option of `readMediaInfo`.
- `useUploadQueue` : `prepare` reads each file before it leaves, one at a time (`UPLOAD_STATUS.PREPARING`), and `send` finds the
  result in `item.info`. Off by default. `UploadQueue` shows the image in place of the icon, and the length.
- `FileDropzone` : the same `prepare`, for a screen without a queue ; the result is the `info` of each file.
- `UploadQueue`, `FileDropzone` : `preview={ filesViewer }` opens a file of the list in the viewer, the others beside it. Nothing is
  sent for that. Off by default ; `components/media/preview/filesViewer` is imported by the application, as it needs `react-pdf`.
- `helpers/players/toVttFile` and `srtToVtt` : `.srt` captions as WebVTT, the only format a browser reads.
- `helpers/files/fileItem`, `helpers/events/waitForEvent`, `helpers/images/canvasToFile` and `isDark` are the parts of it.
- `components.media.uploadQueue` has new texts : `status.preparing`, `preparation`, `open`, `previewFailed`, `unplayable`. A bundle of
  your own without them shows the English ones, and the name of the state.

### Added - MediaGallery : the photos and the videos of a product (2026-12-23)

- `components/media/MediaGallery` : a large image that a finger swipes, thumbnails under it or beside it (`thumbnails`), and
  `MediaViewerModal` when it is pressed. It takes the files, or the schema.org medias, of `MediaViewer`. No dependency added.
- A video plays in the viewer : pressing its poster opens it and starts it. The gallery follows the file the viewer shows.
- Narrower than 28 rem, « 3 / 8 » takes the place of the thumbnails. Past `maxThumbnails` (8), the last one says « +5 ».
- With other `items`, the file shown stays when it is still among them ; `index` and `onIndexChange` let the page choose.
- `priority` reads the first image before the others of the page. The viewer is only loaded when the pointer or the focus comes near.
- `helpers/media/fromSchema` gives every copy of an image in `copies` : the browser picks the one a thumbnail needs. The viewer
  keeps showing the largest.
- Lab : a page for it, « Gallery », and a product page among the e-commerce scenarios.

### Added - MediaEmbed : a video or a sound of YouTube, Vimeo, SoundCloud or Dailymotion (2026-12-23)

- `components/players/MediaEmbed` : your image, a button and what pressing it means. **Nothing is asked of the service before
  that** ; its player then takes the same place. `url` is the page as people share it. No dependency added.
- `consent` : left out, a sentence tells of the trackers and pressing Play agrees to them ; `true` when the banner of the site has
  the answer, `false` leaves a link to the page. It may be a function of the service, and `onConsent` tells the host.
- Pressing Play pauses the other players of the page. Starting another one puts the image back, and the position is lost.
- Dailymotion wants the number of a player, made in its Studio : without one, the address is a link.
- `services` : fewer of them, or your own. `helpers/players/embedServices` has the list, and `EMBED_ORIGINS`, what a Content
  Security Policy has to allow in `frame-src`.
- `helpers/players/readEmbed`, `embedAddress` and `parseStartTime`, `helpers/net/parseWebAddress` are the parts of it.
- `MediaViewer` : a file with a `url` in place of `src` has this player, and `embedProps` sets it. `helpers/files/mediaKind` answers
  `embed` for it (`MEDIA_KINDS.EMBED`).
- Lab : a page for it, « External media », in the « Media » menu.

### Changed - MediaViewer : the medias of an API that live on another site (2026-12-23)

- With `schema`, `nature : 'embedded'` has the player of its `embedUrl`, instead of a card without an address. For a site that is
  not known, the card has a link to its page.
- The captions of a video are read in `subtitles` too.

### Added - TextViewer : a text file in the page (2026-12-23)

- `components/documents/TextViewer` : a Markdown laid out, a CSV as a table with its first line in sight, a JSON in colours, any
  other text (log, XML, YAML…) as it is. A button goes to the plain text, another wraps the lines, another copies.
- A file somebody sent does nothing to the page : the HTML of a Markdown is left out, its images are links that load nothing, and
  its links open in another tab. A web page shows its code.
- No more than `maxBytes` (1 MB) is downloaded, and a table has no more than `maxRows` (1000) lines : what is missing is said. The
  encoding of a CSV saved by Excel and its separator are found.
- `MediaViewer` : the texts have this reader instead of a card, `textProps` sets it, ↑ ↓, Page Up / Page Down, Home and End scroll
  it without a click in it. `skipUnsupported` no longer passes over them.
- `helpers/files/mediaKind` answers `text` for them (`MEDIA_KINDS.TEXT`). `text/plain` is said of any text : the extension of the
  name then tells a Markdown or a CSV.
- `helpers/files/textFormat`, `readText`, `decodeText`, `parseCsv`, `indentJson` and `helpers/keyboard/scrollWithKey` are the parts of it.
- Lab : a page for it, « Texts », in the « Media » menu.

### Added - MediaViewer : the list of the keys, and F for the full screen (2026-12-23)

- `MediaViewer`, `MediaViewerModal` : `shortcuts` adds a button, or the « ? » key, for the keys that do something for the file shown.
  Off by default. `components/media/MediaShortcuts` and `helpers/media/viewerShortcuts` are the two parts of it.
- `ImageViewer`, `PdfViewer` : F covers the window with the viewer, and leaves it. Not when the full screen button is taken away.
- `helpers/pdf/handlePdfKey` : the keys of a PDF. `helpers/keyboard/isApplePlatform` : ⌘ or Ctrl.

### Changed - MediaViewer : one download button over a PDF (2026-12-23)

- With `actions`, the PDF reader leaves its own download button out : the one of the host is at the same place for every file.
  `pdfProps={ { toolbarProps : { showDownload : true } } }` puts it back.

### Fixed - MediaViewer : the keys of a PDF without a click in it (2026-12-23)

- + and −, R and Ctrl or ⌘ F work as soon as the viewer has the focus. Only the keys of the pages did, and Ctrl F searched the page around.

### Added - MediaViewer : schema.org medias, and what is known of a file (2026-12-23)

- `MediaViewer`, `MediaViewerModal` : `schema` reads the items as schema.org medias, by their properties and never by `@type`. An
  image shows its largest copy, else its `contentUrl` (`prefer : 'original'` inverts it) ; `addressOf` gives the addresses of a relay.
  `actions` and `onIndexChange` have the media in `item.record`.
- `info` adds a band under the file (name, caption, format, dimensions or duration, size) and a panel with the rest, opened by a
  button or the I key. `fields` chooses the rows by kind of file, `render` draws your own. Where a photo was taken is never
  shown unless asked for. Off by default.
- `components/media/MediaInfo` : the panel alone. `helpers/media/fromSchema` : a media into a file of the viewer.
  `helpers/media/mediaRows` : its facts, for a `FieldTable`. `helpers/media/fileFormat` : `JPEG`, `MOV`, `DOCX` out of a MIME type.
- `ImageViewer` : `footer`, a band under the image in place of the caption, and `aside`, a panel beside it.

### Fixed - ImageViewer, PdfViewer : the rounded corners behind the toolbar (2026-12-23)

- The background of a toolbar no longer goes over the rounded corners of the viewer, and neither does that of a band under it.

### Added - AudioPlayer : the waveform of a sound (2026-12-23)

- `AudioPlayer` : `peaks`, a list of numbers from 0 to 1, draws bars in place of the time bar, the part already heard in colour.
  A click or a drag goes there ; the keyboard and screen readers have the same slider as before. In `compact` too.
- `waveform` has the browser work the bars out when there are no `peaks` : at the first play, since it downloads the whole file,
  and up to 10 minutes of sound (`waveform={ { maxDuration : 1200 } }`). The time bar stays until then, and when it fails.
- `helpers/audio/readPeaks` : the waveform of an address or of a file. `computePeaks` and `resamplePeaks` are the two steps of it.
- `components/players/controls/MediaWaveform` : the drawing alone. `MediaTimeSlider` takes `peaks`.
- `MediaViewer` : `peaks` on a sound.

### Added - MediaViewer : one viewer for every file (2026-12-23)

- `components/media/MediaViewer` : an image, a PDF, a video or a sound, alone or mixed in an album. The `type` of the file
  chooses what shows it, else its extension ; a file nothing can show has a card, with its name and your `actions`.
  `components/media/MediaViewerModal` : the same in a dialog, in three presentations.
- In an album, ← and → always change the file, a video being played included ; J and L skip in it. In the browser's full
  screen the arrows are the video's again. The keys of the player work without a click in the file.
- One file is mounted at a time : leaving a video stops it, and nothing but the images next to the one shown is read ahead.
- The previous and next buttons are in the toolbar, around the counter, and large ones on the sides, except over a PDF.
  `navigationPosition="toolbar"` takes the large ones away.
- `skipUnsupported` passes over the files nothing can show, rather than showing their card. The indexes stay those of `items`.
- `actions` may be a function of the file shown ; `videoProps`, `audioProps` and `pdfProps` set each player.
- `helpers/files/mediaKind` : what shows a file. `helpers/files/viewableRanks` : those that have a viewer. `helpers/keyboard/albumKey` : where a key leads in an album.
- `components/modals/ViewerDialog` : the three presentations around a viewer of your own.
- `ImageViewer` : `onKeyDown`, before its own keys ; `navigationPosition` puts the previous and next buttons in the toolbar
  (`'toolbar'`), or there and on the sides (`'both'`) ; `OWN_POINTER_ATTRIBUTE` marks a part of a slide where a drag does not go to the next one.
- Lab : a page for the viewer, in the « Media » menu.

### Fixed - ImageViewer : the keys and the focus of a slide drawn by the host (2026-12-23)

- A key a slide has answered no longer changes the image too.
- A slide that goes away with the focus in it gives the focus back to the viewer, whose keys went dead.
- `autoFocus` works in a viewer mounted in a dialog that is already open.

### Added - Players : starting again where it was left, and two taps to skip (2026-12-23)

- `resumeKey`, on `VideoPlayer`, `VideoPlayerModal` and `AudioPlayer` : a name for the file, which then starts again where it was
  left on this device. It is placed there, and does not start by itself. Without a name nothing is kept, and `startTime`
  comes first.
- Nothing is kept in the first ten seconds of a file nor in the last ten. The fifty last files are kept ; `helpers/players/readPosition`
  and `writePosition` read and forget one.
- `VideoPlayer` : with a finger, two taps on the left or the right of the image go back or forward 10 seconds, and each one
  more adds 10. The first tap still shows or hides the controls at once.

### Added - AudioPlayer : a sound in the page, and one player at a time (2026-12-23)

- `components/players/AudioPlayer` : a sound with controls that follow the theme — time bar, volume, speed — a title, a
  `description`, an image (`artwork`) and your own buttons (`actions`). Driven by the keyboard like the video, and it shares
  its volume.
- `compact` : one row for a list. Nothing is asked of the server before the first play ; `duration`, when you know it, is
  shown before that. A button brings the sound back when another player muted it.
- **One player at a time** : starting a `VideoPlayer` or an `AudioPlayer` pauses the one that plays, which keeps its position.
  `exclusive={ false }` takes one out of it, and a `background` video never counts. `useMediaElement` has the same option, off by
  default.
- The controls take the colour of the text around them, instead of white.
- `helpers/players` : `createPlayback`, the turn shared by several players, and `handlePlayerKey`, the keys of a player for
  your own.
- Lab : a page for the sounds, in the « Media » menu.

### Fixed - Players : the time bar alone, and the knob of the volume (2026-12-23)

- `MediaTimeSlider` : laid out by hand, outside of a player, its arrows skip 5 seconds instead of a tenth of one.
- `MediaVolume` : on a video, the knob of the slider was white on white in a light theme. `--player-thumb` sets its colour.

### Added - VideoPlayer : in a dialog, and behind a page (2026-12-23)

- `components/players/VideoPlayerModal` : the player in a dialog — in the middle of the screen, as a side panel or over the
  whole window (`presentation`). The video is only asked for when the dialog opens, and is gone once it closes. Over the
  whole window, an iPhone keeps the controls of the player.
- `VideoPlayer` : `background`, a silent image in a loop that fills its parent. It does not start when the reader asked for
  less motion, and keeps a button to pause ; `controls={ false }` takes it away. `autoFocus` gives the player the keyboard as
  it is mounted.
- The menus of the player hold Escape : it closes the menu, and the dialog around stays open. The focus goes back to the
  button of the menu.
- `hooks/useDialogOpen( dialog )` : whether a `<dialog>` is open, for what should only exist while it is.

### Added - VideoPlayer : a video in the page (2026-12-23)

- `components/players/VideoPlayer` : a video with controls that follow the theme — time bar, sound, speed, captions, picture
  in picture, full screen — and your own buttons among them (`actions`). `src` takes an address or a list of formats,
  `tracks` the captions in WebVTT, `controls` takes some away. No dependency added.
- The controls fade while it plays, never when it is paused, a menu is open or the keyboard is on one of them. Dragging the
  time bar jumps once, when it is let go. What the browser cannot do is not drawn. A file that cannot be played says so,
  with a button to try again.
- Driven by the keyboard : Space, the arrows, J K L, M, F, C, 0 to 9, Home and End. The time slider says its time in words.
- The volume is kept on the device and shared by the players (`volumeKey` ; `null` keeps nothing).
- `components/players/controls` : the parts, to lay them out yourself on `useMediaElement` — `MediaPlayButton`,
  `MediaTimeSlider`, `MediaTime`, `MediaVolume`, `MediaRateMenu`, `MediaCaptionsMenu`, `MediaPipButton`,
  `MediaFullscreenButton` ; `MediaButton` and `MediaMenu` for your own.
- `useMediaElement` : `captions`, `caption`, `setCaption( rank )` and `toggleCaptions()`.
- `helpers/players` : `formatMediaTime` (`1:02:03`), `spokenMediaTime` (the same in words) and `playerKeyAction`.
- Lab : a page for the player, with the trailer of *Big Buck Bunny* ((c) copyright 2008, Blender Foundation /
  www.bigbuckbunny.org, CC-BY 3.0). The menu has a « Media » entry of its own, for images, videos, photos and files.

### Added - Playing a video or a sound : `useMediaElement` (2026-12-23)

- `hooks/useMediaElement( ref , { container } )` : the state of a `<video>` or an `<audio>` — position, duration, loaded
  part, volume, speed, waiting, error, full screen, picture in picture — and the actions that drive it, to draw your own
  controls. The state is read from the tag, so what it loaded before React arrived is not lost. No dependency added.
- What the browser does not allow is said, not tried : `canSetVolume` (`false` on an iPhone and an iPad), `canFullscreen`,
  `canPictureInPicture`, and `blocked` when it refuses to play without a gesture. On an iPhone, `toggleFullscreen` opens
  Apple's own full screen.
- `helpers/players/createMediaStore` : the same without React. `helpers/players/mediaErrors` : `MEDIA_ERRORS`.
- `helpers/fullscreen` : `requestFullscreen`, `exitFullscreen`, `canRequestFullscreen`, `getFullscreenElement`,
  `subscribeFullscreen`, the older Safari included. `useFullscreenElement` reads them, and behaves as before.
- `components.player` : the texts of the players, in French and in English.
- `wiki/components/players` : drawing a player, what an error does not say, the iPhone, serving the files.

## Older versions

- [0.50 to 0.59](https://github.com/BcommeBois/oihana-next-ui/blob/main/changelog/0.50-0.59.md)
- [0.40 to 0.49](https://github.com/BcommeBois/oihana-next-ui/blob/main/changelog/0.40-0.49.md)
- [0.30 to 0.39](https://github.com/BcommeBois/oihana-next-ui/blob/main/changelog/0.30-0.39.md)
- [0.20 to 0.29](https://github.com/BcommeBois/oihana-next-ui/blob/main/changelog/0.20-0.29.md)
- [0.10 to 0.19](https://github.com/BcommeBois/oihana-next-ui/blob/main/changelog/0.10-0.19.md)
- [0.1 to 0.9](https://github.com/BcommeBois/oihana-next-ui/blob/main/changelog/0.1-0.9.md)
