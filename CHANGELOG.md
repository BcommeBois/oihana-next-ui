# Oihana Next UI — Changelog

A modular Next.js UI component library built with React 19, Tailwind CSS v4 and DaisyUI v5.

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](http://keepachangelog.com/) and this project adheres to [Semantic Versioning](http://semver.org/).

## [Unreleased]

## [0.86.0] — 2027-01-02

**The reader sets the display.** With `display` on `ApplicationProviders`, each reader chooses the size of the texts, up to 200 %, the contrast, less motion, more space in the texts and, if you give one, another font. The choice stays on the device. `SettingsPanel` holds these settings, and the bar of a `Dashboard` can fold them behind a button. `wiki/accessibility` says how to turn them on, which standards apply, and where the library stands.

**To check when upgrading :**

- Nothing to install. `display`, the settings button and the theme list are off until you ask for them.
- What you see without asking : the grey texts are easier to read, the text on `primary` is white in the `oihana-ui` themes, `error` and `warning` are lighter in the dark one, and so is the outline of the focus.
- `text-muted` is now a class of `themes/base.css` : check the one you have, if you use this name.
- A dark theme of yours with a dark `primary` : give it `--display-focus`.
- `isClosingSwipe`, if you call it yourself, reads `initial` and `xy` in place of `movement`.
- With `display`, give the columns of a `GridItem` through `useScaledValue`, and read the width beside a `SplitPanel` with `useScaledBreakpoint`.
- Not there yet : a button to move an item of a sortable list or of a `Kanban` with a single press. The mouse, the finger that drags and the keyboard do it.

### Fixed - The bubble of a Tooltip (2027-01-02)

- Escape closes the bubble of every `Tooltip` and of `InputAction`, until the pointer or the focus comes back. Only the one with `float` did. New hook `useTooltipEscape`, for a `tooltip` class of yours.
- In more contrast, the pointer can move onto the bubble, which waits for it and stays, for who enlarges the screen to read. Otherwise nothing changes : the pointer goes through it. `useHoverIntent` also returns `bubbleProps` and `isReachable`.

### Fixed - The focus under a bar, and the error of the fields (2027-01-02)

- With the keyboard, what takes the focus does not stay under the bar of a `Dashboard` any more, nor under a fixed `Dock`, the header or the footer of a `Modal`, the buttons of a `Popover`, the hours or the names of `SchedulerTimeline` : what holds it scrolls. `--focus-room-top` and `--focus-room-bottom` do it for a bar of yours, and so does the new hook `useFocusRoom`.
- `Checkbox`, `Toggle` and `Radio` are read with their help or their error, and keep an `aria-describedby` of yours. So is `FileDropzone` with its error, and so are `AudioRecorder` and `PhotoCapture` with both.
- `Checkbox`, `Toggle`, `Select`, `RadioGroup`, `ChoiceTiles`, `SingleRange` and `DualRange` tell a screen reader they are wrong when they have an `error`. `ChoiceTile` takes `invalid`.
- `RadioGroup` with `useFieldset` has the role `radiogroup`, as without it.

### Added - A stronger edge for the fields (2027-01-02)

- `--field-edge`, in a theme, is the edge of the inputs, selects, text areas, checkboxes and radios. Nothing changes without it, and more contrast wins over it.

### Documentation - Accessibility : the standards, and where the library stands (2027-01-02)

- New page `wiki/accessibility/standards.md` : WCAG 2.2, EN 301 549, the RGAA and the European directive, who has to follow them, and each criterion of levels A and AA with what is done, what is missing and what is left to the application.
- `wiki/accessibility` gains how to turn the settings on, what larger texts change, how to check a page, and what was tried or not.

### Fixed - What did not fit in larger texts, and the week of `Scheduler` (2027-01-02)

- The week of `Scheduler` scrolls sideways with its day names and its all-day band, and the hours stay at the edge. On a phone, the names stayed still : an event was read under another day.
- `defaultView` of `Scheduler` and `useScheduler` takes a view by width, `{ xs : 'agenda' , md : 'week' }`, as its documentation said. It follows the screen until the reader chooses a view.
- `BarList`, from 150 % : the value goes under the name, which was gone in a narrow card.
- `Dock`, in larger texts : the names grow with the room each item has, and do not run into one another any more. Two buttons that do not fit side by side go one under the other.
- `FlagMenu` : the flags go to the next line when they do not fit.
- `LineChart` with `enableArea` : the area stops at the bottom of the chart. When the axis does not start at zero, it covered the labels.

### Fixed - The focus of the colours and of three lists (2027-01-02)

- With the keyboard, the square and the tracks of `ColorPicker` have an outline : only their thumb grew. So do the list of zooms of `ImageViewer`, the one of the cameras of `CameraCapture` and the one of the proportions of `ImageCropper`. A press with the mouse shows none, as before.

### Added - Texts easier to read, chosen by the reader (2027-01-02)

- With `display` on `ApplicationProviders`, the reader may ask for more space in the texts : 1.5 between the lines, 0.12 between the letters, 0.16 between the words, the values of WCAG 1.4.12. A code, a chart and the selectable text of a PDF keep theirs. Off until it is chosen, and `spacing : false` in `display` leaves it out.
- And for another font, when the application gives one : `display={ { font : 'var(--font-readable)' } }`. It takes the place of `--font-sans`, `--font-serif` and `--font-heading`. `themes/fonts/atkinsonHyperlegible` is one.
- `SpacingSetting` and `FontSetting` in `SettingsPanel`, and two switches under the sizes of `TextSizeDropDown`.
- `useDisplay` gives `isSpaced`, `setSpaced`, `canSpace`, `isReadable`, `setReadable` and `canChangeFont`.
- New variants in `themes/base.css` : `spaced:` for a page whose texts have more space, and `text-longer:` for these and for larger texts. The names cut on one line take two in both.
- New texts in `components.settings` : `spacing` and `font`.

### Added - Less motion, chosen by the reader (2027-01-02)

- With `display` on `ApplicationProviders`, the reader may stop what moves in the application : the transitions, the animations, the charts, the maps, the smooth scrolling, what is not of the library too. What says to wait goes on. Off until it is chosen, and apart from the contrast. `motion : false` in `display` leaves it out.
- `MotionSetting` in `SettingsPanel`, and a switch under the sizes of `TextSizeDropDown`, whose button is then named `display`. When the device asks for less motion, the switch is on and cannot be changed.
- `useDisplay` gives `isCalm`, `setCalm`, `canCalm` and `isCalmByDevice`. `usePrefersReducedMotion` and `prefersReducedMotion` hear this choice as well as the device.
- New texts : `motion` and `byDevice` in `components.settings`, `display` in `components.dropdowns.textSize`.
- With `display`, a page whose device asks for less motion stops whole, your own animations included. Without `display`, nothing changes.

### Changed - The focus and the links in more contrast (2027-01-02)

- In more contrast, the outline of the focus is black or white and 3 px wide, the one of daisyUI included, and every `link` is underlined, `link-hover` too. In normal contrast, the links do not change.
- New class `outline-focus`, as `focus-visible:outline-focus`, from `themes/base.css` : the `primary` of the theme, or the colour a theme gives in `--display-focus`.

### Fixed - The outline of the focus is seen in the dark theme (2027-01-02)

- It was at 2.71:1 on the page, for 3 asked. In `oihana-ui-dark`, it is now a lighter red, `#FF8A7E`. 🚨 A dark theme of yours with a dark `primary` needs `--display-focus` too.
- `StatTile`, `ImageViewer`, the rows of `BarList` and the events of `Scheduler` had a pale outline. It is now full, in both themes.

### Fixed - Less motion, when the device asks for it (2027-01-02)

- What still moved stops : `Status` with `bounce`, `ping` or `animate`, the cards that rise, the arrows that turn, the fold of `ToolbarDisclosure`, the bars of `CategoryBar` and of the strength of a password, the markers of a map, `PullToRefresh`, the zoom of `ImageViewer`, the smooth scrolling of the page and of the hours. The colours still fade.

### Added - A page on accessibility in the wiki (2027-01-02)

- `wiki/accessibility` : what the reader may set, the colours, the keyboard, screen readers, motion, what stays in your hands, and the known limits.

### Fixed - A button of a sheet answers a finger that slips (2027-01-01)

- In a `BottomSheet`, `Sidebar`, `RailSidebar` and any surface of `useSwipeToClose`, a press whose finger slipped by more than 3 px clicked nothing : a button, a link, or the arrow that opens a group of the side menu. A finger and a pen may now slip by 15 px. A mouse keeps its 3 px, on a touch device too.
- A swipe closes only past that distance, however fast it is : a press either clicks or closes, never both. A flick beyond it still closes.
- A swipe closes from 80 px of travel, as documented : it took 83. It also closes when the finger waits before it lets go, where nothing happened.
- New in `helpers/gestures/ignoreDragClick` : `TOUCH_DRAG_DISTANCE` and `getDragDistance`. 🚨 `isClosingSwipe` reads `initial` and `xy` of the state of `useDrag`, in place of `movement`.

### Changed - `RecentChipsBar` : a bin in the sheet of a phone (2027-01-01)

- In the list a phone opens, the button that removes an entry is a bin, over 40 px instead of 32. Its cross, at the bottom of a sheet, read as « close ». From `md` up, the chips keep their cross.

### Changed - The grids of cards follow the size of the texts (2027-01-01)

- With `display` on `ApplicationProviders` and larger texts, `Layout`, `ItemsLayout`, `SortableGrid` and `SortableFlex` take what their objects by breakpoint say of the room that is left : `{ xs : 1 , md : 2 , xl : 3 }` on a screen of 1280 px is two columns at 150 %, one at 200 %. At 100 %, or without `display`, the classes are the ones of before.
- So do `ChoiceTiles`, `RadioGroup` in a grid, `InputGeoPoint`, `ColorPicker` beside its square, the legend beside a map, `Timeline` with `responsive`, `Blockquote`, the families of `IconPickerModal`, `RecentChipsBar`, and what `PickerTrigger`, `ToolbarDisclosure`, `PdfToolbar` and `AssignmentEditorModal` leave out on a phone.
- `Grid`, `GridItem`, `Flex` and `StatBand` do not, as a server may draw them. New hook `themes/hooks/useScaledValue`, for those of yours : `<Grid cols={ useScaledValue( { xs : 1 , md : 2 } ) }>`. Under it, `themes/hooks/useRoom` and `themes/helpers/atRoom`.
- 🚨 In a `Layout`, a `GridItem` or a class such as `md:col-span-2` still looks at the screen alone, and may bring back a second column. Give its span through `useScaledValue` too.

### Fixed - The button of `ToolbarDisclosure` has its name on a phone (2027-01-01)

- Its word was hidden from screen readers too, which read a button without a name.

### Changed - A long name takes two lines in larger texts (2027-01-01)

- With `display` on `ApplicationProviders`, from 150 %, the names the library cuts on one line take two : the titles of `LinkCard` and of the audio player, the options of the filters, the rows of the pickers, of `BarList`, `CheckMatrix`, `PathTree`, `MapMarkerList` and of the files, the events of the agenda, the entries of `RailSidebar`. At 100 %, or without `display`, one line as before.
- `titleClassName` of `LinkCard` still replaces the cut, at every size.
- The planning, `CellGrid`, the badges and the chips stay on one line : their height is counted.
- The labels of `FieldTable`, the dates of `MetaDates` and the lines of a chart tooltip wrap from 150 %, instead of running out of a narrow screen. A day or an hour is never cut in two.
- The name of a resource of `SchedulerTimeline` is in full in its native tooltip, at every size.
- For a name of yours, `TRUNCATE_NAME` of `themes/typography/textOverflow`.

### Changed - Larger texts, and the page takes the layout of a smaller screen (2027-01-01)

- With `display` on `ApplicationProviders`, a page at 200 % on a screen of 1280 px has the room of one of 640 : the components of the library now present themselves that way, instead of squeezing side by side. At 100 %, or without `display`, every layout is the one of before.
- The side menu of `Dashboard` (and `Drawer`) goes behind its button, `RailSidebar` into icons. `getSidebarScript` reads the size of the texts : put it after `getDisplayScript`.
- `SplitPanel`, `SplitView`, `GroupBrowser`, `ResponsiveLinkTabs`, `PageOutline`, `PageHeader`, `Pagination`, `Masonry`, `SortableMasonry`, the calendars, the filters, the dialogs, the viewers, `SearchPalette` and the editors with a preview beside them wait for a wider screen. Give `breakpoint` and the like for 100 %. `md` is `xl` at 150 % and `2xl` at 200 %, never more than `2xl`.
- New hook `themes/hooks/useScaledBreakpoint` and helper `themes/helpers/scaleBreakpoint`, for classes by breakpoint. `useBreakpoint` and `useBreakpoints` have the option `scaled`, for a width read in JavaScript. Off by default.
- `breakpoint` of `Dashboard`, `Drawer` and `GroupBrowser`, and `hideTitleFrom` of `Navbar`, take `2xl` too.
- 🚨 Beside a `SplitPanel`, a `useBreakpoint( 'lg' )` that tells whether the panel is pinned becomes `useBreakpoint( useScaledBreakpoint( 'lg' ) )`. The classes `md:` of an application still look at the screen alone.

### Fixed - A floating panel taller than the screen can be read whole (2027-01-01)

- `Popover`, and the pickers and filters built on it : a content taller than the screen scrolls inside the panel, at every size of text, with the Apply and Cancel buttons in view. It went past the screen, out of reach.
- A side panel is never wider than the screen.

### Changed - What is in pixels follows the size of the texts (2027-01-01)

- With `display` on `ApplicationProviders`, the sizes the library counts in pixels grow with the texts they hold. At 100 %, or without `display`, every size is the one of before.
- `Scheduler` : the hours, the days, the lanes and the rails of the month grow with the texts, and dragging lands where it is drawn. `pixelsPerHour`, `pixelsPerDay`, `rowHeight` and a `height` in pixels are the values at 100 %.
- Charts : the texts, the margins, a `height` and a `maxHeight` in pixels grow up to 150 %. Past it the texts would be over each other. A CSS length (`'36rem'`, `'50vh'`) and `aspect` stay as you give them. New hook `hooks/useChartScale`, for a chart of yours.
- `CellGrid` : the cells, their bands and their texts. `cellSize` is the value at 100 %. With `fit`, the plan still opens at the zoom that shows its whole width.
- Maps : the buttons, the scale, the source credit and the width of a `MapPopup`. The names drawn by the base map do not follow.
- Floating panels open on the side where they fit at their real size, the font size set in the browser included.
- The icons of the library are in `rem`. An `iconSize` in pixels of the navigation follows too. New helper `themes/helpers/toRem`.

### Added - A text alone, larger or in more contrast (2027-01-01)

- `TextViewer` has `showTextSize`, from 75 % to 200 %, and `showContrast` : they add their buttons to its bar, and change this text alone. With the focus on it, + and − change the size, 0 gives the normal one. `displayKey` keeps the choice on the device, for every text that has this key. All three are off : without them, nothing changes.
- In the media viewer, give them in `textProps`. The keys are in the list of the shortcuts.
- `components/display/DisplayScope` does the same for any part of a page, a `Markdown` for one : a small bar above, or `DisplayTools` and `DisplayContent` where you want them. New texts at `components.displayTools`.
- The contrast is the one of the page, with the same colours. It needs `themes/base.css`, not `display` on `ApplicationProviders`.
- `helpers/keyboard/handleTextSizeKey` answers the keys + − and 0 for a text of yours.

### Added - The colours of a PDF, inverted (2027-01-01)

- `PdfToolbar` has `showInvert` : a button shows the pages and the thumbnails light on dark. In a viewer, `toolbarProps={ { showInvert : true } }`, and in the media viewer, in `pdfProps`. Off by default : without it, nothing changes.
- The hues stay : a red is a light red. The photos become negatives, so nothing inverts by itself, not even in the dark theme. What is printed or downloaded is the document as it is.
- `usePdfViewer()` gives `inverted` and `toggleInverted`, which is on the `ref` of the viewer too. New text at `components.document.invert`.

### Changed - A code has no colours in more contrast (2027-01-01)

- In more contrast, for the page or for a block, a coloured code has one ink : most of its colours were too pale to be read.

### Added - The reader chooses the contrast (2027-01-01)

- With `display` on `ApplicationProviders`, the page follows the contrast the device asks for, and the reader may choose : the one of the device, normal, or more. It goes with the light theme and the dark one. `display={ { contrast : false } }` leaves it out. Without `display`, nothing changes.
- In more contrast, the ground is white and the ink black, or nearly black and white in the dark, and the edges are seen, those of the fields included. It holds for any theme. The other colours are the ones of your theme : `themes/daisyui/oihana.css` has stronger ones for its two themes, a darker red in the light and a salmon one in the dark. For a theme of your own, add yours for `[data-theme="…"][data-display-contrast="more"]`, and for `[data-theme="…"] [data-display-contrast="more"]`, a block of the page.
- `ContrastSetting` is in the `SettingsPanel`, under the theme. `ThemeDropDown` shows the three choices under the themes.
- `useDisplay()` gives `contrast`, `contrasts`, `setContrast( contrast )` and `isContrasted`. The variant `contrasted:` adapts a page. `useThemes().colors`, read by the charts, follows. `usePrefersMoreContrast()` says what the device asks for.
- `getDisplayScript` opens the page in the right contrast. Give it the options of `display`, as before.
- Applications with their own texts : add `contrast`, `normal` and `more` to `components.settings` and to `components.dropdowns.theme` if you use them. They are in English otherwise.

### Changed - The grey texts are easier to read (2027-01-01)

- The secondary texts of the library are a little darker in the light theme, and lighter in the dark one : 4.5:1 at least on `base-100` and `base-200`, where many were at 3.6:1 or less. Two greys side by side may now be the same. The decorative icons and what is disabled do not change.
- In a calendar, the days of the other months stand out a little less from the ones of the month.
- `text-muted` : this grey, for your own texts. It comes with `themes/base.css`. An application that already has a class or a colour of this name should check which one it gets : the library's texts use it too.

### Added - The settings of a small screen, in a sheet (2027-01-01)

- `Navbar` takes `settings` (none) : under `sm`, the bar keeps the search, `right` and one button, which opens them in a sheet. In a `Dashboard` : `navbarProps={ { folded : [ 'sound' , 'theme' ] , settings : <SettingsPanel /> } }`. The other controls leave the bar there, so put in the panel what a phone needs. From `sm` up, nothing changes.
- When the width changes, the settings that are open go from the bar to the sheet, and back. There is nothing to write for it.
- The sheet gives the `SettingsPanel` its title, and closes before full screen.
- Applications with their own texts : add `components.buttons.settings` if you use it. It is in English otherwise.

### Added - A panel of settings, ready to use (2027-01-01)

- `SettingsPanel` : the sound, full screen, the theme, the size of the texts and the language, one under the other. Put it in a `BottomSheet`, a `Modal` or a page. A setting that cannot be changed is not drawn. `onClose` closes what holds it before full screen, which would cover it.
- With children, it holds those and nothing else, in your order : `ThemeSetting`, `TextSizeSetting`, `LangSetting`, `SoundSetting`, `FullscreenSetting`, and `SettingRow` for a setting of your own, with a switch or another control at the end.
- `ChoiceTiles` and `ChoiceTile` take `stacked` (off) : the icon above the name, so that two or three short names stay side by side on a phone. It follows the width of the group, not the one of the screen.
- Applications with their own texts : add `components.settings` if you use the panel. It is in English otherwise.

### Added - Settings folded behind a button, in the bar (2027-01-01)

- `Navbar` takes `folded` (empty) : the controls kept behind a settings button at the end of the bar, which unfolds them on its side. In a `Dashboard` : `navbarProps={ { folded : [ 'sound' , 'theme' ] } }`. Without it, the bar does not change. `controls.settings` hides the button, and what it unfolds, at a width of your choosing. `foldedOpen` and `onFoldedOpenChange` give their state to the application, for a sheet that shows the same settings on a small screen : when the width changes, what is open goes from one to the other.
- `ActionsReveal` : this button, for your own. It unfolds the buttons it is given, and folds them on a second press or on Escape. Folded, they are out of reach of the keyboard. Its state is its own, unless it is given `open`.
- `TextSizeDropDown` : a button that opens the sizes of the texts. `Navbar` shows it with `controls={ { text : true } }`. Nothing is drawn without `display` on `ApplicationProviders`.
- Applications with their own texts : add `components.buttons.settings`, `components.buttons.actions` and `components.dropdowns.textSize` if you use them. They are in English otherwise.

### Added - The reader chooses the size of the texts (2027-01-01)

- `ApplicationProviders` takes `display` (off) : the texts of the whole application, and the spaces around them, at 100, 125, 150 or 200 %. `display={ { defaultText , levels , storageKey } }` changes the sizes offered, from 100 to 200, the first one, and where the choice is kept. A new version of the application keeps it.
- `useDisplay()` gives `text`, `levels`, `setText( size )`, `reset()` and `scale`. `TextSizeDropDown` is a control ready to use. `scale` is for what is in pixels, like the height of a chart, which does not follow by itself.
- `getDisplayScript( options )`, in `<head>` with the one of the theme : the page opens at the right size. Give it the options of `display`.
- The size set in the browser still counts. From `text-2xl`, the titles grow less than the texts, and a bigger title stays bigger. An application with its own sizes of text keeps them.
- Variants `text-large:` (from 150 %) and `text-larger:` (200 %) adapt a page : `grid-cols-3 text-large:grid-cols-1`. `md:` and the other breakpoints do not see the size of the texts, a container query does.

### Added - Go back to the theme of the system (2027-01-01)

- `useThemes()` gives `theme`, which is `'light'`, `'dark'` or `'system'`, and `setTheme( theme )`. `'system'` forgets the choice, and the page follows the device again. `isDark` and `toggleIsDark` do not change, nor does what is stored.
- `ThemeDropDown` : a button that opens three choices, the theme of the device, light and dark. `ThemeButton` stays as it is, and goes from light to dark in one press.
- `Navbar` takes `themeMenu` (off) : this list in place of the button. In a `Dashboard` : `navbarProps={ { themeMenu : true } }`.
- Applications with their own texts : add `components.dropdowns.theme` if you use the list. It is in English otherwise.
- `getThemeScript` takes `storageKey`, for an application that gives one to `ThemesProvider`. The script always read `theme` : the page could open in the wrong theme.

### Fixed - Contrast of the `oihana-ui` themes (2027-01-01)

- The text on `primary` is white in both themes : 4.6:1, in place of 4.0:1. The red is the same.
- In `oihana-ui-dark`, `error` is lighter (`#E17F87`) and its text is dark, `warning` is a little lighter (`#D38972`). Both reach 4.5:1 as text on `base-100`, and under their own text.

## [0.85.0] — 2027-01-01

**Choose among a few answers, all seen at once.** `ChoiceTiles` shows each answer in a tile with its icon, its name and its sentence, for one answer or several. `ChoiceTile` is one of these tiles alone.

**To check when upgrading :**

- Titles of fields : in a narrow field that is in a row, a single word of 16 letters or more now wraps. The field is no longer widened by it.
- Nothing to install, and nothing else changes for what you already use.

### Added - Choose among a few answers in tiles (2027-01-01)

- `ChoiceTiles` : a question whose answers are seen all at once, each one in a tile with its icon, its name and its sentence. One answer, or several with `multiple` ; a value that is in no option is kept. One, two or three `columns`, always one on a phone, or a grid of your own with `gridClassName`, given without `columns`.
- `ChoiceTile` : one of these tiles alone, a real radio or checkbox drawn as a card. Nothing moves when it is chosen. It has the height of its content, 48 px at least. Put inside another element, it fills it with `className="h-full"`. `className` also changes its corners and its ground.
- In a `FormZone`, name the group with `aria-label` : the title is already written above.

### Fixed - Title of a field (2027-01-01)

- A single word of 16 letters or more, alone in the title of a narrow field, no longer widens the field when it is in a row. It wraps.

## [0.84.0] — 2026-12-31

**Take a picture of the page, and draw on it.** `FileDropzone` can capture the page without its dialog, then the picture is cropped, annotated and kept. `ImageAnnotator` draws on any image : arrows, texts, shapes, a pen, a highlighter, stamps, and areas to hide that are gone from the file. Both are off by default in the drop zone.

**To check when upgrading :**

- To use `screenCapture` : a site that sends `Permissions-Policy: display-capture=()` has to allow it, with `display-capture=(self)`. With a Content Security Policy, `img-src` needs `blob:`.
- To hide something private with `ImageAnnotator` : keep the file only. `annotations` with the original shows it again.
- Applications with their own texts, or in another language : add `components.imageAnnotator`, and the new ones of `components.media.dropzone` (`annotate…` and `capture…`). They are in English otherwise.
- Nothing to install, and nothing changes for what you already use.

### Fixed - `ImageCropper` on a photo that declares another size (2026-12-31)

- A few JPEG declare in their EXIF a size that is not the one of their pixels. The frame was then cut elsewhere in the file, without a word. The size is now read from the pixels.

### Added - Annotate an image (2026-12-31)

- `ImageAnnotator` and `ImageAnnotatorModal` : an arrow, a text, a shape, a pen, a highlighter, a stamp (✓ ✕ ? ! or a number) or an area to hide on an image, with a zoom, undo and redo. They give a new file, and what was drawn as plain data to open it again. No new dependency.
- What is hidden is gone from the file, and its squares are drawn at random : they say nothing of what was under them. Keep the file only, not the original, for something private.
- `FileDropzone` takes `annotate` (off) : a button on each image of its list, and one after a capture of the page, before it is kept.
- `ImageCropperModal` takes `next`, the words of a second button : `onCrop` then gets `next : true`, for another step.
- `annotateImage( file , annotations )` draws them without a screen, and `cropImage` takes `paint`, to draw over the image.
- `ViewerDialog` takes `locked` : neither Escape nor a press beside it closes it.
- Applications with their own texts : add `components.imageAnnotator`, and `annotate`, `annotateTip` and `annotateFailed` to `components.media.dropzone`. They are in English otherwise.

### Added - Capture the page (2026-12-31)

- `FileDropzone` takes `screenCapture` (off) : a button that takes a picture of the page. The dialog the zone is in is not in the picture, and keeps what was typed. The picture opens over the whole page before it is taken, to be cropped, kept or given up. Chrome, Edge, Safari and Firefox on a computer.
- `useScreenCapture` does it for a screen of your own, and `canCaptureScreen()` says whether the browser can, without asking anything.
- `ImageCropperModal` takes `agree`, the words of its button.
- In Chrome and Edge, a site that sends `Permissions-Policy: display-capture=()` forbids it. With a Content Security Policy, the picture needs `blob:` in `img-src`.
- Applications with their own texts : add `capture`, `captureCheck`, `captureKeep` and `captureFailed` to `components.media.dropzone`. They are in English otherwise.

## [0.83.0] — 2026-12-31

**Choose an icon, and move things with the keyboard.** `IconPickerModal` shows the icons of `react-icons`, with a search and twenty themes. `SortableTree` is moved with the keyboard, and every movable component tells a screen reader where the item goes, in the language of the page. In the Markdown editor, one Ctrl+Z takes an image out, and a redo brings it back.

**To check when upgrading :**

- Movable components and `Kanban` : what a screen reader hears has changed. Look at your tests that read it, and give `getItemLabel` if your items have no `label`, `name` or `title`.
- `SortableTree` : Left and Right move by one level at each press, and `onCollapsedChange` is called when a row is dropped in a folded folder. If you draw your rows without `SortableTreeItem`, add `data-tree-row` and `data-tree-grip` to them.
- `OptionPickerModal` : with a mouse, the focus is in the search at the opening. Look at your tests that start from the close button.
- Titles of fields with a `badge` : when the field is narrow, the badge goes under the title.
- Applications with their own texts, or in another language : add `components.iconPicker`, and the new ones of `components.sortable`. They are in English otherwise.
- Nothing to install.

### Added - A window to choose an icon (2026-12-31)

- `IconPickerModal` : the icons of `react-icons`, with a search, twenty themes beside them (home, transport, food…) and the icon chosen in large at the bottom. On a phone, the themes come first.
- `families` says which families are proposed, each with its `import( 'react-icons/lu' )`. A family is loaded when it is looked at ; one that is not in the list is not in your application. Beyond three families, a button unfolds them under the search, with a `description` for each.
- `onSelect` receives `{ family , name , src , svg }`. Keep `src` or `svg` : `src` goes as it is to `IconDrawing` and `IconTile`, without `react-icons`.
- When a family draws its icons both solid and in outline (Material, Tabler, Heroicons…), each drawing shows once, with a choice of the two. The other cuts are not proposed : `Thin`, `Light`, `Bold` and `Duotone` of Phosphor, `Sharp` of Ionicons, `Mini` of Heroicons, `TwoTone` of Ant Design.
- The search takes common French words on a French page. `keywords` adds yours, `themes` replaces the themes, `clearLabel` adds a button that takes the icon away.
- The icons of a family have their own licence, which may ask you to name its author.

### Fixed - The search of a list, a short text and the badge of a title (2026-12-31)

- `OptionPickerModal` : with a mouse, the search has the focus when the window opens. It was the close button. On a touch screen, nothing changes : the keyboard would cover the options.
- `ReadMore` : a short text that is `defaultOpen` no longer moves what is under it when a page drawn by the server gets ready. It needs a browser with scroll-driven animations (Chrome, Edge, Safari 26) ; another one keeps the old behavior.
- Title of a field : in a narrow field, a `badge` goes under the title. It went out of the field. A long word beside a star or a badge no longer makes the field wider either.

### Fixed - Redo after an image in the Markdown editor (2026-12-31)

- Redo brings back an image that Ctrl+Z has taken out, when several were put together, or when words were typed while it was sent. It brought back the first one only, or none. It follows the keys, not the menu of the browser.

### Fixed - Four small defects of display (2026-12-31)

- `ReadMore` : a short text no longer moves what is under it when a page drawn by the server gets ready. It kept the room of a button it does not have.
- `PieChart` with `renderer="canvas"` and a line color of yours (`nivoProps.arcLinkLabelsColor`) : an arc without the room for its label has no line either, as in SVG. A color with `modifiers` needs a browser that has the relative colors of CSS ; the line stays in another.
- Title of a field : a word of 16 letters or more wraps beside a badge too, not only beside a star. It pushed the badge out of the field.
- `PageOutline` : on a slow page with `scroll-behavior : smooth`, it waits half a second without a move, not a tenth, before it says that the page has stopped. The title of the address could end a little too high.

### Added - The movable components speak the language of the page (2026-12-31)

- `SortableList`, `SortableGrid`, `SortableFlex`, `SortableMasonry`, `SortableTable` and `Kanban` : a screen reader hears the name of the item and its place, « Item dropped : Comet, position 3 of 5 », with the column in `Kanban` and `SortableMasonry`. It heard English with internal ids, « Draggable item 42 was dropped over droppable target 42 ». The text that explains the keys is translated too.
- `getItemLabel` gives the name of an item. By default it is its `label`, its `name` or its `title`, else its text.
- The texts are in `components.sortable`, `path` reads them elsewhere.

### Fixed - `SortableTree` with the keyboard (2026-12-31)

- Up and Down move a row by one row, Left and Right by one level, on the spot. Right took two presses for a level, and Left could send the row several rows away.
- The focus stays on the handle while the row moves, and a click on a handle gives it the focus. A line that showed where the row goes made React draw the row again.
- A place refused by `canNest` keeps the row lifted. A row dropped in a folded folder unfolds it, and `onCollapsedChange` is called.
- A row of your own, that calls `useSortable` without `SortableTreeItem`, needs `data-tree-row={ id }`, and `data-tree-grip={ id }` on what has the focus, to keep the keyboard.
- A screen reader hears each place in the language of the page : « hooks, after index.js, in src, level 2 ». `getItemLabel` gives the name of a node.

### Fixed - Ctrl+Z after an image in the Markdown editor (2026-12-31)

- One Ctrl+Z takes the image out. It brought back the text that held its place while it was sent, and a second one was needed. The words typed meanwhile stay.

## [0.82.1] — 2026-12-30

**The Markdown editor, corrected.** Its buttons leave the lists, the titles, the tables and the blocks of code as they are, and an image goes in its own language.

**To check when upgrading :**

- `MarkdownToolbar` used beside a plain `TextArea` : give it `keys` if your field runs Ctrl+B, Ctrl+I and Ctrl+K itself.
- Nothing to install.

### Fixed - The buttons and the images of the Markdown editor (2026-12-30)

- Bold, italic and link on a whole line leave its mark alone : a list stays a list, a title a title.
- Bold and italic take the marks off from inside a phrase, and no longer only when all of it is selected.
- Numbers, bullets and tasks leave the other paragraphs and the code of an item in it. Code inside an item stays in it too.
- Nothing is written in a block of code, and a table stays a table : bold goes in each of its cells.
- In `I18nTextAreaMarkdown`, an image goes in the language it was added in, even when another is shown. `writeElsewhere` does the same for a field of yours that shows one text of several.
- An image is written even when some words of the text that holds its place were changed meanwhile.
- `MarkdownToolbar` beside a plain `TextArea` no longer names keys that do nothing. With `keys`, it does.

## [0.82.0] — 2026-12-30

**Markdown, read and written.** `Markdown` draws the alerts of GitHub, captions under the images and images that open, and takes drawings of your own beside those of the library. `TextAreaMarkdown` has a bar of buttons and takes an image that is pasted or dropped. `ReadMore` cuts a long text, `SkipLinks` takes the keyboard to the content, and the title of every field is tied to it.

**To check when upgrading :**

- `Dashboard` : two links at the start of the page, for the Tab key. If your application has its own, remove it, or turn ours off with `skipLinks : false` in `ui.dashboard`. Look at your tests that count the Tab keys or take the first link of the page.
- `Markdown` with `components` : yours are now added to those of the library. An element you left out was a plain tag, and has our drawing back.
- `Markdown` with `showToast` : the page needs a `ToastProvider`, with `mockup` and for a block without a language too.
- `Markdown`, the look : a block of code without a language has the frame and the copy button of the others, the lists have more room on their left, and a quote that starts with `[!NOTE]` is an alert, that `blockquoteClassName` does not reach.
- Applications with their own texts, or in another language : add `components.skipLinks`, `components.readMore`, `components.markdownToolbar`, and the new ones of `components.markdown`. They are in English otherwise.
- `Select`, the ranges, `Progress` and `TextArea` : they always have an `id`. Look at your snapshots.
- Nothing to install.

### Added - Alerts in a Markdown text (2026-12-30)

- A quote that starts with `[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]` or `[!CAUTION]` is drawn as an alert, as on GitHub, with its icon and its title. Words after the mark are its title : `> [!NOTE] Good to know`. With a link or a bold word, they are the start of its text.
- In `Markdown`, in the preview of the editor, in the viewer of text files, and in the PDF documents, where `alertLabels` gives the titles.
- With `rehypePlugins` or `remarkPlugins` of your own, they are left out : see the documentation of `Markdown` to add them.

### Added - Drawings of your own in a `Markdown` (2026-12-30)

- `components` is added to the drawings of the library, by the name of the tag : `{ a : MyLink }` changes the links and nothing else. It used to take the place of all of them.
- The same in the preview of `TextAreaMarkdown`, with `markdownProps`.

### Added - Captions, images that open, and links to the headings in a `Markdown` (2026-12-30)

- `imageCaptions` writes the title of an image under it. `imageZoom` opens an image in a viewer, with the others of the text. `headingLinks` puts beside each heading a button that copies its address. All three are off by default.
- New texts in `components.markdown`, in French and in English.

### Added - A bar of buttons for the Markdown editor (2026-12-30)

- `TextAreaMarkdown` takes `toolbar` : heading, bold, italic, lists, tasks, quote, code and link. Give a list to choose the buttons, or to add yours : `[ 'bold' , '|' , { id , icon , label , onSelect } ]`.
- With the bar, Ctrl+B, Ctrl+I and Ctrl+K (⌘ on a Mac), and Enter that goes on with a list, a list of tasks or a quote. Ctrl+Z undoes each of them.
- `uploadImage` sends an image that is pasted, dropped or chosen, and writes it where the caret was. The reader can go on typing meanwhile. Until it is sent, the value holds its place, an image without an address. With `I18nTextAreaMarkdown`, an image sent while another language is shown is written once its own language is shown again.
- New texts `components.markdownToolbar`, in French and in English.

### Added - `insertText`, a text where the caret is (2026-12-30)

- New helper `helpers/inputs/insertText` : puts a text in a field, in place of what is selected, as if it had been typed. `onChange` is called and Ctrl+Z takes it out. `select` leaves a part of it selected, to write over.
- `TextArea` takes `header`, a content between its title and its field : a row of buttons, for one.

### Fixed - The help of a `TextArea`, read aloud (2026-12-30)

- The help and the error under the field are tied to it, and so is its title when no `id` is given.

### Fixed - The titles that were not tied to their field (2026-12-30)

- `Select`, `SingleRange`, `DualRange` and `Progress` without an `id`, and `I18nInput`, `I18nTextArea` and `I18nTextAreaMarkdown` in all cases : a press on the title goes to the field, and a screen reader says it.
- A `RadioGroup` is read aloud as a group, with its title.
- The help and the error under a `Select`, a range, a `Progress` and a `RadioGroup` are read aloud with them.

### Added - A long text cut after a few lines (2026-12-30)

- New component `typography/ReadMore` : a text longer than `lines` (4) is cut, with a button to read it whole, then to fold it. A text that is short enough has no button.
- It takes a plain text or any content, a `Markdown` for one, and follows the width it is given.
- Folding a long text from further down leaves the button where the reader pressed it. The Tab key on a link that is cut unfolds the text. A screen reader has the whole of it, and so has a printed page.
- `subject` says what the text is about, read aloud after the button : in a list, all the buttons say the same.
- New texts `components.readMore`, in French and in English.

### Added - Links to the content and to the menu, for the keyboard (2026-12-30)

- New component `links/SkipLinks` : the first stops of the Tab key, that jump over what every page repeats. Nothing shows until the keyboard reaches them.
- `Dashboard` has them by default : one link to the content, and one to the entry of the open page in the menu, when the menu is beside the page. Turn them off with `skipLinks={ false }`, or `skipLinks : false` in `ui.dashboard`.
- New texts `components.skipLinks`, in French and in English.
- `Drawer` takes `mainId` and `sideBarId`, the `id` of the content and the one of the menu.

### Changed - An edge around `BackToTopButton` (2026-12-30)

- A thin line shows its shape on the themes where `neutral` is close to the color of the page. With a `style`, the button keeps the edge of that style.

### Changed - `unified` 11.0.6 (2026-12-30)

- The library that `Markdown` and the PDF documents read a text with : it no longer writes over the settings it was given. The range does not change.

### Fixed - Small defects of `Markdown` (2026-12-30)

- A block of code without a language is drawn as the others : its text could hardly be read on some themes. So could a code in a sentence, on one of them : it is now on a light tint of the text.
- The lines of a list are aligned with its first one, no longer with its number, and a list has a little more room on its left.
- A `<code>` in a sentence stays in it when it has a line break or a language.
- `<kbd>` is drawn as a key, and `<mark>` as a highlighted text.
- `showToast` shows its message, with `mockup` too : nothing ever showed. It needs a `ToastProvider`, and a block of code without `showToast` no longer does.
- `copyButtonProps` reaches the copy button.
- The first line of a block of code keeps its indent.

### Fixed - Hundreds of names on a map while it zooms (2026-12-30)

- `MapMarkers` with `labels`, and `MapRoute` : a name is compared with its neighbours, no longer with all the others. The names are at the same places, and 500 of them are placed in 2 ms instead of 12.

### Fixed - The Tab key after « Next » in a `Carousel` (2026-12-30)

- It goes on from the first card that is shown, instead of the first of the row, which brought the row back to its start.

### Fixed - A long word beside a star in the title of a field (2026-12-30)

- A word longer than its field wraps beside a star too, instead of leaving the field. One that fits is still kept whole.

## [0.81.0] — 2026-12-30

**Long pages and long lists.** `BackToTopButton` goes back to the top of a page, `PageOutline` shows its titles and the one being read, and `IndexRail` goes through a long list by its letters, its dates or its graduations. A link to a part of a page now arrives on it, and the title of a field wraps instead of leaving its field.

**To check when upgrading :**

- `contexts/application/provider` : from `lg`, the box of `rootClassName` no longer scrolls in the frame of `Dashboard` or `Drawer`. An element that was `sticky` without effect now sticks : look at its `top`, under the bar of your page. `GroupBrowser` takes it from `stickyTop`. An `overflow-*` of your own in `className` keeps the box as it was.
- `useResetScroll`, in `Dashboard` and `Drawer` : a link to a part of a page (`/guide#usage`) goes to that part instead of the top. If you went there yourself, stop doing so.
- The fields with a `label` : a long title takes several lines, and its text is in a `<span>`. Look at the rows where fields stand side by side, and at your tests that aim at the text of the `<label>` itself.
- `RadioGroup` with `layout="horizontal"` : the choices go to the next line when the row is full, instead of getting narrower.
- Nothing to install.

### Added - A rail of letters, dates or graduations beside a long list (2026-12-30)

- New component `lists/IndexRail` : a press goes to a mark, a slide of the finger or of the mouse scrolls the list, and a bubble says where it is. The mark of the part being read is always shown. On the right by default, or on the left with `side`.
- It takes the height it is given : when the marks do not all fit, one out of two or three is written, and a slide still reaches the others. `ticks` draws graduations, their labels in the bubble only.
- The mark of the part being read slides from one to the next, in the `color` you give. `separator` draws a dot or a line in the place of a mark that is not written, `track` a soft ground behind them all, and `wave` makes them grow under the mouse or the finger. All three are off by default, and nothing moves for a reader who asked for less motion.
- With the keyboard, it is one stop : the arrows, Home, End, or the letter itself. Enter goes on in the list.
- `onJump( mark )` asks for a part that is not in the page yet, once the finger is lifted or the keys rest. The rail goes there as the part is drawn, unless the reader scrolls first.
- A list that is replaced while a part is on its way gives it up, when the part is not among its marks.
- New helpers `helpers/lists/groupByLetter` (« Écran » is under the E, digits under « # ») and `helpers/lists/groupByMonth`, in the language of the page : the groups of a list, and the marks of its rail.
- New text `components.indexRail`, in French and in English. Nothing to install.

### Fixed - A month without a day, in a time zone (2026-12-30)

- `helpers/date/formatDate` with a `timeZone` : « 2026-03 », or « 2026 », was read in the zone of the machine, and could fall in the month before. It is read in the zone given, as a day already was.

### Added - The outline of a long page (2026-12-30)

- New component `menus/PageOutline` : the titles of a long page, the one being read, and a click to go to another. It reads the titles of the page by itself, or of `contentRef`, and follows a content that changes ; a title without an `id` receives one, and those of a dialog are left out. `items` gives them, from the first render.
- Each title is a true link. The address follows a click, not the scroll, and Back leaves the page. A page opened with the address of a title goes there, under the bar that stays at the top, even if the title comes later than the page. When the page itself scrolls, a reader who reloads it, or comes back, keeps their place. Once they have used the page, nothing moves them, even when the outline comes later. A closed `<details>` opens for the title it holds.
- Below `compactBelow` (`lg` by default), it is folded under a button. With less than two titles, it is not there. `className` holds its place, none by default.
- New hook `hooks/useSections` : which part of a page is being read, and `goTo( id )`, without a list. The focus goes along, and the page jumps for a reader who asked for less motion.
- New text `components.pageOutline`, in French and in English. Nothing to install.

### Fixed - The title of a field wraps when it is too long (2026-12-30)

- The `label` of a field stayed on one line : wider than its field, on a phone for one, its end was out of sight. It now wraps, inside a word when it has to if it is a text, alone or beside an icon, between its words beside other elements ; a short title does not change, and never gets narrower than its longest word in a row that is tight. In `Input` and every field made with it, `TextArea`, `TextAreaCode`, `TextAreaMarkdown`, `Select`, `FileInput`, `InputPin`, `SignaturePad`, `RadioGroup`, `RadioFilter`, `FileDropzone`, `PhotoCapture`, `AudioRecorder`, `I18nInput`, `I18nTextArea` and `I18nTextAreaMarkdown`.
- `Checkbox`, `Radio` and `Toggle` already wrapped : a word longer than the line now wraps too.
- `RadioGroup` : with `layout="horizontal"`, the choices go to the next line when the row is full. They went past the edge of a phone. Choices with a long `helper` shared the row by wrapping it : the last one now goes under.
- `PhotoCapture` : the counter stays on one line beside a long title.
- New component `labels/FieldTitle`, which draws them all, and its class list `FIELD_TITLE_CLASS` in `themes/components/fieldMessage`.

### Fixed - A page opened with the address of a title stays there (2026-12-30)

- `hooks/useResetScroll`, in the frame of the application : an address that names a part of the page (`/guide#usage`) was sent back to the top once the page was ready. It stays on that part, when it is in the page, and goes there when the Back button returns to it, under the bar that stays at the top. A closed `<details>` opens for the part it holds.
- `hooks/useResetScroll`, `paginations/UrlPagination` : a panel that bears the class of the frame without scrolling, the one of `SplitPanel`, was taken for it. The page did not go back to the top.

### Fixed - What sticks in the frame of the application (2026-12-30)

- `contexts/application/provider` : `rootClassName` made of the content a box that scrolls, though the frame of `Dashboard` or `Drawer` around it is what scrolls. A `sticky` element in a page never stuck. From `lg`, a box put straight in that frame no longer scrolls ; a content that is too wide scrolls the frame. Below, it still does sideways, for a content wider than a phone : put after the box what has to stick there, as the JSDoc of `BackToTopButton` shows.
- Anywhere else, the box scrolls as before. An `overflow-*` in the `className` of the provider is kept at every width.
- What was `sticky` without effect now sticks. The list of `GroupBrowser` does, for one : give its `stickyTop` the height of the bar over your page.

### Added - A button that goes back to the top of a page (2026-12-30)

- New component `buttons/BackToTopButton` : it rises and fades in once the reader is one screen and a half down, or `distance`, and leaves once they are back above that place. It only fades for a reader who asked for less motion, and the page then jumps.
- Hidden, it is out of reach of the mouse, the keyboard and a screen reader, and keeps its room at the end of a long page. A page that gets shorter takes the room back. `className` holds its place, none by default.
- A click takes the focus to the first `h1`, or to `focusRef`. The button does not leave while it has the focus, and is at least 44 px for a finger.
- It scrolls the frame of the application, or the page without one ; `scrollRef` and `scrollClassName` give another. `showLabel={ false }` leaves the icon alone, `label` writes another text.
- New hook `hooks/useFarFromTop` : whether the reader is far from the top, whether the page is long, and `scrollToTop`, without a button.
- New text `components.buttons.backToTop`, in French and in English. Nothing to install.

## [0.80.0] — 2026-12-29

**Cards that scroll, and a map that says its names.** `Carousel` puts cards of any kind in a row that a finger, a trackpad or two buttons scroll. A map writes the names of its markers without two of them over each other, and shows a legend. `PagedMenu` keeps a level of its own, and the same height on all of them. The menus that open under a button, the languages and the flags are now used with the keyboard from end to end.

**To check when upgrading :**

- `PagedMenu` : under a `NavigationProvider`, the open level is no longer kept by the provider. Give the menu a `storageKey` of its own to keep it. `defaultOpen` on a group no longer counts there.
- `MapMarkers` and `MapRoute` : a `label` returned by `markerProps` had no effect. It is now written beside the marker, even without `labels`.
- `Flex`, `Layout`, `ItemsLayout` and `SortableFlex` : `wrap` alone did nothing. A row that asked for it now wraps.
- `FlagMenu`, `I18nInput`, `I18nTextArea` and `I18nTextAreaMarkdown` : a flag is a `<button>` instead of an `<a>`. Do not put them in a `<label>`, a click on its text would press the first flag. Look at your styles and your tests that aim at the `<a>`.
- `LangDropDown` : it is a `<button>` instead of a `<div role="button">`, and `disabled` instead of `.btn-disabled` when there is only one language.
- `Dropdown`, `DisplayDropDown` and `LangDropDown` : once the menu closes, the focus is back on its button. If you gave it back yourself, stop doing so.
- `MetricLegend` : if an entry already carries a field named `marker` or `mark`, it now changes the drawing.
- Nothing to install.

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

## Older versions

- [0.60 to 0.69](https://github.com/BcommeBois/oihana-next-ui/blob/main/changelog/0.60-0.69.md)
- [0.50 to 0.59](https://github.com/BcommeBois/oihana-next-ui/blob/main/changelog/0.50-0.59.md)
- [0.40 to 0.49](https://github.com/BcommeBois/oihana-next-ui/blob/main/changelog/0.40-0.49.md)
- [0.30 to 0.39](https://github.com/BcommeBois/oihana-next-ui/blob/main/changelog/0.30-0.39.md)
- [0.20 to 0.29](https://github.com/BcommeBois/oihana-next-ui/blob/main/changelog/0.20-0.29.md)
- [0.10 to 0.19](https://github.com/BcommeBois/oihana-next-ui/blob/main/changelog/0.10-0.19.md)
- [0.1 to 0.9](https://github.com/BcommeBois/oihana-next-ui/blob/main/changelog/0.1-0.9.md)
