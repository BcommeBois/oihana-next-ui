# Oihana Next UI — Changelog

A modular Next.js UI component library built with React 19, Tailwind CSS v4 and DaisyUI v5.

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](http://keepachangelog.com/) and this project adheres to [Semantic Versioning](http://semver.org/).

## [Unreleased]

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

## [0.59.2] — 2026-12-23

**A dialog tells its whole reason.** The message at the foot of a dialog, often a refusal, wraps instead of being cut.

### Fixed - ModalFooter : the status is never cut (2026-12-23)

- `components/modals/ModalFooter`, and `FormModal` through `statusText` : a status too long for its place wraps instead of
  ending with « … ». It may be the reason of a refusal, and its end says what to do. In a footer too narrow for the status
  and the buttons — a phone —, it takes its own line, above them.

## [0.59.1] — 2026-12-22

**Dialogs are ready to type, and the breadcrumbs show where you are.** A field with `autoFocus` takes the focus when its
dialog opens ; `FormModal` can save with `Enter` ; a trail too long for its place starts on its end. A weight in bytes
reads right in English.

### Added - FormModal : save with the Enter key (2026-12-22)

- `components/modals/FormModal` : `submitOnEnter`. `Enter` in a one-line field does what the save button does, and nothing
  while that button is disabled. Off by default. A field that keeps the key for itself, a text area and a dialog opened
  over the form are left alone.
- `helpers/events/isSubmitKey( event )` : the test alone, for fields that sit in no `<form>`.

### Fixed - A field with `autoFocus` takes the focus in a dialog (2026-12-22)

- `components/inputs/Input`, and every field built on it : `autoFocus` also works when the dialog around the field opens.
  React gives the focus as the field mounts, while the dialog is still closed ; the dialog then gave it to its close button.

### Fixed - Breadcrumbs : the current page stays in sight (2026-12-22)

- `components/menus/Breadcrumbs` : a trail wider than its place starts scrolled to its end, instead of hiding the page the
  reader is on. It moves again only when the trail changes.

### Fixed - A weight in bytes, in English (2026-12-22)

- `helpers/files/formatFileSize` : `218 bytes` instead of `218 byte`. `Intl` has no short form for bytes in English and
  writes the word, always in the singular. The other units and the other languages do not change.

## [0.59.0] — 2026-12-21

**Private pages leave no copy, and photos fall into balanced columns.** `pwa.excludedPaths` keeps the service worker out
of the pages you name ; `Masonry` shares its children by height ; `generatePassword` makes a password that is easy to
dictate. Cancelling a deletion no longer opens the row it sits in, the image viewer hears the keys as soon as it opens,
and long lines under a field wrap.

### Added - Pages the service worker leaves no copy of (2026-12-21)

- `pwa.excludedPaths` in the host's `package.json` (`[ "/share" ]`) : the caching worker neither keeps nor answers these
  paths and what is under them — a page opened by a private link leaves no copy on the device. `oihana-inject-version`
  refuses a value that is not a list of paths, and a shell that would be among them. Without it, nothing changes.

### Added - Masonry : balanced columns (2026-12-21)

- `components/layouts/Masonry` : `itemHeights`, the height of each child — `height / width` for an image. Each child goes to
  the column that is the shortest so far, instead of being dealt in turn : photos of mixed proportions end at about the same
  height. Nothing is measured, and children added at the end leave the others in place. `Layout` and `ItemsLayout` pass it on.
- `helpers/grids/distributeByHeight( heights , columns )` : the sharing alone.
- Fixed : a `Masonry` with a single child threw.

### Added - A password that is easy to dictate (2026-12-21)

- `helpers/passwords/generatePassword( { alphabet , groups , length , separator } )` : `K7mR-p4Wx-T9hd`, drawn by the
  platform's own generator, every character with the same chance, without those that read as another (`0 O`, `1 l`, `5 S`).

### Fixed - Cancelling a deletion no longer opens the row (2026-12-21)

- `RemoveAction` and `ConfirmTypedModal` : in a row that is a `next/link`, a click in the confirmation — « Cancel » included —
  followed the link. The plain confirmation of `RemoveAction` was drawn inside the link ; the typed one was in a portal, but
  React still handed its clicks to the link. Both are now in a portal, and `components/modals/ModalClickBoundary` stops the click.

### Fixed - Long lines under a field, and the icon of a tile (2026-12-21)

- The helper and the error of `Input`, `TextArea`, `Select`, `FileInput`, `InputPin` and `SignaturePad`, and `HelperLabel`,
  `ErrorLabel`, `DescriptionLabel`, wrap : daisyUI's `label` kept them on one line, and a sentence longer than its field was cut.
- `StatTile` : the icon keeps its size next to a title on two lines.

### Fixed - The image viewer hears the keys as soon as it opens (2026-12-21)

- `ImageViewerModal` opened as it mounts (`useModal( { openOnMount : true } )`) gave the focus to its close button : the
  arrows did nothing until the image was clicked. The viewer now takes it, as when the dialog is opened by a button.
- `ImageViewer` : on the last image, or at the strongest zoom, the button just clicked is disabled and the focus fell out
  of the viewer, the keys with it. The viewer takes it back.

## [0.58.1] — 2026-12-20

**The `core` folder can be imported.** 0.58.0 shipped it without its entry in the `exports` map ; it is back, and a
test now checks that no folder of `src/` is left out of the package.

### Fixed - The `core` folder is exported again (2026-12-19)

- `oihana-next-ui/core/*` could not be imported from 0.58.0 : the folder was in the package, but the release step
  `generate-exports` rewrites the `exports` map from a list of folders that did not name `core`, and dropped the line.
  `core` is now in that list.
- The generator says which folders of `src/` stay internal (`@configs`, `app`, `demo`), and a test checks that every
  folder of `src/` is either published or internal : a new folder can no longer be left out of the package unseen.

## [0.58.0] — 2026-12-19

**What a second app would need, gathered from the first.** Pure functions grow under `core/` (dates in a named time
zone, translated fields and plurals, schema.org things, numbers, lists, trees) ; caches, kept values and shared files
come as hooks ; record pages get `EntityLink`, `FieldTable`, `InputCopy` and `RemoveAction` ; tabs and menus follow a
reader's rights ; and a set of smaller pieces joins — `StatBand`, `createPanelEntry`, `useDropTarget`, cookie readers,
chart helpers. The label of `Checkbox`, `Toggle` and `Radio` follows their size again.

### Added - Chart helpers : series with gaps, a target gauge, signed bars (2026-12-19)

- `helpers/charts/toLineSerie( id , values , { labels , upTo } )` : a line serie whose missing values are gaps
  (`y : null`), never zeros, cut after `upTo` (the months to come of a running year).
- `helpers/charts/targetGaugeBands( { target , value , expected , headroom , labels } )` : the geometry of a gauge
  measuring a value against a target, drawn with `CategoryBar` — the bands « expected to date », « to the target »
  and « beyond », a scale with some headroom, the rate against the target and against the expected ; `null` without
  a target, and no bar for a negative value.
- `components/metrics/BarList` : `signed`, for values that go up or down — the bars, the sort and the scale follow
  the magnitude, the value keeps its sign (`+12`, `−4`), a `valueFormatter` gets the signed value.
- Demos : a line with gaps on the charts page, a target gauge and signed bars on the metrics page.

### Added - Cookie readers : in the browser and on the server (2026-12-19)

- `helpers/storage/readCookie( name )` : a cookie's value, decoded, in the browser — the pendant of `setCookie`.
- `helpers/storage/readStoredCookie( store , key , { defaultValue , accept } )` : a value kept by `writeStorage` or
  `useStoredValue`, read back on the server from the store the caller holds (`await cookies()`), decoded as it was
  encoded ; `accept` sends an outdated value back to the default.
- `helpers/storage/readParamOrCookie( params , name , store , cookieKey )` : a list criterion as `useFilterParams`
  writes it — the query parameter, else its cookie.
- Two demos of the filters page read their cookies through `readCookie`.

### Added - `formatDateTimeForMode` : the text `InputDateTimePicker` reads (2026-12-19)

- `helpers/date/formatDateTimeForMode( date , { mode , separator , useSeconds , ampm } )` : a `Date` written as the
  picker writes it for the same settings, to seed its `value` ; `''` without a valid date. `joinDateTime` joins the
  parts, and the picker builds its own field with it.

### Added - `useDropTarget` : a drop target for a drag of the screen's own (2026-12-19)

- `helpers/drag/dragPayload` : `startDrag( event , type , values )`, `carriesType( event , type )` and
  `draggedValues( event , type , { separator , accept } )` — values under a MIME type of the screen's own, the types
  read while hovering, the values on the drop.
- `hooks/useDropTarget( { type , onDrop , disabled , effect , accept } )` : `over` while such a drag hovers (leaving
  for a child does not count) and the three handlers ; a drop stops there. Files from the desktop are never taken,
  `useFileDrop` keeps them. Demo on the dropzone page.

### Added - `createPanelEntry` : a panel opened by a query parameter (2026-12-19)

- `helpers/routes/createPanelEntry( param , { mark } )` : `open` pushes a marked history entry so that Back closes
  the panel ; `close` goes back over it, or clears the parameter in place for a panel opened from a link ; `follow`
  moves the panel without stacking entries ; `leave` takes the parameter off the entry left behind ; `link` gives the
  full address. The router's state is kept. Demo on the panels page.

### Added - `StatBand` and `StatTile` : a band of figures with hairlines (2026-12-19)

- `components/stats/StatTile` : a small uppercase title with its glyph, then the figure ; with `href`, the whole tile
  is the link.
- `components/stats/StatBand` : the tiles in one object, split by one-pixel hairlines ; the columns follow the count
  of tiles, or `columns`. Demo on the stat page.

### Fixed - The label of `Checkbox`, `Toggle` and `Radio` (2026-12-19)

- The label sat in `label-text`, a daisyUI 4 class gone from daisyUI 5 : it read at the size of the text around,
  greyed, on one line, whatever the control's `size`. It now follows `size` (`text-sm` for `sm` and `md`), in full
  ink, and wraps ; `labelClassName` still has the last word (`themes/components/choiceLabel`).

### Added - Lists corrected in place, and the right click on the ground of a box (2026-12-19)

- `hooks/usePagedSearch` returns `patch( key , row | ( row ) => row )` and `remove( keys )` : after a gesture, the
  screen corrects the rows read rather than reading the list again — a row renamed, rows deleted or moved, `total`
  lowered as much. Both are forgotten at the next start over (a new search, `reload`).
- `helpers/lists/applyRowEdits( rows , { patches , removed , total } , getKey )` : the same correction as a pure
  function ; a key removed but never read takes nothing off the total.
- `hooks/useContextMenu` returns `groundRef( { skip , payload } )` : a `ref` for a box whose empty space opens the
  menu (the ground of a grid), heard by a native listener ; a right click on what matches `skip` (a selector) is left
  to its own menu, or to the browser.
- Demos : rename and remove on the infinite scroll page, the ground of the cards on the menus page.

### Added - What a click means : the browser's, or the selection's (2026-12-19)

- `helpers/events/isModifiedClick( event )` : a key held (Cmd, Ctrl, Shift, Alt) or another button than the main
  one — a link handled by the page lets these through to the browser (new tab, new window).
- `helpers/selections/selectionIntent( event , { boxes , selectable } )` : `'range'` with Shift, `'toggle'` with
  Cmd / Ctrl or while the boxes are shown, `'open'` otherwise — the rule of a file manager
  (`SELECTION_RANGE`, `SELECTION_TOGGLE`, `SELECTION_OPEN`). The selection demo reads it.

### Added - `core/url/hrefWithParams`, a default value and `replace` in `useFilterParams` (2026-12-19)

- `core/url/hrefWithParams( { pathname , search , set , defaults , reset } )` : an address with some query
  parameters changed — an empty value or the default one removes the parameter (one page, one address), the
  parameters of `reset` go, the others stay in their order. For a `<Link href>` as for a navigation.
- `hooks/useFilterParams` : an entry takes `defaultValue` (equal to it, the parameter leaves the address ; the
  cookie still stores it), and the option `replace` replaces the history entry — a view switch the Back button
  should not walk through. Its address is built by `hrefWithParams`.

### Added - Tabs and menus kept to a reader's rights (2026-12-19)

- `components/tabs/helpers/pruneTabs( tabs , allow )` : the tabs a reader may see — a group left empty goes, a group
  left with one page becomes the page, a group left with one group keeps its own name. Usable on the server, to
  choose the landing tab.
- `components/tabs/LinkTabs` : `allow( tab )` prunes the bar itself ; `hideSingle` draws nothing when one tab or
  none is left ; `labels` and `counts`, keyed by `id`, set the words and figures of tabs that come from a shared
  configuration.
- `contexts/navigation/helpers/pruneNavigation( items , allow )` : the same for a navigation — a collapse left with
  one item becomes the item, the dividers left at the ends or in a row go.
- Demo on the tabs page : the rights of a made-up reader.

### Added - `RemoveAction` : a delete button and its confirmation (2026-12-19)

- `components/buttons/RemoveAction` : the round delete button (or the button with its word, `showLabel`), the
  dialog — the title typed back with `expected`, a plain confirmation otherwise — and the busy state while
  `onConfirm` runs ; a second click does nothing meanwhile. The click does not reach what holds the button, so a row
  that is a link is not followed.
- **It does not toast** : `onDone( result )` / `onError( error )`. Default words in `components.removeAction`.
- Demo on the modals page : a list of books, a deletion that waits and sometimes fails.

### Added - `InputCopy` : a read-only field and the button that copies it (2026-12-19)

- `components/inputs/InputCopy` : a link to share, a public address, a key to keep — the field is read-only and
  focusing it selects its whole text ; the button reads « Copy », or shows the icon alone with a tooltip
  (`showLabel={ false }`) ; its icon turns to ✓ (✗ on a failure) for the time `useClipboard` keeps the outcome ; it
  is disabled while there is nothing to copy.
- **It does not toast** : `onCopy` / `onCopyError`, as `CopyBadge`. `buttonColor` (`primary`) and `buttonStyle`.
- The copy texts (`components.buttons.copy`) gain `copied`. Demo on the inputs page, in the text fields.

### Added - `FieldTable` : the label / value table of a record page (2026-12-19)

- `components/tables/FieldTable` : one line per field, from `rows` (`false` / `null` entries left out, so
  `condition && { label , value }` works) and / or `FieldRow` children ; nothing drawn without a line, so the card
  around it can hide itself.
- `components/tables/FieldRow` : the label on the left, muted and on one line, at the top when the value runs on
  several lines ; a long value without spaces wraps instead of overflowing. `labelWidth` : `'2/5'` (default) or
  `'1/3'`, set on the table for all its rows (`FIELD_LABEL_WIDE`, `FIELD_LABEL_NARROW`).
- `components/tables/YesNoBadge` : a yes / no answer as a small badge, green for yes ; its words in the new
  `components.yesNo` texts.
- Demo on the table page : the record of a book.

### Added - `EntityLink` : a link only for a reader allowed to open it (2026-12-19)

- `components/links/EntityLink` : a cell, a label or a chip that becomes a link when `can` is true and an `href` is
  given, and stays as it is otherwise — no `<a>`, no hover. The right is decided by the caller.
- The floating tooltip is carried by the link itself : a link in a table cell keeps its truncation, the bubble is
  never clipped. Demo on the table page.

### Added - `core/trees` : trees kept flat or nested (2026-12-19)

- **A tree kept as a flat list** — each item names its parent (`key` and `parent` : the name of a field, or a
  function that reads it ; `'id'` and `'parent'` by default) :
  - `flatTreeRows( items , { key , parent , compare } )` : the rows `{ item , depth }` of an indented list, every
    parent before its children, each level sorted by `compare`. An unknown parent makes a root ; items caught in a
    cycle are not lost, they open a branch once the roots are walked.
  - `flatTreeAncestors( items , id , … )` : the ids from the parent up to the root, for a breadcrumb.
  - `flatTreeBranch( items , id , … )` : the item and all below it, as a `Set` — where a move must not land.
- **A nested tree** (`children` names the field of the children) :
  - `filterTree( nodes , match , { children } )` : the nodes that match, kept whole, and the branches that lead to
    them, as copies ; the tree given is not changed.
  - `countTree( nodes )` : the nodes at every depth. `branchKeys( nodes , { key } )` : the ids of the nodes with
    children, what « expand all » opens.

### Added - `core/lists` : lists and ranges of days written in one string (2026-12-19)

- `parseTokenList( raw , { separator , normalize , max } )` : `'a, b,,a'` read as `[ 'a' , 'b' ]` — each item read
  by `normalize`, which returns the item kept or `null` to leave it out (trimmed and not empty by default) ; no item
  twice, in the order written, at most `max`. `serializeTokenList( tokens , { separator } )` : the way back, `''`
  for an empty list.
- `parseDayRange( raw , { separator } )` : `'2026-07-01..2026-07-31'` read as `{ from , to }`, either bound optional,
  one that is not a real day read as missing ; an inverted range is kept as it is. `serializeDayRange( range )` : the
  way back, `null` when both bounds are missing.
- `LIST_SEPARATOR` (`,`) and `RANGE_SEPARATOR` (`..`) in `core/lists/listSeparators`.
- `core/date/isIsoDay( value )` : a real day written `YYYY-MM-DD` — `'2026-02-30'` has the shape but is no day.

### Added - `core/numbers` : sums, running totals, graduations and sizes (2026-12-19)

- `sumFinite( values , { from , to } )` : the sum of the finite values between two indices, both included — and
  `null`, not `0`, while none is finite : « no data » is not « zero ». `addFinite( sum , value )` : the same rule as a
  reducer.
- `cumulate( values , { to } )` : the running total ; a gap adds nothing, the curve stays flat.
- `niceTicks( low , high , { count , minStep } )` : the graduations of an axis, a round step apart (1, 2 or 5 times a
  power of ten), covering the range ; `minStep : 1` for counts. `niceStep( raw )` : that step.
- `parseDecimal( value )` : a number typed with a dot or a comma, the whole string in plain digits, else `null`.
- `toByteUnit( bytes , unit , { decimals } )` and `fromByteUnit( value , unit )` : bytes to a larger unit and back,
  with `BYTE_UNITS` (`KB`, `MB`, `GB`, `TB`, binary : 1 KB is 1 024 bytes) in `core/numbers/byteUnits`.

### Added - `core/schema` : schema.org things (2026-12-19)

- `personName( person , { useName } )` : `name`, else the given and family names, empty parts left out ;
  `useName : false` builds it from the parts alone.
- `postalLine( address )` : `'12 Rue des Lilas, 75011 Paris'`. `addressRows( address , labels )` : the rows
  `{ key , label , value }` of a label / value table, a field without text left out.
- `contactRows( thing , labels )` : the phones, fax and e-mails of a thing's `address` then of its `contactPoint` ;
  a value without a digit (an e-mail without `@`) is left out. `CONTACT_TYPES` in `core/schema/contactTypes`.
- `mapsHref( address , geo )` : a Google Maps link, by the coordinates when they are there (`0 , 0` and blank ones
  read as missing), else by the address ; `null` without either.
- `hasAdditionalFlag( thing , propertyID )` : an `additionalProperty` of this id set to `true`.

### Added - `core/i18n` : translated fields and plural forms (2026-12-19)

- **Translated fields** — a table `{ fr : '…' , en : '…' }`, the languages always given by the caller :
  - `pickLocales( map , languages )` : what may be sent — the languages allowed, each a string or `null` (which
    clears it) ; a language left out stays left out ; `undefined` when nothing is left, so the key can be skipped.
  - `seedLocales( map , languages )` : the starting state of a form, one string per language, `''` when missing.
  - `fillLocales( map , languages , { trim } )` : the state of a form turned into the full table, an empty language
    as `null` ; trimmed by default.
  - `isEmptyLocales( map , languages )`, `hasLocaleText( value )` (a string or a table with some text),
    `isLocaleMap( value )`.
- **Plural forms** — `count === 1` is the English rule only : in French 0 takes the singular, Polish has three forms,
  Arabic six.
  - `pluralCategory( count , lang )` : the category of `Intl.PluralRules`, one instance kept per language ; the
    English rule when the language cannot be read.
  - `pluralForm( forms , count , { lang , fallback } )` : the form of `{ one , other , … }` that suits the count,
    then `other`, then `fallback` ; placeholders left for the caller to fill.

### Added - Seasonal themes : `resolveSeason`, `useThemeSeason`, `PageSkin` (2026-12-19)

- **`core/seasons/resolveSeason( { today , seasons , forced , chosen , off } )`** → `{ season , refused }` : which
  season dresses the page on a day, from three voices — the operator (`forced` : a season forced out of its dates, or
  `off` for everyone), the reader (`chosen`, usually a cookie : a season, or `off` to refuse) and the calendar (the
  first season whose window `{ from , to }` in `MM-DD` holds the day, a window over the new year included). A refusal
  does not erase the season, it comes back beside it, so that a switch can turn it back on.
- **`themes/enums/seasons`** — `SEASON_ATTRIBUTE` (`data-season`) and `SEASON_OFF_ATTRIBUTE` (`data-season-off`),
  the two attributes of `<html>` the library reads ; `SEASON_COOKIE` and `SEASON_OFF`, the defaults.
- **`useThemeSeason( { cookie , off } )`** → `{ canChoose , refused , season , toggle }` : the reader's switch. It
  reads the page, moves `data-season-off` on the spot and writes the cookie for the next page.
- **`PageSkin( { season , skins , fallback } )`** and **`themes/page-skin.css`** : a layer fixed behind the page, a
  background pattern painted in `base-300`, still or drifting by one tile (`drift : 'x' | 'y'`), its opacity set for
  light and dark apart. In season it draws the season's skin and the fallback, and the CSS shows the fallback for the
  reader who refused — instantly, without a trip to the server. The season is resolved by the caller : the component
  reads no cookie. Under `prefers-reduced-motion` the motif stays and stops moving.
- A demo on the patterns page of the lab : three sample seasons, the switch, and the season of the calendar for any day.

### Added - « Recently viewed » lists : `useRecentList`, `RecentRecorder`, `RecentChipsBar` (2026-12-19)

- **`core/recent/`** — `readRecentStore`, `recentOf`, `pushRecent`, `removeRecent`, `clearRecent`, `isRecentEntry` :
  the pure logic of a « recently viewed » store, `{ owner , scopes : { <scope> : { at , items } } }`. The newest entry
  goes first, without duplicates, `max` per list (4) ; `maxScopes` lists at most (1), the ones written longest ago
  leaving first ; a store written by another owner reads as empty. An entry is `{ key , name , id? }`.
- **`useRecentList( storageKey , { owner , scope , max , maxScopes , cookie } )`** → `{ items , ready , push , remove ,
  clear }` : that store kept in local storage for one account — given by the app —, followed across the tabs ; with
  `cookie : true`, also written to a cookie (JSON) for a page the server renders with the list in it. Built on
  `useStoredValue`.
- **`RecentRecorder`** : placed in a page — even a server one —, records what it shows once its name is known, and
  removes it when the page reports it `missing`.
- **`RecentChipsBar`** : the list as chips, each leading back to its entry with its own remove button, and a « Clear »
  button ; under `md`, the last entry viewed and the whole list in a bottom sheet. Two slots per entry, `before` and
  `after` the name ; its copy under `components.recent` (`path` to name the subject).
- A demo on the lists page of the lab : two accounts, two lists, a place that disappears.

### Fixed - `writeStorage` writes the JSON of an object in the cookie (2026-12-19)

- With `cookie : true` (the default), an object or an array was written to the cookie as `[object Object]` — so
  `useStoredValue` with an object value too. The cookie now carries its JSON ; a string, a number or a boolean is
  still written as it is, so the cookies already read on the server do not change.

### Added - `core/` : pure functions, and the day in a named time zone (2026-12-19)

- **A new `core/` folder**, exported as `oihana-next-ui/core/*` : functions that know nothing of React, of the browser
  or of Next. A file of `core/` imports only the JavaScript standard library and other files of `core/` — the rule is
  written in `src/core/README.md` —, so that the folder can one day leave the package as it is. Its functions are
  tested (`tests/core`) rather than shown in the lab.
- **`core/date/zonedDateParts( { timeZone , now } )`** → `{ year , month , day }` : the date of an instant in a named
  zone, where `getFullYear()` / `getMonth()` / `getDate()` read the machine's clock — on a UTC server, still the day
  before between midnight and one or two in the morning.
- **`core/date/todayIsoDay( { timeZone , now } )`** → `'YYYY-MM-DD'` : « today » in that zone. The zone is required.
- **`core/date/shiftIsoDay( day , { days , months } )`** : a `YYYY-MM-DD` day moved by whole days and / or months,
  counted in UTC so that daylight saving time never skips or repeats a day ; `''` for what is not a real day.

### Fixed - `toIsoDay` and `parseISO` on an unexpected value (2026-12-19)

- **`helpers/date/toIsoDay`** gives `''` for what is not a valid `Date`, instead of `'NaN-NaN-NaN'` or a crash.
- **`helpers/date/parseISO`** gives `null` for what is not a string, instead of a crash on `trim`.

### Added - A value kept on the device : `useStoredValue` (2026-12-19)

- **`useStoredValue( key , defaultValue , { accept , cookie } )`** → `[ value , save , clear ]` : a value kept in
  local storage — and a cookie, so that the server renders the page already in that state — read by every component
  naming its key, and followed across the tabs. `defaultValue` on the server and at hydration ; `accept` turns away a
  stored value of the wrong shape ; `save( null )` forgets ; a `null` key stores nothing. An object keeps its
  reference while the stored text does not change.
- **`useDisplayPreference` is built on it**, with no change of behaviour : same keys, same return.
- A demo on the collapse page of the lab : a panel and a text size that survive a reload and follow a second tab.

### Added - A file sent through the share sheet : `useFileShare` (2026-12-19)

- **`useFileShare( source , { title , fileName , onError } )`** → `{ available , ready , preparing , prepare , share }` :
  the file itself — not a link — through the system's share sheet (Web Share API). The browser opens the sheet only
  right after a gesture, and a download spends it : `prepare()` reads the file ahead, `share()` hands it over from
  the click. `source` is an address (read with the page's cookies), `{ url , headers }` for an API guarded by a
  header — the shape the PDF viewer takes —, or a function giving a `Blob` / `File` made in the page. `available` is read after mount ; the file prepared is forgotten when `source` changes ; the reader closing
  the sheet is not a failure.
- **`helpers/net/dispositionFileName`** : the file name of a `Content-Disposition` header, `filename*` (RFC 5987,
  accents) first, then `filename`.
- **`helpers/net/fileShareErrors`** : `READ`, `REFUSED`, `FAILED`, the kinds passed to `onError`.
- A demo on the documents page of the lab : the sample PDF behind its header, and a note written in the page.

### Added - An answer kept in a cache : `createQueryCache` and `useCachedQuery` (2026-12-19)

- **`createQueryCache( { max , staleTime } )`** (`helpers/queries`) : a store of answers kept outside of any
  component, one per kind of answer. A fresh answer asks nothing ; a stale or failed one is served while it is read
  again ; one read under way per key ; a failure keeps the answer before it ; past `max` keys, the oldest written
  goes first, never one a mounted component reads. `invalidate( key )` and `clear()` after a write.
- **`useCachedQuery( cache , key , loader , { enabled } )`** → `{ data , loading , error , reload }` : reads it, at
  render time. Shared by every mounted reader of a key ; a late answer never shows in place of another, each being
  filed under its own key ; the loader is read at its latest version, so a function written inline asks nothing by
  itself. A loader that rejects or gives `null` / `undefined` fails — no read is left loading for ever.
- A demo on the network page of the lab : a simulated server, regions of the world, two readers, a slow server and
  failing requests.

### Fixed - The paths of the commands (2026-12-19)

- The six `bin` paths drop their leading `./` (`npm pkg fix`). npm stripped it at publish time anyway, and warned that
  the commands were « invalid and removed » although every one was kept : the warning is gone.

## [0.57.0] — 2026-12-19

**Less motion when it is asked, and the device read once.** Every animation of the library follows
`prefers-reduced-motion` — `motion`'s through `MotionConfig` in `ApplicationProviders`, the others through
`usePrefersReducedMotion`. Three hooks join : `useFinePointer`, `useInstalledApp`, `useGridColumns`.

### Changed - Dependencies (2026-12-19)

- **Raised floors** : `motion` `^15.0.3`, `sanitize-html` `^2.19.0`, `html-react-parser` `^6.1.13`, `flag-icons`
  `^7.9.0`. The `peerDependencies` floors are unchanged.
- The lab's tooling : `next` 16.5.3, `maplibre-gl` 6.23.0, `terra-draw` 1.41.0, `zxing-wasm` 3.1.9.

### Added - Reduced motion, said once and followed everywhere (2026-12-19)

- **`usePrefersReducedMotion` (`themes/hooks`)** : did the reader ask the system for less motion ? Follows a change of
  the setting ; `false` on the server and at hydration. Unlike `motion`'s own `useReducedMotion`, which reads the
  browser at its first render only — a possible hydration mismatch — and never follows a change.
- **`prefersReducedMotion()` (`themes/helpers`)** : the same answer at the moment of acting, outside a render ; and
  `REDUCED_MOTION_QUERY`, the media query written once.
- A reduced-motion demo on the motion page of the lab, in French and English.

### Changed

- **The `motion` animations follow `prefers-reduced-motion`** : `ApplicationProviders` wraps its tree in
  `MotionConfig reducedMotion="user"`. For a reader who asked for less motion, positions, sizes and transforms jump to
  their value and opacity still fades : the `Slide…`, `Jump`, the reveals, `BottomSheet`, the toasts.
  `motion` alone ignores the setting. Its new `reducedMotion` prop (`'user'`, `'always'`, `'never'`) changes it ; an
  application that does not mount `ApplicationProviders` sets the same `MotionConfig` itself.
- The 12 charts, `BarList` and `StaggerList` read `usePrefersReducedMotion` instead of their own copy of the query ;
  `SignaturePad` reads `prefersReducedMotion()`.
- **`Tilt` stays flat under reduced motion** : its tilt is written by the mouse, out of `motion`'s reach, so it reads
  `prefersReducedMotion()` itself. Its `onMouseMove` is still called.

### Fixed

- **`SwipeableListItem` no longer risks a hydration mismatch** : it read `matchMedia` during the render, so the server
  and a browser asking for less motion drew two different classes. It reads `usePrefersReducedMotion`.

### Added - Three hooks on the device and the layout (2026-12-19)

- **`useFinePointer` (`themes/hooks`)** : is the main pointer a fine one — a mouse, a trackpad — rather than a finger ?
  It follows the change (a tablet given a mouse). For a gesture of the mouse a finger must not get : an element
  `draggable` on a touch screen gets the browser's own drag on a long press. Built on `useMedia`, as `useBreakpoint`.
- **`useInstalledApp`** : does the page run in the window of the installed app (`display-mode: standalone`, or
  `navigator.standalone` on iOS) rather than in a tab ? For a link meant for a new tab, which would leave the app —
  and land signed out on iOS, where an app of the home screen keeps its own cookies.
- **`useGridColumns( fallback )`** → `[ ref , columns ]` : how many columns a grid of `repeat( auto-fill , … )` has,
  read from its computed `grid-template-columns` (line names ignored), again on each change of its width. To show a
  given number of rows, for instance.
- All three answer `false` / `fallback` on the server and at hydration, then the browser's answer : no mismatch.
- Demos : « The device » on the field demo (pointer and window, live), and a grid of numbered items held to two rows
  on the grid page ; in French and English.

## [0.56.0] — 2026-12-19

**A menu at the pointer.** `ContextMenu` and `useContextMenu` open a menu where a right click asks for it, or under
the focused element from the keyboard : one menu for many targets, each with its payload, kept on screen and above
everything.

### Added

- **`ContextMenu` and `useContextMenu` : a menu where it is asked.** A right click opens it at the pointer ; the
  `ContextMenu` key or `Shift + F10` under the focused element, its first entry focused. One menu serves many targets :
  each hands its `payload` (`menu.bind( payload )`, or `menu.open( event , payload )`), and each `onClick` receives it.
  - It stays on screen : without room, it opens on the other side of the point, then holds inside the window — and
    moves again when a sub-menu unfolds.
  - It is drawn in the browser's top layer (`popover="manual"`), inside an open `<dialog>` when its target sits in one.
  - It closes on `Escape` (the focus goes back to the target), a press outside, `Tab`, a scroll, a resize, the window
    losing the focus, and a choice. `↑` `↓` `Home` `End` move between the entries.
  - `Shift` + right click keeps the browser's menu (`shiftForNative`) ; a finger is not heard unless `touch` is on, a
    long press usually meaning something else on a touch screen.
  - Entries take `Dropdown`'s shape, plus `type : 'submenu'` (unfolds in place), `target` and `download` on a link.
    Dividers that would separate nothing are dropped.
  - A demo on the menus page of the lab, in French and English : cards with their menu, the area around them with its
    own, a target inside a modal.

## [0.55.2] — 2026-12-19

**A tab keeps its color.** A `LinkTabs` tab takes a `color` : the underline paints it while the tab is active, the
theme's `primary` without it.

### Added

- 2026-12-19 — **A color per tab in `LinkTabs`.** A tab's new `color` (any CSS color) paints the underline while that
  tab is active ; the underline slides to the next tab and takes its color. Without it, the theme's `primary` as
  before. A group takes its own `color`.
  - Demo : a « color per tab » bar on the tabs page of the lab.

## [0.55.1] — 2026-12-18

**A map that cannot start says so.** Without WebGL2, `Map` shows its empty state, titled by `failedLabel`, instead of
a blank frame ; `onError` receives the engine's errors.

### Fixed

- 2026-12-18 — **A map that cannot start says so instead of staying blank.** Without WebGL2 the engine throws when it
  is built ; its wrapper caught the error and logged it, and the frame stayed empty with nothing telling the reader
  why. `Map` now shows its empty state, titled by the new `failedLabel` prop (« Map unavailable on this device » by
  default).
  - A new **`onError`** prop receives every engine error, the failure to start included (its `target` is `null`) ; an
    `onError` passed through `mapProps` is still called. Without one, the running map's errors are logged as before.
  - Demo : a « map that cannot start » section on the maps page of the lab, through an engine that throws.

## [0.55.0] — 2026-12-18

**Select several rows and act on them together.** `useSelection` holds which keys are ticked — Shift + click, select
all, a reset when the list changes — `SelectionBar` shows how many and what can be done, and `useLongPress` starts a
selection with a finger. Everything is opt-in : nothing changes for an application that does not use them.

### Added

- 2026-12-18 — **Select several rows of a list and act on them together : `useSelection`, `SelectionBar`,
  `useLongPress`.** Everything is opt-in ; nothing changes for an application that does not use them.
  - **`hooks/useSelection`** — which keys are ticked, nothing else : `toggle`, `select`, `deselect`, `clear` ;
    **Shift + click** through `toggleRange( key , keys )`, from the anchor to the key in the order of the list on
    screen ; a « select all » box through `stateOf( keys )` (`all` / `some` / `none`) and `toggleAll( keys )` ;
    `keep( keys )` to keep ticked only the rows an action refused ; `resetKey` empties the selection when the list
    changes — read, not cleared by an effect, so the new list never shows the old selection. Changes are queued like
    any state update. Not `useSelectionDiff`, which measures attach / detach against a saved state.
  - **`helpers/selections/selectionRange`** and **`helpers/selections/selectionState`** (`SELECTION_ALL`,
    `SELECTION_SOME`, `SELECTION_NONE`) — the pure parts, tested.
  - **`components/lists/SelectionBar`** — the bar that takes the place of a list's tool bar during a selection :
    ✕ to clear, an optional « All » box (ticked, half ticked, clear), the count as a live region, the actions as
    `children`. Escape clears, unless it was pressed in a dialog or already handled (`clearOnEscape`). Words from
    `components.selectionBar`, English by default ; `label` replaces the count's text.
  - **`hooks/useLongPress`** — a finger that stays on an element (450 ms) : any movement past `tolerance` cancels it,
    so scrolling always wins ; the click that follows is swallowed in the capture phase ; the system's context menu
    stays shut during the press ; `vibrate` off by default ; a finger and a pen by default, a mouse on request
    (`pointerTypes`). On iOS the callout of an image or link needs `[-webkit-touch-callout:none]` on the element.
  - Lab : « Lists » shows a grid of files selected together — Shift / Ctrl / Cmd + click, long press, « All », a
    sort that empties the selection, two actions.

## [0.54.3] — 2026-12-18

**A link to the same path with another query goes again.** A link whose path was the page's swallowed its click,
the query left out — a breadcrumb's first step did nothing. Only a link to the very address on screen is blocked now.

### Fixed

- 2026-12-18 — **A link to the same path with another query no longer swallows its click.** `useActiveLink` blocked
  the click of any link whose path was the page's (`usePathname()`), the query left out : on `/library?folder=12`, a
  link to `/library` — a breadcrumb's first step, the root of a list — did nothing. The click now checks the whole
  address on screen (path and query, read from `window.location` when it happens) through a new helper,
  `helpers/routes/isSameAddress` : only a link to that very address is blocked. The order of the parameters does not
  count ; a link with a hash always goes. `isCurrent`, `isActive` and `ariaCurrent` still read the path. Every link
  built on the hook follows : `Link`, `LinkButton`, `BackLink`, `DockItem`.

## [0.54.2] — 2026-12-18

**An image viewer.** `ImageViewer` shows an image to look at closely — zoom, move inside it — and, as an option, an
album to go through ; `ImageViewerModal` puts it in a dialog : centred, as a side panel or over the whole window.
Everything is opt-in : nothing changes for an application that does not use them.

### Added

- 2026-12-18 — **An image viewer : `ImageViewer` and `ImageViewerModal`.** An image to look at closely — zoom into it,
  move inside it — and, as an option, an album to go through. Everything is opt-in ; nothing changes for an
  application that does not use them.
  - `components/images/ImageViewer` — fills the box it is given. Zoom (`zoom`, on by default, up to `maxZoom`) : the
    wheel at the pointer — in a dialog or in full screen ; on a page the wheel scrolls the page and zooms with Ctrl or
    ⌘ held, or with a trackpad's pinch —, two fingers on a touch screen, a double click or a double tap (×2 and
    back), the toolbar's − / + / fit, and a drag to move once zoomed ; `minZoom` (`1`, the image fitted ; below,
    smaller than the frame) and `maxZoom` bound it, and `toolbarProps.showZoomLevels` (off by default) turns the
    percentage into a list of levels to pick from (`zoomLevels`), which may hold « Real size » (`ZOOM_ACTUAL_SIZE`) :
    one pixel of the copy shown for one pixel of the screen. Navigation (`navigation`, off by default) :
    side buttons, ← / →, Home / End, a swipe while not zoomed, a counter « 3 / 19 » ; `loop`, `preload` (neighbours
    read ahead) and `onReachEnd` for a host loading its images by pages. Index controlled (`index`,
    `onIndexChange`) or not (`defaultIndex`). The toolbar (`toolbar` : `'top'`, `'bottom'` or `false`) drops each
    control through `toolbarProps` (`showZoom`, `showCounter`, `showFullscreen`) and takes the host's own buttons
    (`actions`). A full-screen button covers the application's window — not the browser's full screen —, portaled
    into its `<dialog>` when it sits in one ; Escape leaves. `renderItem` draws a slide itself (not zoomed),
    `caption` shows the item's caption, `ref` gives `next`, `previous`, `goTo`, `zoomIn`, `zoomOut`, `zoomTo`,
    `reset` and `toggleFullscreen`. A viewer holding the keyboard on a page is outlined — 1 px of the primary colour
    at 40 % ; `className` changes it (`focus-within:outline-secondary/60`, `focus-within:outline-2`,
    `focus-within:outline-transparent`) ; a dialog's viewer shows none.
  - `helpers/images/intrinsicWidth` — the width, in pixels of the file, of the copy an `<img>` shows : with a
    `srcset`, `naturalWidth` is divided by the density the browser chose ; the copy's `w` or `x` descriptor gives
    it back. A placeholder while an image loads ; an image that cannot be read says so, and the
    navigation goes on.
  - `components/images/ImageViewerModal` — the viewer in a dialog opened with `useModal`, in the `presentation` the
    screen chooses : `'modal'` (default, centred, the whole screen below `fullScreenBreakpoint`), `'panel'` (a side
    panel) or `'fullscreen'` (the whole window at once). The title follows the image shown ; the viewer takes the
    focus when the dialog opens, so the keys work at once. `IMAGE_VIEWER_PRESENTATIONS` is exported with it.
  - Copy under `components.imageViewer`, in French and English. A demo on the lab's Images page : one image, an
    album, zoom levels within chosen bounds, the three presentations, an album loaded by pages.

## [0.54.1] — 2026-12-18

### Fixed

- 2026-12-18 — **`UploadQueue` : no remove button on a file sent.** Beside a file now on the server, the cross read as
  « delete it », where it only took the line out of the list. A sent line now goes with `queue.clear()` ; a file
  ready, refused, failed or cancelled keeps its cross. Seen in a consuming application.

## [0.54.0] — 2026-12-18

**Upload files and follow each one.** A minor : four new pieces send what `FileDropzone` takes — `uploadFile` (one
file, with its progress), `useUploadQueue` (the queue, its states and its gestures), `UploadQueue` (the queue on
screen, a bar per file and one for the whole) and `useFileDrop` (any element as a drop target). Nothing changes for an
application that does not use them ; `FileDropzone` looks and behaves as before.

### Added

- 2026-12-18 — **Upload files and follow each one : `uploadFile`, `useUploadQueue`, `UploadQueue`, `useFileDrop`.**
  `FileDropzone` takes files and leaves the sending to the application ; these four pieces are that sending.
  - `helpers/net/uploadFile` — sends one file in a multipart form by `XMLHttpRequest`, the only way to measure the
    bytes sent : `onProgress( { loaded , total , ratio } )`. It resolves `{ status , ok , data , text }` for EVERY
    status — a `409` or a `507` is an answer the caller reads, not an exception — and rejects with an `AbortError`
    on `signal`, a `TypeError` on a network failure or a timeout. The fields go before the file.
  - `hooks/useUploadQueue` — a queue of files, each `ready`, `waiting`, `sending`, `processing` (all bytes sent, no
    answer yet), `done`, `refused`, `failed` or `cancelled`, with `add`, `start`, `cancel`, `retry`, `remove`, `clear`
    and `reset`. The sending is the host's (`send( item , { onProgress , signal } )`) ; `settle( answer )` says what
    an answer is worth, and `stop` holds the whole queue — a full server, an ended session — until `start()`. Three
    choices are the screen's : `concurrency` (one after the other by default, or several at once), `autoStart`
    (off by default : the files wait `ready`, to be looked at, then `start()`), and how many files it takes. `total`
    is the progress of the whole, counted in bytes ; `counts` the items in each state ; an image gets a `preview`,
    released with its item. `UPLOAD_STATUS`, `UPLOAD_VERDICTS` and `defaultUploadSettle` are exported with it.
  - `components/media/UploadQueue` — shows the queue : a bar for the whole when more than one file is on the way
    (« 3 / 5 files · 62 % · 18 MB of 29 MB »), then a line per file with its thumbnail or icon, its weight, its state,
    its bar while it leaves (indeterminate while the server works on it), and its gestures. `describe( item )`
    replaces the words of a state — the reason of a refusal ; `action( item )` adds a gesture of the host's. Copy
    under `components.media.uploadQueue`, in French and English.
  - `hooks/useFileDrop` — makes any element a drop target for files (`dropProps`, `dragging`, `fits`), a list or a
    grid where `FileDropzone` is a zone of its own ; while enabled, a file dropped beside it is ignored instead of
    opened by the browser. A drop zone inside the target keeps its files : an event a child already handled is left
    alone, so a file dropped on the zone is taken once.
  - `components/media/fileTypeIcon` — the icon of a file by its MIME type, taken out of `FileDropzone`, which now
    uses it.

  A demo on the drop zone page : a queue fed by a zone and by files dropped anywhere on the card, against a
  pretended server whose answer can be chosen, with the three choices to switch. Tests on `uploadFile`.

## [0.53.2] — 2026-12-17

**A button without a `path` keeps its own name.** A patch : `Button`, `LinkButton`, `SwapButton`, `NetworkState` and
`UrlSearch` no longer read the root of the locale bundle when they are given no `path`, so an application's `title`
there no longer names every button for a screen reader. Nothing to change in a consuming application.

### Fixed

- 2026-12-17 — **A `Button` without a `path` no longer takes the application's title as its name.** `useI18n` with
  no path returns the whole locale bundle, and `Button` read `label`, `title` and `tooltip` from what it got : when
  the bundle's root holds a `title` — an application's title, most of the time — every `<Button>` given only
  children was rendered with `aria-label="<that title>"`, which replaces its visible text for a screen reader. A
  component now reads its own keys only when it has a `path` ; the hook is still called on every render. Same fix,
  same cause, in :
  - `LinkButton` — the same `aria-label` on every link button without a `path` ;
  - `SwapButton` — the root `title` named the toggle's checkbox ;
  - `NetworkState` — the root `title` replaced « Online » / « Offline » in the badge's `title` ;
  - `UrlSearch` — a root `search.placeholder` was taken as the field's own, before the `components.input` one.

  Seen in a consuming application, where two buttons with text were read out as the application's name. Covered by
  tests on `Button`, `SwapButton` and `NetworkState`.

## [0.53.1] — 2026-12-16

**A modal opened on mount keeps its entry transition.** A patch : `useModal` lets the browser style a freshly attached
node closed before opening it, so a `SidePanel` mounted already meaning to be open slides in like one opened by a
click. Nothing to change in a consuming application.

### Fixed

- 2026-12-16 — **A modal opened on mount keeps its entry transition** (`useModal({ openOnMount : true })`, or `open()`
  asked before the node is attached). The node was opened on the very commit that attaches it : the browser had
  never styled it closed, so it landed already open — a `SidePanel` did not slide in, a centered `Modal` did not
  zoom, only the backdrop faded. The hook now reads the node's box before opening it, so the closed state is styled
  first and daisyUI's transition runs from it. Seen in a consuming application whose side panel is mounted by a
  search parameter. Demo : « Transition d'entrée » on the side panel page, a panel already mounted beside one
  mounted by the click.

## [0.53.0] — 2026-12-14

**`motion` moves to 15.** A major of a published dependency, hence a minor release : the library's code does not
change, and what it renders looks the same — an `opacity : 0` on mount is now `0.001`, an exiting element of
`AnimatePresence` is `inert`, and `layout` loads on demand for a lighter first bundle. An application that also
depends on `motion` should move to 15 together with this release, or it ships two copies.

### Changed

- 2026-12-14 — **`motion` 13.5.1 → 15.0.2** (`^15.0.2`, a published dependency ; `framer-motion`, `motion-dom` and
  `motion-utils` follow in 15, nothing else moves in the lockfile). No code change : the library only uses
  `motion/react` (`motion.*`, `motion.create`, `AnimatePresence`, `layout` / `layoutId`), none of the internal APIs
  14.0 removed. What 15 changes in what the library renders :
  - an `opacity : 0` on mount is rendered as `0.001` (`FadeIn`, the `Slide*` family, `ScrollReveal`, the splash
    screen, the toasts) : no visible difference ;
  - `AnimatePresence` sets `inert` on an exiting element : a toast on its way out no longer takes a click ;
  - `layout` and `drag` load on demand, for a lighter first bundle (the `LinkTabs` underline and the toasts' reflow
    use `layout`) ;
  - the fixes of 14.x around `AnimatePresence`, `popLayout` and `layoutId`.

  An application that also depends on `motion` should move to 15 in the same step : otherwise it ships two copies.

## [0.52.3] — 2026-12-14

A maintenance release. **`PdfToolbar` keeps the keyboard focus** on the button just pressed — a page
turn or a zoom step no longer drops it — and the
`clearCache` server action is now `async`, as Next requires. The published dependencies take
their minor and patch updates (`@dnd-kit` 0.5.4, maskito 5.7…), the peer ranges do not move,
and the development side moves to Biome 2.6.11 and Next 16.5.1. Nothing to change in an
application.

### Changed

- 2026-12-14 — **Dependencies**, all within their major :
  - published with the library : `@dnd-kit/helpers` and `@dnd-kit/react` 0.5.0 → 0.5.4 (still pinned), `@maskito/core`,
    `@maskito/kit` and `@maskito/react` 5.7.0, `chroma-js` 3.3.0, `flag-icons` 7.8.0, `html-react-parser` 6.1.12,
    `sanitize-html` 2.18.2, `tailwind-merge` 3.7.3 ;
  - development and lab only : `next` 16.5.1, `daisyui` 5.8.3, `maplibre-gl` 6.22.0, `react-pdf` 11.1.0,
    `@react-pdf/renderer` 4.9.2, `fake-indexeddb` 6.2.9, `@types/node` 26.6.12, `sharp` 0.35.6 (the one Next 16.5.1
    asks for : a single copy in the lockfile).

  The `peerDependencies` keep their minimums (`next ^16.0.0`, `daisyui ^5.0.0`…) : an application on an older minor
  still installs the library. `motion` stays on 13 : 15 is a major, for its own release.
- 2026-12-14 — **The lab turns off the agent files of Next 16.5** (`next.config.mjs`) : `agentRules : false` (no
  `AGENTS.md` written at the root on every `next dev`) and `experimental.agentUpgrade : false` (`next dev` and
  `next build` no longer query the npm registry for a vulnerability notice, then stop on a prompt or fail). Its first
  run also wrote a `"packageManager": "yarn@…"` field into `package.json` : removed, the library uses Bun.

- 2026-12-14 — **Biome 2.6.11** (was 2.5.13, still pinned ; development only, nothing changes in the published
  package). `biome.json` :
  - **the formatter is off** (`formatter.enabled : false`). Its default output cannot write the library's style (a
    space before `;`, aligned `:`, spaces inside calls) : `bun format` would rewrite every file, and `bun lint`
    reported every file as unformatted, burying the real diagnostics. From 2.6 it also formats Markdown and YAML ;
  - `rules.preset : "recommended"` replaces `rules.recommended : true`, deprecated in 2.6 ;
  - `css.parser.tailwindDirectives : true` : the Tailwind 4 directives (`@theme`, `@source`, `@plugin`…) are no
    longer reported as parse errors ;
  - the schema points at 2.6.11.

  Lint, read only, before and after : the same rules with the same counts, plus four rules new in the recommended
  set — `noComponentHookFactories` (`PdfToolbar`), `useReactAsyncServerFunction` (`helpers/clearCache.js`),
  `useMathMinMax` (`Tabs`), and `noUnknownPseudoClass` on `:global(…)` in two CSS Modules (a false positive). All
  four are handled below.
- 2026-12-14 — `biome.json` : **`css.parser.cssModules : true`**. Biome is meant to turn the CSS Modules syntax on
  by itself for a `*.module.css` file, but 2.6.11 still reported `:global(…)` as an unknown pseudo-class in
  `InputActions.module.css` and `Markdown.module.css` (3 errors). An `overrides` entry limited to `*.module.css` is
  not honoured by the rule either : the setting is global. No other CSS file of the library uses that syntax.
- 2026-12-14 — `Tabs` : when no tab is enabled, the keyboard falls back to the first one through
  `Math.max( index , 0 )` instead of a ternary. Same behaviour.
- 2026-12-14 — Lab, cards page : `CardImage` passes `sizes` (`384px` by default, the widest card of the page) to
  its `fill` picture. Next no longer warns about a `fill` image without `sizes`, and no longer serves its widest
  variant.

### Fixed

- 2026-12-14 — **`PdfToolbar` : a button no longer loses the keyboard focus when pressed.** Its buttons came from a
  component declared inside the bar, a new type on every render : each page turn or zoom step rebuilt every button,
  so after « Next page » the focus was gone and the reader had to tab back to it. The button is now a module-level
  component, `PdfToolButton` (internal). Same look, same tooltips.
- 2026-12-14 — **`helpers/clearCache` is now `async`.** A function exported from a `'use server'` file is a Server
  Function, and Next refuses one that is not asynchronous : an application importing it would fail to build. Nothing imports it yet.

## [0.52.2] — 2026-12-14

A small release for **the update dialog of an installed application**. After a release, a page
loaded or reloaded already runs the new build : only its service worker is behind. `UpdateModal`
no longer announces the version that page already runs — the worker takes over in silence — and
keeps the dialog for a page still running an older build, now also when another tab swapped the
worker. Nothing to change in an application that passes `currentVersion`.

### Fixed

- **`UpdateModal` no longer announces the version a page already runs.** After a release, a page
  loaded or reloaded comes from the network in the new version, while the worker of the previous
  one still controls it : the new worker parked in `waiting`, and the dialog said « 0.2.0 → 0.2.0 »
  to everyone, once per release. `useServiceWorkerUpdate` now reads the served version **before**
  announcing anything : equal to `currentVersion`, the waiting worker is activated in silence and
  `updateAvailable` stays `false` ; different, or unknown on either side, the update is announced as
  before — with its number already known, instead of `…` while the manifest was being read.
- **A tab left open on an older build is told when another tab swaps the worker.** Once a newer tab
  has activated the new worker, the old tab has no worker left waiting ; the hook now listens to
  `controllerchange` (ignoring the first install and its own swaps), reads the served version, and
  announces it if it differs. « Reload » then simply reloads.

## [0.52.1] — 2026-11-24

A small release for **search fields**. `InputSearch` no longer lets the browser drop its list of
past entries under the field : in a search they matched nothing the list held any more, and hid
its first results. Every search built on it follows, with nothing to change in an application.

### Changed

- `InputSearch` turns the browser's suggestions off by default (`autoComplete="off"`) : a search
  is not a form, and what was typed in it once says nothing of what the list holds now — the
  browser's list of past entries also covered the first results. Every component built on it
  follows (`UrlSearch`, `PagedPickerModal`, `OptionPickerModal`, `ChecklistPanel`,
  `RemoteFilterPicker`, `AssignmentList`). A caller passing its own `autoComplete` still wins.

## [0.52.0] — 2026-11-23

A release **for pages built once and served from the CDN**. `initServerI18n` takes `static`, so
the server side of the translations stops reading the language cookie — the one read that made
every page of an application render on demand ; `LangProvider` then sets `<html lang>` itself
when the client restores the language ; and the `Drawer` shell no longer leaves a prerendered
page to the client. `static` is off by default : an application that reads the cookie on the
server keeps doing so.

### Added

- 2026-11-23 — **`initServerI18n` takes `static`** (off by default). With it, `getServerI18n()`
  and `getServerLang()` answer in `defaultLang` without reading the language cookie, so the
  pages that call them can be prerendered ; the client restores the stored language on its own.
  The locale guide has the trade-off.

### Changed

- 2026-11-23 — **`LangProvider` keeps `<html lang>` in step with the language.** The attribute
  was written by the server only, so a language chosen in the page left it stale until the next
  full render.
- 2026-11-23 — **`Drawer` no longer keeps its page from being prerendered.** Its scroll reset
  reads the search parameters, which left the whole shell to the client on a static page ; it
  now sits in a component of its own under a `Suspense`. Same props, same behaviour.
- 2026-11-23 — The lab is served as static pages : its root layout no longer reads the language
  cookie, its 404 is a `not-found` page rather than a catch-all route, and a `robots` file
  keeps crawlers off the demonstration endpoints.

## [0.51.0] — 2026-11-23

A release **for a bottom bar built around its main action**. A `DockItem` can be that action — a
filled round raised above the dock — and carry a count pill on its icon ; the `Dock` hands its
container an element or a component (`as`), a `ref` and any other prop, so it can be a `nav`
landmark or animate itself while staying fixed ; and `items={[…]}` stops dropping the keys it did
not name. Everything is off by default : no existing dock changes.

### Added

- 2026-11-23 — **`DockItem` takes a count pill** (`badge`). A number or a string is drawn in a
  small pill on the icon's top corner (`badgeColor`, `primary` by default ; `badgeClassName` for
  more) ; a node is drawn as is ; `null`, `undefined` or `false` draws nothing, and a `0` passed
  is shown. The pill is hidden from screen readers : the item's name says the count. No more
  `Indicator` around the icon by hand.
- 2026-11-23 — **`DockItem` can be the screen's main action** (`featured`, off by default) : a
  filled round (`color`, `primary` by default) raised above the dock's top edge — the « + » of a
  bottom bar. It is never active, and its label names the control instead of being printed.
- 2026-11-23 — **`Dock` passes props to its container** : `as` (`'nav'` for a landmark, or a
  component such as `motion.nav`), a `ref`, and the rest (`aria-label`, `role`, `data-*`, props
  of an animation). A `style` is merged with the keyboard lift. Animating the dock itself keeps it
  fixed, with its spacer and its keyboard avoidance — an animated wrapper made it `relative` and
  lost both.
- The lab's Dock page shows a central action, the pills, and a dock that rises as a `nav`.

### Fixed

- 2026-11-23 — **`Dock items={[…]}` dropped every key it did not name.** In the navigation variant,
  `exact`, `aria-label` and `data-*` reached the item only through the composable form ; they — and
  the new `badge`, `featured` and `color` — now go to each `DockItem`. A `Button`'s `loading` and a
  string `style`, meaningless on a dock link, are left out.

## [0.50.0] — 2026-11-23

A release **for a picker field that is nothing but a question**. `PickerTrigger` can open from its
whole box rather than from its button alone, and take another glyph than the pencil for a button
that looks for something rather than edits it — both off by default. The lab moves to Next.js
16.4.6 for seven advisories, and to Tailwind CSS 4.3.5 with daisyUI 5.8.2 ; building it now
needs Node.js 22.12 or later.

### Added

- 2026-11-23 — **`PickerTrigger` can open from its whole box** (`clickable`, off by default :
  nothing changes until it is asked for). The box then shows a pointer and a hover tint, and a
  touch anywhere on it opens the picker — for a field that is nothing but a question. The
  button stays the one focusable control, so the keyboard and screen readers see no change.
  Keep it off when `content` holds anything interactive.
- 2026-11-23 — **`PickerTrigger` takes the button's glyph** (`icon`, `MdEdit` by default), for
  a field whose button looks for something rather than edits it. The lab's pickers page shows
  both options on the member field.

### Changed

- 2026-11-23 — **Tailwind CSS 4.3.5 and daisyUI 5.8.2 for the lab** (4.3.3 and 5.7.50 before),
  moved together. Every Tailwind from 4.3.4 requires lightningcss 1.33.0, which read two rules
  of daisyUI's `join` (a relative selector inside `@scope`) as empty selectors and printed
  « Found 2 warnings while optimizing generated CSS » ; daisyUI 5.8.1 rewrites them as
  `:where(:scope > …)`. With them : lightningcss 1.32.0 → 1.33.0 and `magic-string` 0.30.21 →
  1.4.5 (only `@tailwindcss/node` uses it). The `tailwindcss` and `daisyui` peers stay `^4.0.0`
  and `^5.0.0`.

  🚨 **Building the lab now needs Node.js 22.12 or later** (or 20.19 on the 20 line) :
  `@tailwindcss/node` loads `magic-string` 1.x, an ES module only, with `require()`, and an older
  Node fails every stylesheet with « require() of ES Module … not supported ». After switching
  Node, clear `.next/cache/turbopack`, which replays the failure otherwise.

### Security

- 2026-11-23 — **Next.js 16.4.6 for the lab** (16.4.3 before). Seven moderate advisories touch
  16.3.0 to 16.4.4 and are fixed from 16.4.5 : information disclosure across root params when a
  `use cache` function is called through `unstable_cache()` (GHSA-mfr8-8qww-v76h), cache leak
  across root param values in nested `use cache` functions (GHSA-vc7v-qv4w-wrv8), cross-user
  cache disclosure and poisoning with binary arguments (GHSA-rhh4-g77r-r9qj), cache poisoning of
  shared fallback shells in Cache Components (GHSA-vvgp-ww4w-46vf), an SVG rejection bypass in
  the image optimization (GHSA-7qx7-33qx-rqx2), HttpOnly cookie exposure on Edge runtime routes
  (GHSA-f3mh-rxg3-f5g2), and cross-client response injection in self-hosted applications
  forwarding fetched responses (GHSA-pc58-hwjq-p385). Patch release, no migration step ; the
  `next` peer stays `^16.0.0`. `bun audit` is back to the one known advisory
  (`postcss-selector-parser`, build only).

## [0.49.0] — 2026-11-04

A release **for the way back from a record opened elsewhere than its list**. The previous-path
provider can keep a short trail of the pages visited in the tab, and `useOriginUrl` reads it to
name the page the reader came from before a run of sibling records — so a back link can lead
there, beside its link to the list. The lab also moves to Next.js 16.4.3 for three security
advisories.

### Added

- 2026-11-04 — **`PreviousPathProvider` keeps a trail, on request** (`trailLimit`, `0` by
  default : nothing changes until it is asked for). The context now also publishes `trail`, the
  last pages visited in the tab, oldest first. A query-only move replaces the last entry ; the
  browser's own back and forward (`popstate`) cut the trail back to the last visit of the page
  they lead to ; every other move — a link to a page seen earlier included — adds a step, so a
  record opened again from another page now comes from that page. The oldest entry drops out
  beyond the limit. It lives in memory : a reload starts a new one.
- 2026-11-04 — **`useOriginUrl( scope )`** (`contexts/previousPath`) and the pure
  **`resolveOriginUrl( trail , scope )`** (`helpers/routes`) : where the reader came from before
  reaching the records under `scope`, past every sibling record. `null` when the reader came
  through the list itself — a smart link to the list already says it — or from nowhere. A record
  opened from a cross-reference or a dashboard can then link back there, beside its link to the
  list :

  ```jsx
  const originUrl = useOriginUrl( '/articles' ) ;

  { originUrl && <BackLink href={ originUrl } label="Back" /> }
  <BackLink smart href="/articles" label="All articles" />
  ```
- 2026-11-04 — **`nextTrail( trail , url , limit )`** and **`pathnameOf( url )`**
  (`helpers/routes`), the two pure pieces the trail is built on. `resolveSmartHref` now reads
  `pathnameOf` instead of its own private copy — same behaviour.
- 2026-11-04 — The lab keeps a trail of twenty pages, and the smart back link demo
  (Components › Buttons) gained an « Origin of a record » block. The « Navigation Links » demo
  on the same page now follows the language of the interface (`demo.links.navigation`).

### Security

- 2026-10-24 — **Next.js 16.4.3 for the lab** (16.3.8 before). Three advisories of 2026-10-22
  touch every 16.x up to 16.4.0 and are fixed in 16.4.1 : remote code execution in `use cache`
  functions returning typed arrays (GHSA-673q-mjm6-r5xr, critical), remote code execution in the
  Image Optimization API with SVG files (GHSA-2464-fhr4-w9xw, critical — already covered here by
  `sharp` 0.35.5) and a denial of service through Server Actions (GHSA-p3m5-59mp-jv5r, high, no
  workaround). React and React DOM move to 19.3.1.
- 2026-10-24 — **The lockfile is refreshed** : `bun audit` goes from 19 advisories to 1.
  `postcss` 8.5.31, `nanoid` 3.3.20, `source-map-js` 1.2.2, `browserslist` 4.29.4,
  `baseline-browser-mapping` 2.11.32 and `fast-uri` 3.1.9 replace the vulnerable versions ;
  every other move stays within the declared ranges (webpack 5.112, behind `raw-loader`, among
  them). Left : `postcss-selector-parser` 6.0.10 (moderate, CPU on crafted selectors), pinned
  exactly by `@tailwindcss/typography` 0.5.20 and only run on our own stylesheets at build time.

### Upgrading

- **The `next` peer stays `^16.0.0`** : it is the floor the library needs, not the version to
  run. An application on Next 16 below 16.4.1 should upgrade its own `next` — the advisories
  above are in the framework, not in this library.
- Patch floors raised in the library's dependencies : `flag-icons` ^7.6.0, `html-react-parser`
  ^6.1.9, `react-is` ^19.3.1, `react-syntax-highlighter` ^16.1.2, `sanitize-html` ^2.18.1.

## [0.48.0] — 2026-10-17

A release **for the outbox meeting a real API**. The offline core can at last be imported by an
application : 0.47.0 shipped without `oihana-next-ui/offline/*` in its exports. A refusal now
gives its reason whatever the shape of the server's error — a numeric `code` is no longer taken
for one — and a server that asks to wait is obeyed : the whole queue pauses for the time it
said, and that wait never counts against the item.

### Added

- 2026-10-17 — **The outbox waits when the server says so** (`Retry-After`). `httpTransport`
  reads the header of a refusal — seconds or an HTTP date, `parseRetryAfter()` — and hands it
  to the queue as `retryAfter` (milliseconds) ; another transport throws the same field. A retry
  so timed is tried again when the server said, capped by `backoff.max` (15 min), **counts no
  attempt** — a send still being handled by the server can no longer be refused as `exhausted`
  while it succeeds — stops the round and **pauses the whole queue** until then (`holdUntil`,
  kept in IndexedDB, shared by the tabs) : a rate-limited server is not sent the rest of the
  queue in the meantime. `nextWakeAt()` never answers before the pause ends. Without the
  header, nothing changes. Called from another origin, the API must expose the header
  (`Access-Control-Expose-Headers: Retry-After`).

### Fixed

- 2026-10-17 — **The offline core can be imported** : `./offline/*` was missing from the
  `exports` of `package.json`, so `oihana-next-ui/offline/outbox/httpTransport` and the other
  paths of the 0.47.0 documentation could not be resolved by an application. The release
  regenerates the exports from `scripts/generate-exports.js`, which did not list `offline` and
  dropped the entry at the version bump : the script lists it now.
- 2026-10-17 — **The outbox reads the reason of a refusal**. `readError()`, in `httpTransport`,
  now takes the code from `reason`, else from a `code` that is a string — a numeric `code` is the
  HTTP status copied and is ignored, where it used to land in `lastError.code` as a number and
  never matched the application's `reasons`. The message comes from `details`, else `detail` (RFC
  9457 Problem Details), `message`, `title`, then the status text — and `HTTP <status>` when that
  text is empty, as it always is over HTTP/2. The `{ code , message }` and
  `{ error : { code , message } }` bodies read as before.
- 2026-10-17 — **A server reason `timeout` no longer means a retry** : only the transport's own
  timeout (status 0) does ; a server's answer is classified by its status.

## [0.47.0] — 2026-10-15

A release **for working without a network**. A screen on a dock, in a van or in a cellar loses
the network and keeps working : what is done waits on the device and leaves in order when the
server answers, never twice ; what was seen or prepared is read and searched on the device ; a
page never opened shows the application's words, not the browser's error screen. The outbox and
the reserve share one IndexedDB database, through `idb` — the only new dependency — and their
core imports no React. The README and the wiki now open on everything the library does offline.

### Added

- **An outbox : writing without a network** (`oihana-next-ui/offline/*`). A queue of intentions
  kept on the device in IndexedDB, sent in order when the server can be reached, each with an id
  born on the device that goes out as `Idempotency-Key` — the server answers a replay with what it
  answered the first time, so a send cut mid-way never creates twice. `idb` (~1 KB gzip) is the
  only new dependency.
  - `createOutbox( { repository , send , scope , onSettle , onConflict , … } )` : `enqueue` ,
    `list` , `counts` , `retry` , `remove` , `clear` , `drain( { online } )` , `subscribe` ,
    `setScope` , `getLastSyncAt`. No React : the app decides when to drain.
  - **The rules**, pure and tested : oldest first among the due items ; `dependsOn` waits for a
    result and hands it to `send` as `refs` (a quote's server key into its lines), and blocks when
    the dependency fails — retried, it unblocks the chain ; `after` waits for an item to be over,
    whatever its outcome ; a new pending item of the same `kind` and `target` replaces the old one
    (an item on its way is waited for instead) ; a network failure or a 401 stops the round and
    counts no attempt ; 408 / 425 / 429 / 5xx back off (30 s doubling to 15 min, ± 20 %) until
    `maxAttempts` (10), then `rejected` as `exhausted` ; 409 and 412 are a `conflict` the app may
    settle with `onConflict` ; any other 4xx is `rejected` with the API's `code` ; an item left
    `posting` goes back to pending after `claimTimeout` ; delivered items keep their result for
    `keepDone` (24 h) ; `scope` keeps the items of another account and never sends them.
  - **Files** are stored as `ArrayBuffer`s beside the item, in the same transaction — never a
    `Blob`, which WebKit may invalidate. Beyond `softLimit` (200 MB) files are refused with a
    `quota` error, JSON never is. Storage persistence is asked at the first item queued.
  - `httpTransport( { base , headers , prepare , timeout } )` : JSON, or multipart when files are
    queued (the body in `payload`, each file under its field) ; the headers are read at each send ;
    `prepare( item , refs )` rewrites a request with the results of its dependencies ; a refusal
    throws `{ status , code , message }` read from the answer.
  - `openOfflineDb( name )`, `idbRepository( db )`, `memoryRepository()` (tests, server render),
    `persistStorage()`, `estimateStorage()`.
  - `src/offline/` imports nothing but `idb` and itself — no React, nothing else of the library —
    and a test keeps it so.
- **`OutboxProvider` and `useOutbox`** (`contexts/outbox`) : the outbox of an application, mounted
  once near its root. Opens the IndexedDB database `name` (a memory queue where IndexedDB is
  missing) and sends what is due — at mount, when the server answers again (`useOnline`), when the
  page comes back to the foreground, when a backed-off item comes due, every `interval` while items
  wait, right after an item is queued ; never offline. One tab sends at a time (`navigator.locks`),
  every tab sees the queue change (`BroadcastChannel`). `send`, `onSettle` and `onConflict` are
  read at each use ; `scope` follows the signed-in account ; `online` forces the network state.
  `useOutbox()` gives `{ ready , online , draining , items , counts , lastSyncAt , scope , enqueue ,
  retry , remove , clear , drain }`, or `null` outside a provider.
- **`OutboxBanner`** (`display`) : what the outbox holds, in one sentence — nothing while it is
  empty (unless `showIdle` : « All your actions are sent. »), the actions waiting (offline : « sent
  when the network is back »), the first refusal with its reason and a button to `onOpen`. Built on
  `Alert`, read politely (`role="status"`), never a toast. Each prop (`online`, `pending`,
  `rejected`, `conflicts`, `lastSyncAt`) takes over from the provider.
- **`OutboxList`** (`display`) : the actions, newest first — named by kind (`labels`, `describe`),
  their status, why they did not leave (`reasons` gives the API's codes the app's words), the next
  attempt ; **Retry**, **Abandon** (pressed twice, no dialog), **Open** for a sent one. Another
  account's actions are listed apart, untouchable.
- `outboxErrorText( item , { errors , reasons } )` (`helpers/outbox`) : the sentence of a failure,
  shared by the banner and the list. Labels in `components.outbox` (fr / en).
- **A reserve : reading without a network** (`oihana-next-ui/offline/store/*`). The records an
  application keeps on the device — what a page saw, what a morning prepared — read and searched
  when the server cannot answer.
  - `createStore( { repository , ttl , softLimit , locale } )` : `remember( kind , key , value ,
    { pinned , token , ttl } )`, `rememberMany` (a day at once, one notification), `read` →
    `{ value , seenAt , expired , pinned , token }`, `list`, `forget`, `pin`, `clear`,
    `subscribe`. An expired record is still read ; `token` is the application's mark of freshness,
    kept untouched.
  - `sweep( { keep } )` : the expired records first, then — over `softLimit` (100 MB) — the oldest
    seen, a tenth at a time ; never a pinned record, never one in `keep`.
  - **Searching offline**, `query( kind , { text , where , sort , limit , offset } )` → `{ items ,
    total }` : every word in the declared fields, accents and case ignored ; `where` by value, list
    or operators (`gt`, `gte`, `lt`, `lte`, `ne`, `in`) on dotted paths ; several sort keys, texts
    in the order of the language. `describe( kind , { text , where , sort } )` declares the fields.
    Not the server's query language : a simpler search, over what the device holds.
  - `idbStoreRepository( db )`, `memoryStoreRepository()`. The database moves to version 2 : a
    device holding a queue under version 1 keeps it, and an older tab closes its connection rather
    than blocking the upgrade.
- **`OfflineStoreProvider`**, **`useOfflineStore`**, **`useOfflineRecord( kind , key )`**,
  **`useOfflineQuery( kind , request , { enabled } )`** : the reserve in React — the outbox's
  database, swept at mount and every hour, never a record a waiting action `uses` ; every tab sees a
  record change ; the request of `useOfflineQuery` compared by value.
- An outbox item may declare **`uses : [ [ kind , key ] ]`**, the reserve records it needs : kept
  while it waits.
- **An offline shell** (`pwa.offlineShell`). With `"offlineShell" : "/offline"` in the `pwa` block,
  `oihana-inject-version` gives the caching worker a page of the application to keep at install —
  with the scripts and styles its HTML names — and a navigation that fails goes to it :
  `/offline?from=<the page asked for>`, by a redirect, so the address and the page agree for Next's
  router. A page already visited still opens from its copy. Without a shell, the worker falls back
  on the home page if kept, then on a short page of its own, never the browser's error screen. The
  injector refuses a shell that is not a path of the application.
- **The caching worker keeps Next's scripts and styles** (`/_next/static/`), cache first : their
  names change with every build, so a kept copy never goes stale, and a page visited now runs
  offline, not only its HTML. The application's images, fonts and manifest are kept too, network
  first. It no longer keeps an error answer as a page.
- **A page reached by a link opens offline after a reload.** `next/link` fetches a page's data,
  never its HTML, so the worker only ever kept the pages typed, reloaded or opened first.
  `useServiceWorkerPageCache` — used by `ServiceWorker` and `useServiceWorkerUpdate`, nothing to
  add — posts each page shown to the worker (`CACHE_PAGE`), which fetches and keeps its HTML once
  per page and per version, in the background ; a redirect is not kept. The minimal worker ignores
  the message.
- **Wiki** : `wiki/offline` — everything the library does offline at a glance ; the queue, the two
  transports (an HTTP API, Server Actions by kind), dependencies and their results, replacement,
  what the server has to do, what a failure becomes ; the reserve, and searching offline ; the
  shell. **README** : a « Works offline » feature and an « Offline » section that lists every
  piece, `offlineShell` documented with the `pwa` block.
- **Lab** : an outbox mounted over every showcase page, its banner at the top of the page and a
  toast for a refusal, wherever it happens. The Receiving scenario queues the signed receipt with
  the photo of the delivery note, and its journal follows the send. Modules › Offline › Outbox, a
  test bench : receipts, a refused one, conflicts, a flaky server, a quote and its dependent lines,
  a replacement, a correction on its way, a simulated cut, two accounts, a replayed key — with the
  banner, the list, a counter on an icon and the queue as it is stored. And `POST
  /api/outbox/[kind]`, a test route that remembers the idempotency keys and refuses on demand
  (`?fail=`, `&times=`, `?delay=`). Modules › Offline › Reserve : two hundred parcels of wood
  searched on the server online and in the reserve offline — « Prepare my day », the record seen
  at a given time, the real-time filter greyed out offline, what the reserve keeps and its sweep —
  on `GET /api/offline/parcels`. And its shell, `/offline` : the page asked for and **Retry**,
  what waits to be sent, what can still be read.

### Upgrading

- **`idb` is a new dependency** (ISC, ~1 KB gzip) : IndexedDB for the outbox and the reserve.
  Nothing to do.
- **An application with `pwa.offline` gets a worker that keeps `/_next/static/`** after the next
  `oihana-inject-version` : pages visited open and run offline. Nothing to do ; the cache is still
  named after the version and emptied at each release.
- **To show a page of yours when a navigation fails** : write it (`app/offline/page.js`, for
  instance — what waits in the outbox and what the reserve holds make it useful), add
  `"offlineShell" : "/offline"` to the `pwa` block of `package.json`, run `oihana-inject-version`.

## [0.46.1] — 2026-10-15

One fix, reported by an application rendering its screens on the server : a controlled field
reached the HTML empty.

### Fixed

- **A controlled field renders its value on the server.** `useTransformValue` started on
  `defaultValue` and copied `value` in only from an effect — and effects never run on the
  server : `<Input value="H2-04-B" />` reached the HTML as `value=""`, empty until hydration on
  a slow handheld, and for good in a static render (print, preview). The state now starts on the
  controlled value ; the effect still follows the changes after. The server HTML and the first
  client render agree, so hydration is unchanged. This covers `Input`, `TextArea` and every field
  built on them (`InputCounter`, `InputScan`, `InputSearch`, the masked date and time fields, the
  card fields, `I18nInput`, `I18nTextArea`, `TextAreaMarkdown`…). Tested in
  `tests/components/Input.test.jsx` with `renderToStaticMarkup`.

## [0.46.0] — 2026-10-13

A release **for the field** — a screen held in a hand on a dock, in a van, on a shop floor.
The screen stays on, the network is known for what it really is, a thumb bar sits above the
keyboard, the keys of a hand-held act ; a row is swiped to confirm or remove, a list is pulled
to load again, what was scanned piles up under the field with its counts ; a parcel's history
reads on a timeline, and a warehouse — its aisles, its docks, its receiving area — is a plan
of cells pinched to zoom, walked with the arrows and read aloud cell by cell.

**Nothing changes for an existing application** : every piece is new, and `Dock` keeps its
navigation by default. Nothing under Upgrading.

### In the field

- **New `hooks/useWakeLock`** and **`WakeLockToggle`** (`components/buttons`) : the screen
  stays on — a picking list read for ten minutes. On the Screen Wake Lock API ; 🔑 the browser
  lets go of the lock when the tab goes to the background, and nothing brings it back : the
  hook asks again on `visibilitychange`. The toggle is drawn only where the API exists ;
  keeping the screen on is a choice of the moment, nothing is stored. New
  `components.buttons.wakeLock` bundle.
- **New `hooks/useOnline`**, **`helpers/net/checkConnection`** and **`display/ConnectionStatus`** :
  whether the server can be reached, not whether an interface is up — `navigator.onLine` says
  « online » on a Wi-Fi portal that answers nothing. The browser's `online` / `offline` events
  are confirmed by a small `HEAD` of `/version.json` (or `url`), tried again every 30 s while
  offline. `ConnectionStatus` is a discreet band : a word offline, a word for three seconds
  when back, nothing otherwise — a status announced politely, never a toast ; `onChange`
  hands the state to what waits for the network. New `components.connection` bundle.
- **`Dock` takes `variant="actions"`** : the thumb bar of a hand-held screen, one to three
  `Button`s of the library — `color`, `style`, `loading`, `disabled`, `type`, `icon` on each
  item — the primary one at the end, no notion of a current page, `role="toolbar"`. And, for
  both variants, fixed : **`spacer`** reserves the dock's height in the page's flow (on by
  default), **`avoidKeyboard`** keeps it above the virtual keyboard by following the visual
  viewport — a `fixed` element on its own stays under the keyboard on Android and iOS.
- **New `hooks/useHotkeys( map , { enabled , scope , inFields } )`** : the function keys of a
  hand-held, a trigger that sends a `keyCode`, `ctrl+s`, a letter at a desk — each named as
  text or a number, with a handler. 🔑 A bare letter typed into a field stays a letter ;
  function keys and Escape go through whatever has the focus. `helpers/keyboard/parseHotkey`,
  `matchesHotkey`, `isEditableTarget` are the pure part, tested with `checkConnection`.
- `SignaturePad` : the « sign full screen » and « undo » buttons, icons alone, now carry their
  name as a tooltip — a title is read by a reader, not seen by a mouse.
- **New `SwipeableListItem`** (`components/lists`) : a row swiped to act on — `leading` to the
  right, `trailing` to the left, each `{ icon , label , color , onAction , confirm }`. The
  content slides over a coloured ground where the action shows ; let go past `threshold` (40 %
  of the width) it fires — at once, or, with `confirm` (on by default for `trailing`, where
  the destructive action goes), the row stays open on a button so a slip deletes nothing. The
  axis is decided after a few pixels, a finger going down scrolls (`touch-action : pan-y`) ;
  one row open at a time, Escape or a tap elsewhere closes it ; no spring where motion is
  reduced. 🔑 The gesture is a convenience, never the only way : the same actions go in the
  row's buttons. `helpers/gestures/swipeDecision` is the pure part, tested.
- **New `PullToRefresh`** (`components/lists`) : pulled down from the top of a box that
  scrolls (or the window), an indicator comes out — an arrow that turns at `threshold`, a
  spinner once let go — and `onRefresh` runs ; the content follows the finger with resistance
  (`helpers/gestures/pullDistance`). 🔑 Chrome on Android reloads the page on the same gesture :
  `overscroll-behavior-y : contain` turns it off inside the box. A finger's gesture, beside a
  refresh button, not instead. New `components.pullToRefresh` bundle.
- **New `ScanList` and `ScanListField`** (`components/lists`) : what was scanned — the codes
  read, newest first, a code read again counting one more on its line (lit for a moment)
  rather than adding one ; `resolve( code , reading )` gives a code its name, the list knows no
  article ; one less or the line out by a swipe to the left and by the buttons ; `max`,
  `allowDuplicates`, `name` for a form, `add` / `clear` / `remove` on the `ref`. `ScanListField`
  is `InputScan clearOnScan` and the list together, `onScan( reading , status )` for the page's
  sound. `helpers/scan/addScan`, `decrementScan`, `removeScan` are the pure part, tested. New
  `components.scanList` bundle.
- The Lists page gains **Gestures** — tasks swiped done or removed, a feed pulled to load
  again with infinite scrolling at its end — and the Scanner page **The scan list** ; the
  Receiving scenario lists the parcels it read under its field.
- **New `Timeline` and `TimelineItem`** (`components/timeline`) : moments on a line — a
  parcel's history, a project's steps, the journal of a document. daisyUI's `timeline`, with
  the data in `items` or composable children : each entry an icon on the line, a time on one
  side (an ISO string or a `Date` written in the language, inside a `<time>`), a title and a
  description on the other ; `status` colours the line up to the entry (`done`, `current` with
  a ring and `aria-current="step"`) or leaves it grey (`todo`), and a reader hears the status
  in words (new `components.timeline` bundle). `orientation`, `compact`, `responsive` (compact
  below `md`), `snapIcon`, `side` (`end` by default — the usual for a history —, `start`, or
  `alternate` as daisyUI's examples), `box` off for a bare journal, a `color` per entry, a
  title that is a link or a button. The Timeline page shows a parcel driven step by step, a
  project across, the responsive form and a signed receipt's journal ; the Receiving scenario
  ends on that journal.
- **New `CellGrid`** (`components/grids`) : a plan made of cells — the bins of an aisle, the
  bays of a car park, the seats of a hall. The library knows nothing of what a cell is :
  `cells` carry a `state`, `states` say what each is called and which daisyUI colour it wears
  (a light ground and a border, the text staying the theme's), a position with no cell is a
  corridor, a cell may `span` several ; a legend is drawn from the states, `renderCell` draws
  a content of your own. 🔑 **A plan of 8 × 40 does not fit a phone** : the plan lives in a
  viewport, pinched to zoom and dragged to move — a tap stays a tap, the pointer is taken only
  once it has travelled —, Ctrl + wheel at a desk, `+` / `−` / « Fit » buttons, `fit` opening
  at the zoom that shows the whole width. **Keyboard and reader** : an ARIA `grid` of `row`s
  and `gridcell`s, one cell focused at a time, the arrows walking the plane and skipping the
  gaps, Home / End along the row, Enter or Space selecting ; every cell named « A-07, Full, 12 »
  — its coordinate, its state, its badge. `selectable` single (default), multiple or none,
  `value` / `onChange`, `onCellClick`, `cellSize` (44 px, what a finger wants), `gap`,
  `rowLabels` / `colLabels`, `zoom` / `onZoomChange`. `helpers/grids/cellRect`, `nextCell`,
  `pinchScale` (with `zoomAround`, `clampOffset`) are the pure part, tested ; new
  `components.cellGrid` bundle. **A whole warehouse on one plan** : `zones` are named
  rectangles drawn under the cells — an aisle, the docks, receiving — an aid to reading and
  nothing more ; a cell's `code` is its name in the business (« H2-04-B », « Dock 3 ») in place
  of the computed coordinate, as label and as the name read aloud ; `showAxes` turns the global
  letters and numbers off where they mean nothing, and `minZoom` goes down to 0.25 for a large
  plan. The CellGrid page shows an aisle with four states and a corridor, a warehouse of
  four aisles with its docks and receiving area, a hall with a stage and seats to choose — the
  taken ones `disabled`, two already chosen —, a car park with plates ; the Inventory scenario
  opens on the plan of its aisle.
- The Scanner page opens with **« In the field »** — the network, the screen, the keys — and
  the Logistics › Receiving scenario gets its thumb bar (`Dock` actions) and keys (F1, F2, V) ;
  the Dock page shows the actions variant. The application guide gains **In the field**.

## [0.45.0] — 2026-10-13

A release that **touches a PDF received** — where 0.42.0 read one, 0.43.0 wrote one and 0.44.0
signed one. Merge several, keep some pages, turn them, number them, put a logo or the strokes
of a signature on a page as vectors, write a word across them, fill a form and flatten it :
functions, not components, each taking what the viewer takes and returning a new document the
viewer shows and its toolbar downloads. The engine is the maintained fork of `pdf-lib`, loaded on
the first edit and never before, and the same functions run in a route handler. Along the way,
the viewer learnt to show a page the way its file turns it.

**Nothing changes for an application that edits no document** : the engine is an optional
peer, listed under Upgrading.

### Upgrading

- **`@cantoo/pdf-lib` is a new optional peer** (`^2.11.0`), needed only to edit a PDF —
  merge, extract, rotate, number, stamp, watermark, fill a form. Nothing to serve. Its own peer,
  `html-entities`, comes with it under bun and npm.

### Documents : editing a PDF

- **New `components/documents/engine/editor`**, the one place that names `@cantoo/pdf-lib` —
  the maintained fork of `pdf-lib`, the original frozen since 2022 : `loadEditor()` imports it
  on demand, 600 KB minified, never before a document is touched ; `preloadEditor()` warms it
  up. Pure JavaScript, no DOM : the helpers run in a route handler as they do in the page.
- **New `helpers/pdf/edit`** — functions, not components, each taking what the viewer takes (a
  url, `{ url , headers }`, a `File`, a `Blob`, bytes) and returning the bytes of a new
  document : **`mergePdfs`** (several end to end, the first's properties or a `title`),
  **`extractPages`** (`'1-3,5'`, `'4-'`, `[ 3 , 1 ]` — in the order named, so it reorders and
  removes too), **`rotatePages`** (quarter turns, one page or all, kept in the file — the
  per-page rotation the viewer deferred), **`addPageNumbers`** (« n / N » in Helvetica,
  `position`, `format`, `pages : '2-'` to skip a cover), **`stampImage`** (a PNG or JPEG on a
  page), **`stampSignature`** (the strokes of a `SignaturePad` **as vectors**, sharp at any
  scale — a quote sent back signed), **`watermark`** (a word across the pages, large, light,
  slanted), **`listFormFields`** and **`fillForm`** (by name — text, checkbox, radio, dropdown,
  list — with `flatten`). Positions are said the way one sees them, in millimetres from a
  corner (`anchor`), the page's top at the top : `placement` turns them into the points a PDF
  counts from its bottom-left. `parsePageRange` reads pages as a print dialog does,
  `loadPdfBytes` reads a source, `toPdfFile` makes bytes a `File` for the viewer, `uploadPdf`
  or the next helper. 12 tests, on the engine itself.
- **A page turned in the file is now shown turned.** `react-pdf`'s `rotate` replaces a page's
  own `/Rotate` rather than adding to it, and the viewer passed its reader's turn — `0` at
  rest — to every page : a document whose page 2 is at 90° came out upright, in the pages as
  in the thumbnails. The page's own angle is read with its size and the reader's turn added to
  it ; printing already did.
- The demo app gains **« Editing a PDF »** under Modules › Documents : merge the two samples,
  extract a page range from the forty pages, rotate, number with a cover skipped, **sign a
  received PDF** — dropped or the sample, a `SignaturePad`, the corner and the page, a logo
  on top —, watermark, and fill **`public/documents/form.pdf`**, a sample order form with six
  fields, flattened or not. The wiki guide gains **Editing a document** ; « What is not
  here » keeps only annotation.

## [0.44.0] — 2026-10-13

A release that **takes a signature** — with a finger, a stylus or a mouse — and keeps it as
what it is : the strokes, timed, a few kilobytes that show again at any size, replay at their
own speed, and become a PNG, an SVG or vectors in a generated PDF when needed. The pad is
made for the field : it opens over the whole window to hand the phone to the one who signs,
turns by a quarter for a wide signature on a device held upright, rejects a tap, and holds a
form until something is signed. A drawn signature is a picture ; the `sha256` helper and the
signed receipt of the Receiving scenario show what an application adds to make it a proof.

**Nothing changes for an application that signs nothing** ; `perfect-freehand` comes with the
library.

### Upgrading

- `perfect-freehand` is a new dependency of the library (MIT, 1 KB gzip, pure) : the pen stroke
  of the signature pad. Nothing to do.

### A signature with a finger or a stylus

- **New `SignaturePad`** (`components/inputs`) : a signature drawn with a finger, a stylus or a
  mouse — a proof of delivery, an intervention report, a receipt. 🔑 **Its value is the strokes,
  not an image** : `{ width , height , strokes }`, each stroke a list of `[ x , y , pressure ]` in
  the pad's own pixels, a few kilobytes an application stores as they are, shows again at any
  size (`readOnly`, scaled to its box) and converts when it needs to. The pen stroke is
  `perfect-freehand`'s, thick where the hand slowed, thin where it sped up, from the pressure of
  a stylus or the speed of a finger ; the canvas is drawn at the device's pixel ratio, the
  pointer captured on press, the pad takes no scroll gesture. `value` / `defaultValue` /
  `onChange`, `onEnd` at the end of each stroke, `color` (the text colour by default, readable in
  dark and light), `thickness`, `label` / `helper` / `error`, a baseline « Sign here » gone at the
  first stroke, Undo and Clear as real buttons (`showUndo`, `showClear`), `disabled`,
  `readOnly`, and **`name`** : a hidden input sends it with a form, a PNG data url by default,
  `format="svg"` or `"json"` otherwise. The `ref` gives `clear()`, `undo()`, `isEmpty()`,
  `toSvg()`, `toPng( { scale , background } )`, `toDataURL()`. One cannot sign with a keyboard,
  and the pad does not pretend one can : it is an image named by its label. New
  `components.signature` bundle (fr / en).
- **Signing on a phone** : `expandable` adds a button that opens the pad over the whole window
  — Undo, Clear, Confirm — and what is signed there comes back as the value, fitted into the
  field's pad ; on a narrow screen held upright the pad says that turning the device makes it
  wider. **A tap is not a signature** : below `minPoints` (12) over all the strokes, what was
  drawn is wiped and the pad says « too short ». **`required`** holds the form through a text
  field the browser validates, out of sight and of the tab order, and the pad says « a
  signature is required » in its own words (`validatorHint` to change them). **Every point
  carries its time**, `[ x , y , pressure , t ]`, milliseconds since the first point : a
  read-only pad can **`replay`** a signature at its real speed (the `ref` has `replay()` too ;
  still where motion is reduced), `onEnd( signature , { duration , points } )` says how long
  it took, and a signature stored without times stays valid. `helpers/signature/frameAt` and
  `signatureDuration` are the pure part, tested ; `isSignatureEmpty` takes `minPoints`.
- **`guide`** says what an empty pad shows — `'line'`, a baseline with a « × » at its start,
  `'box'`, a dashed frame, or `'none'` — gone at the first stroke. **`rotate`** (`90`, `-90`)
  shows the pad turned by a quarter : a tall pad on a phone held upright becomes a wide one
  once the device is turned, and **the value stays upright** — signed, stored and exported as
  if the pad had been wide ; the guide turns with it.
- **New `helpers/signature`** — pure, tested : `strokesToPaths` (the SVG paths of the strokes,
  the same for the screen, the SVG, the PNG and the PDF), `signatureToSvg`, `signatureToPng`
  (browser), `scaleSignature`, `isSignatureEmpty`.
- **New `helpers/crypto/sha256( string | Blob | bytes )`** on `crypto.subtle`, no dependency :
  the digest a signature is bound to — the document as it was when it was signed, stored beside
  the strokes and the time. A drawn signature is a picture, not a qualified electronic
  signature ; the wiki says what the application adds to make it a proof.
- **New `PdfSignature`** (`components/documents/pdf`) : the strokes as vectors in a generated
  document, sharp at any zoom and on any printer, where a PNG shows its pixels.
- The inputs page gains **Signature** under « specialized » : the pad, its PNG and SVG beside
  it, the value, a read-only one that replays, a form that requires it and opens it full
  screen, the three guides and a turned pad beside the same value upright, and one kept across
  a reload. The **Logistics › Receiving scenario** now asks the
  receiver's signature — required, full screen at hand — before the receipt is confirmed, binds it to the digest of the lines,
  the time and the strokes, and offers the **receipt as a PDF** — the pallet's barcode, the
  lines, the signature as vectors, the digest printed under it (`src/demo/documents/pdf/ReceiptDocument`,
  a recipe to copy). The wiki guide gains **A signature in a document**.

## [0.43.1] — 2026-10-13

Two small things seen while trying 0.43.0 : an `Alert` cut words in half in a toast, and the
viewer demo behind an API now toasts the error it is handed.

### Fixed

- **An `Alert` no longer hyphenates its words.** It carried `hyphens-auto` since the first
  commit, and in the 20 rem of a toast the browser cut « document » into « docu- / ment ».
  `text-pretty` already balances the lines ; a word now moves whole to the next one.
- The « behind an API » demo of the viewer toasts the error it is given through `onError`
  (« The server refused the document (401) ») — the viewer shows its failed state and reports
  the error, what to tell the user is the page's call. The demo says that `react-pdf` repeats
  a load error in the console in development.

## [0.43.0] — 2026-10-13

A release that **writes a PDF**, where 0.42.0 read one. A document is a React component —
flexbox views, text that flows and paginates, images, SVG — generated in the browser for a live
preview in the library's own viewer, downloaded on a click, sent to an API as a form, or
rendered by the server in a route handler : the same component on both sides. The codes the
library draws on screen go into a document as they are ; a sheet of labels is laid out to the
millimetre ; and the text of a Markdown field becomes a document with no template to write.
Printing from the page no longer puts a blank sheet after every page.

**An application that creates no document installs nothing and changes nothing** : the new
engine is an optional peer, listed under Upgrading with the one line a route handler needs.


### Upgrading

- **`@react-pdf/renderer` is a new optional peer** (`^4.9.0`), needed only to create a PDF from
  data. Nothing to serve : the writer carries its own fonts. An application that renders a
  document in a route handler adds **`serverExternalPackages : [ '@react-pdf/renderer' ]`** to
  its `next.config`.
- `unified` and `remark-parse` are now dependencies of the library — the versions
  `react-markdown` already pinned, so nothing new is downloaded.

### Documents : creating a PDF

- **New `components/documents/engine/renderer`**, the one place that names
  `@react-pdf/renderer` : `loadRenderer()` imports it on demand — 1.4 MB minified, three times
  the reader, so never before a document is generated —, `renderToBlob( element )` generates
  one outside React, `preloadRenderer()` warms it up. 🔑 **Hyphenation is off by default** :
  the engine hyphenates English, with Knuth's patterns, whatever the language, and a French
  invoice came out with words broken where no reader expects a hyphen ;
  `loadRenderer( { hyphenate : true } )` keeps the engine's own.
- **New `hooks/usePdfDocument( element , { delay , enabled } )`** : the document generated
  again each time its element changes, 300 ms after the last change, a slow generation never
  landing after a faster one ; `{ blob , url , loading , error , regenerate }`, the url
  released when the next one replaces it.
- **New `PdfPreview`** : a document of `@react-pdf/renderer` shown in **the library's own
  viewer** as it changes — the engine's `PDFViewer` is an `<iframe>`, one page on an iPhone.
  The frame says « generating » for the first one ; the previous stays on screen with a thin
  bar above it while the next is drawn ; a failed generation shows the failed state with a
  retry. Every prop of `PdfViewer` passes, `onGenerated( { blob , url } )` gives the blob to
  send.
- **New `PdfDownloadButton`** : generates **on the click** — nothing of the engine is loaded
  before — and saves under `fileName`, a spinner meanwhile.
- **New `PdfQRCode` and `PdfBarcode`** (`components/documents/pdf`) : the codes inside a
  generated document, drawn into an `<Svg>` by the library's own encoders — the same grid and
  the same path as `QRCode` and `Barcode` on screen, no dependency added. A barcode's module
  is 0.33 mm by default, the narrowest a laser printer draws cleanly ; `width` sets it from the
  room the code has. They import the engine at their top : import them from a template only.
- **New `helpers/pdf/units`** : `mm()`, `cm()`, `inch()`, `toMm()`, `PAGE_SIZES` and
  `pageSize( 'A4' | [ w , h ] | { width , height } , { landscape } )` for a `<Page size>` — the
  sheet of labels no name covers. **`helpers/pdf/registerFonts( Font , families )`** registers a
  face once, whatever the number of calls, on either side ; TTF, OTF, WOFF, not WOFF2.
  **`helpers/pdf/uploadPdf( url , blob , { fileName , fields , headers } )`** sends the
  document as a multipart form, and throws a server that says no with `status` and
  `response`. 11 tests.
- `components.document` gains `generating` and `generateFailed`.
- **Printing from the page no longer puts a blank sheet after every page.** Each image was
  sized to the sheet's width with its height left to follow, and came out a fraction of a point
  taller than the sheet : the overflow made a blank page, and the forced break another. Every
  image now sits in a box of the sheet's exact size that clips it (`helpers/pdf/printImages`).
- The demo app gains **« Creating a PDF »** under Modules › Documents — a note generated as it
  is typed, with a QR code, and an A4 sheet of 2 × 7 labels on the grid of a stationery
  reference, each with a barcode — and the **E-commerce › Invoice scenario** : the invoice of
  the checkout's order, written as a React component, previewed as the form is filled,
  downloaded, uploaded to a route that answers what it got, and rendered again **by the
  server** in `/api/documents/invoice` — the same component, with `renderToBuffer` — then
  opened in a `PdfPanel`. The templates
  (`src/demo/documents/pdf`) are recipes to copy : the library provides the primitives, not
  the model. The wiki guide gains a **Creating a document** section : the template, preview
  and download, the codes, fonts, millimetres, the server route.

### Documents : a PDF from Markdown

- **New `PdfMarkdown` and `MarkdownDocument`** (`components/documents/pdf`) : the text of a
  Markdown field — a description, terms, a report — drawn in a page of your template, or made a
  whole document with pages numbered, **with no template to write**. The text is read with the
  screen's grammar (`helpers/markdown/parseMarkdown` : GitHub Flavored Markdown, `breaks` as
  `remark-breaks`) and turned into the engine's primitives (`renderMarkdown`, which names no
  engine and is tested on its own) : headings, bold, italic, strikethrough, inline and block
  code, bulleted, numbered and nested lists, task lists with a drawn box, quotes, links, rules,
  JPEG and PNG images — any other format leaves its alternative text rather than fail the
  document. **Tables are emulated** in rows of `View`s, the header bold, the alignment kept, the
  columns weighed by their longest cell (`helpers/markdown/tableColumns`) so a quantity stays
  narrow. Raw HTML and footnotes are left out : a PDF has no DOM. `theme` goes over
  `markdownTheme`'s defaults one group at a time. 12 tests.
- The « Creating a PDF » page gains **« From Markdown »** : the library's own
  `TextAreaMarkdown` on one side, the document on the other, a report that goes through every
  construction.

## [0.42.0] — 2026-10-13

A release that **opens a PDF in the page** — on a phone as on a desktop, which an `<iframe>`
cannot do. The engine, pdf.js through `react-pdf`, is an optional peer the application serves
itself, offline included. The viewer draws only the pages near the screen, follows the reader,
zooms, finds words, shows thumbnails, rotates, prints from inside the page, downloads, and
covers the application's window ; a protected document asks its password ; `PdfPanel` opens one
from a list, the shape of an invoice behind an API. Around it, two things an application does
once : a full screen that **keeps the Escape key** for the page where the browser allows it, and
a service worker that **registers in production only**, clearing a development origin of what a
production build left there.

**An application that opens no document installs nothing and changes nothing** ; the service
worker's new default, and the two lines a document needs, are under Upgrading.

### Upgrading

- **`react-pdf` is a new optional peer** (`^11.0.0`), needed only to open a PDF in the page. It
  brings its own pinned `pdfjs-dist`. Install it if you show documents, then serve the engine's
  files yourself : add **`oihana-copy-pdfjs-assets`** to your `predev` and `prebuild`, and ignore
  `/public/pdfjs/` in git. Absent, the command says so and exits `0`.
- **The offline service worker** now keeps `/pdfjs/` cache-first, beside `/zxing/` ; it is
  regenerated by `oihana-inject-version`, as before.
- **The service worker is registered in production only.** `ServiceWorker` and
  `useServiceWorkerUpdate` (hence `UpdateModal`) take **`enabled`**, defaulting to
  `process.env.NODE_ENV === 'production'` : on a development server they register nothing, and
  **remove any worker still registered for the origin** — one a production build left on
  `localhost`, which every project shares, kept answering pages from its cache. An application
  that tests its worker on a development server passes `enabled`. New
  `helpers/pwa/unregisterServiceWorkers()`.
- `UpdateModal`'s « from version → to version » line is read as a sentence : it carried an
  `aria-label` on a plain `div`, which screen readers ignore — the sentence is now an `sr-only`
  span, the arrow line hidden from them.

### The PDF engine

- **New `components/documents/engine`**, the one place that names `react-pdf` : `loadEngine()`
  imports it on demand — never on the server, where `pdfjs-dist` reaches for a Node canvas — and
  points pdf.js at **`/pdfjs/<version>/`** for its worker, its WebAssembly decoders (JPEG 2000,
  JBIG2, colour profiles), its standard fonts and its character maps, instead of a CDN. The version
  is read from the engine `react-pdf` pins, so the folder `oihana-copy-pdfjs-assets` wrote and the
  one asked for can never differ. `preloadPdf()` warms it up ; `loadPdf( source , { signal } )`
  opens a document outside React, with cancellation. Exports `PDFJS_PATH` and the frozen
  `getDocument` `options` a `<Document>` takes as they are.
- **New `helpers/pdf/toPdfSource( source )`** : a url, a `Blob`, a `File`, an `ArrayBuffer`, a
  `Uint8Array`, or **`{ url , headers , credentials }`** for a document behind an API — pdf.js
  sends the headers itself and keeps its range requests. 4 tests.
- **New `components.document` bundle** (fr/en) : the words of a viewer's toolbar and states, for
  the viewer to come.
- The demo app gains a **« Documents » group** under Modules, with a page that loads the engine,
  says where its files come from, and draws the first page of a hand-written two-page sample
  (`public/documents/sample.pdf`, which embeds no font : the proof that the served fonts work).

### The PDF viewer

- **New `components/documents/PdfViewer`** : a PDF in the page — every page in a scrolling
  column, the current page followed as the reader scrolls, zoom by steps (½ … 3×) with three
  fits (`width`, `page`, `none`), links inside the document, selectable text. 🔑 **Only the pages
  near the screen are drawn** : the others keep a white placeholder of their true size, so the
  scrollbar is right from the first paint and two hundred pages on a phone cost what three do
  (`margin` says how far ahead). `source` takes a url, a `File` or `Blob`, a buffer, or
  **`{ url , headers , credentials }`** for a document behind an API — pdf.js sends the headers
  itself and keeps its range requests. It fills the box it is given : set the height on it.
- **`PdfToolbar`** — first / previous / a page field / next / last, zoom out / in, fit to width
  / whole page, print, download, full screen — drawn by the viewer (`toolbar="top"` or
  `"bottom"`) or by the host inside it, reading **`usePdfViewer()`** ; the same gestures sit on
  the viewer's `ref`. **Print** opens the document in a tab, where the browser's reader prints
  it. **Download** saves it under `fileName`, the file's name, or the document's title. **Full
  screen** covers the application's window with the viewer — never the browser's own full
  screen, which stays the application's ; the same on an iPhone ; `Escape` leaves. Inside a
  `<dialog>` — a `PdfPanel`, a modal — the viewer is portaled to the dialog itself meanwhile :
  a dialog sits in the browser's top layer, and its box pins a `fixed` element to the box.
- **A protected document asks its password** in a dialog (`PdfPasswordModal`), and asks again
  when the one given is wrong. 🔑 `react-pdf`'s `<Document>` suspends by default : the whole page
  froze while a document loaded, and a protected one deadlocked, its dialog never shown — the
  viewer renders it with `suspense` off, its own frame saying « loading ».
- When the application is already in the browser's full screen, `Escape` closes the viewer and
  leaves that full screen alone, through the Keyboard Lock API where it exists (Chrome, Edge) ;
  elsewhere one `Escape` closes both — the browser keeps the `keydown` of Escape for itself in
  its full screen, only the `keyup` reaches the page.
- **`PdfPanel`** : the viewer in a `SidePanel` — anchored to the end of the screen on a desktop,
  the whole screen on a phone — the shape of an invoice opened from its row. It opens with
  `useModal`, takes every prop of `PdfViewer`, titles itself after the document, and pins the
  application's actions under the viewer through `footerNode` ; `viewerRef` reaches the viewer's
  handle. The demo app adds a route, `/api/documents/sample`, that sends the document only with
  an `Authorization` header : what `source={ { url , headers } }` is for.
- **`DocumentFrame`** : the loading, failed (with retry), empty and engine-missing states — the
  `ChartFrame` of the documents. Without `react-pdf`, the viewer says so and offers « Open in a
  tab », which needs no engine.
- **New `helpers/pdf`** : `nextZoom` / `ZOOM_STEPS`, `mostVisiblePage` (the page showing the
  most of itself, not the first one touching the frame), `toDocumentFile` — pure, tested.
- The demo page shows the viewer with its settings (`toolbar` : top, bottom, both, none), a
  dropped PDF that can be removed or replaced, a forty-page document with a « pages drawn »
  counter, and a password-protected one (« oihana ») behind a button. A wiki guide,
  [`components/documents`](wiki/components/documents/README.md), covers the setup, the viewer,
  and why an `<iframe>` is not one on a phone.
- On a phone, the demo app's drawer now takes the whole screen but a strip of overlay to close it
  (`w-[calc(100%-2.5rem)] max-w-md`) : three levels of entries did not fit in two thirds of it.

### The viewer, complete : thumbnails, search, rotation, printing

- **Thumbnails** (`PdfThumbnails`) : a column of miniatures beside the pages, closed by default,
  each drawn only while in its column's sight, the current page marked and kept in view.
- **Search** (`PdfSearch`) : the toolbar's magnifier, or Ctrl+F with the viewer focused. Words
  are found without caring for case or accents, a partial word accepted (`helpers/pdf/findInText`,
  tested), counted, highlighted in the text layer — the current match told apart — and walked with
  Enter / Shift+Enter.
- **Rotation** by quarter turns, of the whole document ; the placeholders and the fit follow.
- **Print from inside the page**, on a phone as on a desktop : every page drawn at `printDpi`
  (150) into **one reused canvas**, kept as a JPEG, and handed to the browser's dialog by a
  stylesheet that lives only for the printing (`helpers/pdf/renderPagesToImages`,
  `helpers/pdf/printImages`) ; a progress bar meanwhile, and past `printLimit` pages (200) a
  notice and `onPrintRefused` instead. **Open in a tab** is now its own button.
- **Keyboard**, with the viewer focused : Page Up / Page Down, Home / End, `+` / `−`, `r`, Ctrl+F.
- **The toolbar's buttons carry tooltips** (`tooltips`, on by default), opening below a top bar
  and above a bottom one ; `showThumbnails`, `showSearch`, `showRotate`, `showOpenInTab` join the
  `show*` switches, and `PdfViewer` takes **`toolbarProps`** to hand them to the bar it draws.
- The viewer demo chooses the toolbar's items through a `FilterSettingsButton` — the chooser of
  the filter bars, with its own words here — and the search demo runs on the forty-page document.

### Full screen that keeps the Escape key

- **`FullscreenProvider` takes `lockEscape`** (`ApplicationProviders` : `fullscreenLockEscape`),
  off by default. In its full screen a browser takes Escape for itself and leaves full screen
  before the page sees the key — a dialog, a drawer or a viewer that Escape should close never
  gets it. With the Keyboard Lock API (Chrome, Edge) the key is handed to the page instead ; full
  screen is then left through the button, or by **holding Escape for about two seconds**, a way
  out the browser keeps and announces itself. `useFullscreen()` adds **`escapeLocked`**, true
  while the lock holds — false where the API does not exist (Firefox, Safari), where nothing
  changes. `PdfViewer` leaves the key to the application when it holds it. The demo app turns
  it on.

## [0.41.0] — 2026-10-13

A release about **what a button does, and what it says**. A `Button` no longer sends the form it
sits in unless it is told to, and `ghost` is a style everywhere the library meant it. Icon-only
buttons are named — by their tooltip when nothing else names them —, the speed-dial `Fab` can be
named at all, and ratings say « 3 out of 5 » in the reader's language, read-only ones included,
and send their value with a form. Payment card fields can check a number and an expiry date.
The demo app now builds its buttons and tab bars from the library's own components.

**Two defaults change**, both listed under Upgrading : a `Button` inside a `<form>` no longer
submits it, and a few components meant to be `ghost` now are. Everything else is new, or a fix.

### Upgrading

- 🚨 **`Button` is now `type="button"` by default — it no longer sends the form it sits in.** A
  `<button>` without a `type` is a `submit` one, and `Button` set none : so any button of the
  library inside a `<form>` sent it on click — the `+` and `−` of an `InputCounter`, a
  `Pagination` page, the `Scheduler` toolbar, a `PopoverButton`… A form that relied on it,
  knowingly or not, **stops sending without a word** : give the button that should send it
  **`type="submit"`** — `SaveButton`, `AddButton` and the other wrappers take it too.
- **`ghost` is a style, never a colour — and a few defaults said otherwise.** `color="ghost"`
  emits no class at all (the colours are `primary`, `secondary`, `accent`, `neutral`, `info`,
  `success`, `warning`, `error`), so these were plain grey buttons. What changes by default :
  - **`LinkButton`** and **`NumberRating`** (its inactive numbers) are now **`ghost` when no
    colour is given** ; with a colour they stay solid, as before.
  - **`RetryState`**'s retry button and **`ItemsLayout`**'s remove cross are `ghost` — and get
    back the colour of their button (`secondary`, `primary`), which `color="ghost"` was erasing.
  - **`Pagination`** and **`UrlPagination`** keep their look — plain buttons, as in daisyUI's
    own pagination — and take a new **`style`** for the pages that are not the current one.

  A `color="ghost"` written in your own code has never done anything : write **`style="ghost"`**.
  On a wrapper (`RemoveButton`, `RefreshButton`…) it also erased the wrapper's default colour.

### Buttons and forms

- **`Button` takes `type`**, `'button'` by default, set only when the element is a real
  `<button>` : with `as` (`label`, `div`, a link, a component) none is added, and a given `type` is
  passed as is. The buttons of `components/buttons`, and every component that draws a `Button`,
  follow without a line. The six plain `<button>`s that still had no `type` get one —
  `Megamenu` (two : inside a form, the browser ignores `popovertarget` on a `submit` button),
  `Dashboard`, `CodeBlock`, `MockupCodeBlock`, `LangDropDown` —, and so do the demo app's error
  pages. The JSDoc now shows the `type="submit"` case.
- **The `ButtonColorValue` type exists at last** in `themes/components/button` : eleven JSDoc
  blocks referred to it and nothing defined it. It lists the eight colours and says that
  `ghost`, `outline`, `soft`, `dash` and `link` are a `ButtonStyle`.
- **`Pagination` and `UrlPagination` take `style`**, applied to every button but the current
  page, which keeps `activeColor`, solid — a `ghost` current page would be nearly transparent.
- `LinkButton` : `style` defaults to `ghost` only when the link has no colour (or, active, no
  `activeColor`). `NumberRating` : the same rule for its inactive numbers.

### Accessible names

- **A tooltip now names the button that has nothing else to be named by.** A `Button` or a
  `LinkButton` with no content, no `title` and no i18n name takes its `tooltip` as its
  `aria-label` : the bubble is drawn by CSS from `data-tip`, which no screen reader reads, so an
  icon-only button with `tooltip="Search"` was named on screen and silent to a reader. A button
  with text keeps its text as its name ; a `title` still wins.
- **`Fab` can be named.** Its trigger — an icon or a letter, rendered as a `div` — had no way to
  carry a name : it takes **`title`**, and reads « Open actions » / « Ouvrir les actions » from a
  new **`components.fab`** bundle by default (`path` to change it). **`FabAction` and `FabSlot`
  take `title`** ; without one, an action is named by its `tooltip`, then by its `label` when that
  is a string — a side label is a sibling of its button, never its name.

### Ratings

- **`Rating`, `NumberRating` and `IconRating` no longer say « 1 star » in English.** Each item is
  read **« 3 out of 5 »** — right whatever it shows, stars, hearts, numbers or icons — from a new
  **`components.rating`** bundle (« 3 sur 5 » in French), a half value written in the language on
  screen (« 2,5 »). `Rating`'s hidden clear radio says « Clear the rating » / « Effacer la note ».
- **`ariaLabel`** names what is rated : the group becomes a `radiogroup` (`Rating`) or a `group`
  (`NumberRating`) carrying that name. **`itemLabel( value , count )`** replaces an item's words
  (« Poor », « Fair »…), **`clearLabel`** the clear radio's, **`path`** the bundle.
- **A read-only `Rating` is no longer silent.** It named each star with an `aria-label` on a
  `<div>` with no role, which screen readers ignore ; it is now one `role="img"` read at once —
  « Rated 4 out of 5 », or « Quality: 4 out of 5 » with `ariaLabel` — its stars hidden from them.
- The words come from a new hook, **`hooks/useRatingLabels`**. The rating demo gains an
  « Accessible names » section.
- **A `NumberRating` (and an `IconRating`) in a `<form>` now sends its value.** Its `name` sat on
  each `<button type="button">`, which a form never sends : the rating never reached the server.
  With a `name`, the value now goes through a hidden input — the chosen value, `0` when cleared,
  the contract `Rating`'s radios already had. **A read-only `Rating` sends its value too**, where
  it drew `<div>`s and sent nothing ; a disabled rating sends nothing, as a disabled field. The
  rating demo gains an « In a form » section.

### Payment cards

- **New `helpers/validators`** for payment cards, pure and tested : **`isLuhn( value )`** — the checksum every card carries, catching a mistyped digit or two swapped neighbours (modulo 10 like `gs1CheckDigit`, but not the same weights) ; **`getCardBrand( value )`** — the brand from the first digits, `visa`, `mastercard` (51–55 and the 2-series, 2221–2720, which the field did not recognise until now), `amex`, `discover` or `unknown`, with its grouping, its valid lengths and the length of its security code ; **`isCardNumber( value )`** — a length the brand allows, and the checksum ; **`isCardExpiry( 'MM/YY' , { now } )`** — complete, a real month, not past, the month in progress still counting. Tested on the public test numbers.
- **`InputCardNumber`, `InputCardExpiry` and `InputCardCVV` : a `validate` option**, off by default. 🔑 **Never while typing** : the error shows once the entry is complete or the field is left, and stays until it is fixed ; an empty field says nothing, « required » being the form's business ; the host's own `error` still wins. **`onValidChange( valid )`** tells the host when the validity changes — not on every keystroke — for a button that waits for a valid card. The messages come from the new `components.input.card` bundle, or `invalidLabel`. The rule lives in a new hook, **`hooks/useFieldValidity`**, for any field that should speak up only once there is something to judge.
- **`InputCardCVV` takes `brand`**, as `onCardTypeChange` gives it : four digits for an Amex, three otherwise. An explicit `length` still wins. `InputCardNumber` now reads its brand and grouping from `getCardBrand`.
- The card demo gains a « With validation » section — a test card to fill in, and a « Pay » button waiting for the three fields ; the checkout scenario drops its own copies of the checks for the helpers.

### Tests

- **Components are tested too**, rendered to static HTML with `react-dom/server` under
  `tests/components/` : `Button` (its `type`, its name from a tooltip) and the three ratings
  (their names, the French decimal, the read-only image, the value sent with a form). Bun
  compiles the JSX with the classic runtime, so a component test imports `tests/support/react`
  first. **292 tests** in all.

### The demo app

- **The demos use the library's own buttons.** About 120 hand-written `<button className="btn …">`
  became `Button` — `color`, `size`, `style`, `shape`, `active` / `activeColor` instead of class
  strings, `type="submit"` written where a form is sent —, and the sort of the shallow-parameter
  demo a `SegmentedControl`. What stays a plain `<button type="button">` does so on purpose :
  the triggers of the `Tooltip` demo (a tooltip wraps any element), rows and cards that are
  clickable as a whole, items of a daisyUI `menu`. **`a11y/useButtonType` now reports nothing in
  `src/`**, so its next warning is a real case.
- The Buttons page gains an « In a form » section : a counter, lines to add and remove, and a
  send count that only the `type="submit"` button moves.
- **The filter bars of the Inputs and Textareas pages are a `Tabs`** (`style="box"`,
  `activation="manual"`) instead of hand-written buttons carrying `tabs-boxed` — a daisyUI 4 class
  that no longer exists. They gain what the hand-written bar lacked : `aria-selected` on the chosen
  tab, one tab stop and the arrow keys, and a name for each icon-only tab on a phone (the label is
  `sr-only` there, where it was `hidden`). On the Inputs page, the separator now stands before the
  category tabs only — every field tab carried one, its category's name being read as « is a
  category ».
- The demos name every icon-only button — the actions of the list rows, the page headers, the
  picture corners, the swap buttons, the colour swatches, the speed-dial actions —, in the
  language of their page. **And 41 demo buttons written `color="ghost"` now say `style="ghost"`** :
  `ghost` is a style, not a colour, so they were drawn as plain grey buttons instead of
  transparent ones.
- **The rating demo speaks French and English** — every heading, label, review and survey of the
  page, its title and description included (it read a placeholder `app.test` bundle) ; the menu
  calls it « Notes » in French, where it said « Classement » (a ranking, not a rating).
- In the `IconRating` demos « Hearts » and « Custom Colors », the buttons were given text colours
  (`secondary-content`, `primary-content`) where a button colour is expected — no class, grey
  buttons. The inactive hearts and stars are now transparent, the active ones solid — a light
  heart on a solid button : daisyUI fills a pressed button (`[aria-pressed=true]`) whatever its
  style, so `NumberRating`'s `activeStyle` now says it is mostly without effect. Its `color` /
  `activeColor` are typed `ButtonColorValue`, and `IconRating` says which pair colours the button
  and which the icon.

## [0.40.0] — 2026-10-12

A large release, built around field work — a warehouse, a delivery, a counter — and usable far
beyond it. **The library learns to draw and read codes** : QR codes, Code 128, EAN, UPC-A,
GS1-128 and ITF-14 drawn in SVG and exported for a server ; read with the camera through the
browser's own detector or ZXing in WebAssembly, served by the application and kept offline ; or
typed, with one normalized reading either way. **It learns to signal without a screen** — a
beep, a buzz, a vibration — under one switch kept on the device. **It gains the inputs of a
gloved hand** — a numeric keypad, steppers that repeat, a one-gesture choice — **and the files
of a phone** : a photo shrunk and stripped of its metadata, a drop zone that checks before it
takes. Ten guides now fill the wiki. The demo app is reorganised into Components, Modules and
Scenarios — whole screens of use : a CRM, dashboards, a checkout, logistics.

Nothing an application already uses changes, beyond the two fixes listed under Fixes. What is
new is off by default, or only there when imported.

### Upgrading

- **`qr`** joins the dependencies — it draws the QR codes, and comes with the library.
- **`zxing-wasm` is a new optional peer** (`^3.1.0`), needed only to read codes with the camera
  where the browser has no native detector — every iPhone, Firefox, Chrome on Windows. Install it
  if you scan, then serve its WebAssembly yourself : add **`oihana-copy-zxing-wasm`** to your
  `predev` and `prebuild`, and ignore `/public/zxing/` in git. Absent, the command says so and
  exits `0`.
- **The offline service worker** now keeps `/zxing/` cache-first ; it is regenerated by
  `oihana-inject-version`, as before.
- **`ApplicationProviders` mounts a `FeedbackProvider`** : pass **`feedbackStorageKey`**, named
  per application. Inert until a signal plays or a setting is touched.
- **`versionCheck.keepLocal` accepts a prefix ending with `*`.** Add your navigation key and
  `'<feedbackStorageKey>:*'` to it, or the menu's state and the device's sound settings are
  emptied on every release — see the [setting up guide](wiki/display/application/README.md).
- **The demo app's addresses moved** from `/lab/…` to `/components/…` and `/modules/…` ; the old
  ones redirect for good. This concerns the demo app only, never an application.

### Codes

**🔳 QR codes : drawn in SVG, exported as SVG or PNG**

- **New `components/barcodes/QRCode`** : a text drawn as a QR code, in one `<svg role="img">` — a background `<rect>` and a single `<path>`, `shape-rendering="crispEdges"`. `size` takes a preset (`xs` 64 · `sm` 96 · `md` 128 by default · `lg` 192 · `xl` 256 px), a number of pixels, or `'full'` for the width of the container ; `ecc` the error correction level (`low`, `medium` by default, `quartile`, `high`) ; `quietZone` the margin, **4 modules by default as the standard asks** (at least 1) ; `foreground` / `background` any CSS colour. 🔑 **The light plate is drawn inside the SVG**, so a dark theme cannot turn the code light-on-dark — which many scanners refuse. 🚨 **The accessible name never defaults to the content** : a code may carry a secret (a two-factor enrolment) ; it reads « QR code » from `components.barcode.qrCode`, or `ariaLabel`. An empty value renders nothing ; a value past the capacity of a QR code renders nothing and calls `onError( error )` instead of throwing, with a `QRCodeCapacityError`.
- **New `helpers/barcodes`**, the same drawing outside React — to store a code, send it to an API or mail it :
  - `encodeQRCode( value , { ecc , quietZone } )` → the module grid (`boolean[][]`, quiet zone included), UTF-8 so accents and emoji are kept ; the only file that imports the encoder. Exports `ECC_LEVELS` and `QUIET_ZONE`. Past the capacity it throws a **`QRCodeCapacityError`** (a `RangeError`) carrying `mode`, `length`, `capacity` and `ecc`, and a message that says them — « Too long for a QR code : 5000 bytes, 2331 at most with ecc "medium" » — where the encoder only said « Capacity overflow » (kept as `cause`).
  - `measureQRCode( value , { ecc } )` → `{ mode , length , capacity , ecc , fits }` without encoding : what a field needs for a counter, or to refuse a content before it is drawn. The mode is the most compact the characters allow (`numeric`, `alphanumeric` — upper case only —, `byte`), and ⚠️ **`byte` counts UTF-8 bytes** : an accented letter takes two, an emoji four. Exports `QR_CAPACITY`, the twelve limits of a version-40 code (from 7 089 digits at `low` down to 1 273 bytes at `high`), each checked against the encoder at its exact boundary, and `getQRCodeMode`.
  - `matrixToSvg( matrix , { scale , foreground , background , title , moduleHeight } )` → a standalone SVG document as a string, with its own `width` / `height` and a `viewBox` in modules. Pure JavaScript : browser, server component, route handler or Node.
  - `matrixToPng( matrix , { scale , foreground , background , moduleHeight } )` → `Promise<Blob>`, whole pixels per module so the edges stay sharp. **Browser only** (it needs a canvas) ; on a server, export the SVG.
  - `matrixToPath( matrix , { moduleHeight } )` → the path data the component and the SVG export share, so what is shown is exactly what is exported. `moduleHeight` draws a one-row grid tall — the shape of a linear barcode.
- **New dependency `qr`** (`^0.7.2`, MIT or Apache-2.0, no dependency of its own, about 5 kB gzipped) in `dependencies` : installed always, bundled only where `QRCode` or `encodeQRCode` is imported.
- **New lab page « QR & barcodes »**, at the bottom of the display section : a playground (type, with a counter against the capacity under the field, pick the correction level, scan it with a phone) with the export — the SVG source, « Download the SVG », and « Download the PNG » at ×4, ×8 or ×16 — then the sizes, the four correction levels side by side, the colours and the dark-surface case (and the transparent one to avoid), the quiet zone at 4, 2 and 1, accented text and a Wi-Fi access, and a content too long with the error `onError` received and its four fields.

**▮▯ Linear barcodes : Code 128, EAN-13, EAN-8, UPC-A — and the library's first tests**

- **New `components/barcodes/Barcode`** : a linear barcode drawn in one `<svg role="img">` — a background `<rect>`, the bars in a single `<path>`, the human-readable text in `<text>`. `format` takes the names of the Barcode Detection API : `code_128` (default), `ean_13`, `ean_8`, `upc_a`, so a code drawn here and read back by a scanner speaks the same name. `size` sets the width of a module in **whole pixels** and the bar height (`xs` 1 px / 40 · `sm` 1 / 60 · `md` 2 / 80 by default · `lg` 3 / 100 · `xl` 4 / 120), or `'full'` for the width of the container ; `moduleWidth` and `height` override the preset. **Two text layouts** : `retail` for EAN and UPC by default — the guard bars run longer, every digit sits under its own seven modules, the first digit of an EAN-13 in the left margin, the two outer digits of a UPC-A small on either side — and `simple`, one centred line, the only one for Code 128 ; `showText={ false }` draws the bars alone. **The text is set through props, never CSS**, so the exports follow : `fontFamily`, `fontWeight`, `textColor` (defaults to `foreground`) and `textScale`, a multiplier held between 0.5 and 1.2 in the retail layout — beyond, the digits run into each other and out of the margin — and 0.5 to 2 in the simple one. ⚠️ A family name, not a CSS variable : neither a canvas nor an exported SVG knows the page's variables, so with `next/font` pass `font.style.fontFamily`. `verticalMargin` (6 modules by default, one number or `{ top , bottom }`) sets the room above and below — the standard asks for none, it is for the eye. The quiet zone is the standard's (10 modules each side for Code 128, 11 / 7 for EAN-13, 7 / 7 for EAN-8, 9 / 9 for UPC-A) ; the light plate is drawn inside the SVG, as for `QRCode`. The accessible name reads « Barcode » from `components.barcode.barcode`, or `ariaLabel`.
- **Home-made encoders in `helpers/barcodes`**, no dependency :
  - `encodeCode128` : ASCII text, the code sets picked automatically — set C (two digits per symbol) for a run of digits long enough to pay for the switch, four at either end or six in the middle, set A only for control characters, set B for the rest ; check symbol modulo 103. An accented letter is refused rather than sent through the extended mode, which few scanners read. Exports `CODE128_PATTERNS` and the building blocks GS1-128 will reuse.
  - `encodeEAN13`, `encodeEAN8`, `encodeUPCA` (in `encodeEAN`) : 12, 7 or 11 digits and the check digit is computed ; 13, 8 or 12 and it is **verified**. Exports `EAN_DIGITS` and `EAN13_PARITY`.
  - `gs1CheckDigit` : the modulo-10 check digit every GS1 number shares.
  - `encodeBarcode( value , { format } )` : the single entry point, with `BARCODE_FORMATS` and `RETAIL_FORMATS`.
  - A refused content throws a **`BarcodeContentError`** (a `RangeError`) whose `reason` — `empty`, `characters`, `length`, `checkDigit`, `format` — lets a screen word it in its own language, with `format` and `data` (the expected check digit, the offending character and its position…). The component renders nothing and hands it to `onError`.
- **Laid out once, drawn three ways** : `layoutBarcode( encoded , { barHeight , quietZone , showText , textLayout , textScale , verticalMargin } )` turns the bars into a symbol — rectangles and positioned texts, in modules — which the component, **`barcodeToSvg`** (a standalone SVG string : browser, server, Node) and **`barcodeToPng`** (a `Blob`, browser only) all draw, through the shared `symbolToPath`. Both exports take `fontFamily`, `fontWeight` and `textColor` ; the PNG asks `document.fonts` for the face and waits for it before drawing, since a canvas does not wait for a web font. What is shown is what is stored or sent to an API, text included.
- **First automated tests of the library** : `bun test` (new `test` script), in a root `tests/` folder kept out of `src/` so it is not published. 70 tests : the Code 128 table (107 symbols, 11 modules each, no duplicate) and its set switching against hand-worked values, the EAN-13 and EAN-8 bars of published numbers module by module, published check digits, UPC-A drawn as the EAN-13 of its number with a leading 0, the layouts with their text scale and margins, the SVG export with its text options — and, for the QR code, the twelve capacity limits at their exact boundary, `measureQRCode` and `QRCodeCapacityError`.
- The « QR & barcodes » lab page gains a title for each family, and a barcode playground (format, content with the refusal worded live from its `reason`, text layout, face, weight and text scale, SVG / PNG export), the sizes, the vertical margin, the four formats, both text layouts, the text options, Code 128 getting shorter in set C, a check digit computed and a wrong one refused, and the dark surface.

**📦 GS1-128 and ITF-14 : the logistics barcodes**

- **`Barcode` draws two more formats** :
  - **`gs1_128`** : a Code 128 carrying GS1 application identifiers, written as on a label, every AI in parentheses — `(00)106141411234567897`, `(01)09501101530003(17)261231(10)LOT-42`. FNC1 right after the start symbol, which is what makes a Code 128 a GS1-128, and a FNC1 separator after every AI of variable length that is not the last ; set C carries on across a separator when digits do. **Checked** : the AIs of predefined length (`GS1_PREDEFINED` — (00) 18 digits, (01) to (03) 14, (04) 16, (11) to (19) 6, (20) 2, (31xx) to (36xx) 6, (41x) 13) for their exact length and digits, with the check digit of (00), (01), (02) and (410) to (417) ; common variable AIs (`GS1_VARIABLE` — (10) lot and (21) serial 20 characters, (30) and (37) counts 8 digits, (400) order 30…) for their maximum length and kind ; any other AI accepted as variable, held to the GS1 character set ; and 48 data characters at most, AIs included. The order of the AIs is kept as given. **`gs1Text`** sets the human-readable line : `'spaced'` by default, `(01) 09501101530003 (10) LOT-42` as GS1 prints it, or `'compact'`, as typed.
  - **`itf_14`** : the code of cartons and trade units, 13 digits (the check digit is computed) or 14 (it is verified), interleaved 2 of 5 with **wide bars 2.5 times the narrow ones** — the ratio GS1 aims at, drawn on a grid twice as fine as the narrow bar so both widths stay whole — and a quiet zone of ten narrow bars. **`bearer`** draws its bearer bars, two narrow bars thick and touching the bars : `'frame'` around the code and its quiet zone (the default, as GS1 recommends), `'bars'` top and bottom only, or `'none'`. They are rectangles of the laid-out symbol, so both exports draw them unchanged. The quiet zone lives inside the bearers, so the plate gets a margin outside them, left and right, as wide as the top one (`verticalMargin`).
  - ⚠️ A scanner reports a GS1-128 as `code_128` and an ITF-14 as `itf` : the Barcode Detection API names the symbology, not its GS1 use.
- **New helpers** : `encodeGS1_128` (with `parseGS1`, `GS1_PREDEFINED`, `GS1_VARIABLE`, `GS1_128_MAX_LENGTH`) and `encodeITF14` (with `ITF_DIGITS`, `ITF_WIDTHS`) ; `completeGS1Number`, the completion or verification of a check digit, now shared in `gs1CheckDigit` by the EAN, UPC and ITF encoders. `pickValues` takes a `FNC1_MARK` among the character codes and writes it as FNC1 in whatever set is current. `encodeBarcode` passes its other options on to the encoder (`gs1Text`), and `layoutBarcode` takes `bearer`. **`BarcodeContentError`** gains the reason `syntax` (an element string that is not `(AI)data…`), and its `data` names the offending `ai`.
- **25 more tests** (95 in all) : GS1's own GTIN and SSCC examples and a lot/date string against values worked out by hand, the separators and set C resuming after them, every refusal (length, kind, check digit, syntax, character set, 48 characters) ; the interleaved 2 of 5 table, ITF-14's start, first pair and stop module by module, its 241 units, the three bearers and the margin outside them.
- The lab page : GS1-128 and ITF-14 in the barcode playground (with `gs1Text` and `bearer` there), a GS1-128 block (a pallet SSCC, a GTIN with expiry and lot, a contained GTIN with count and order, the compact text) and an ITF-14 block with its three bearers ; refusals worded per reason, the offending AI in front.
- **New `helpers/barcodes/parseGS1Date( 'YYMMDD' , { today } )`** — a GS1 date as an ISO date, and `GS1_DATE_AIS` : the AIs that carry one, (11) to (17). 🔑 The century slides around today as GS1 sets it — more than 50 years ahead is the past century, more than 49 back the next one — and day `00` is the last day of the month, February of a leap year included ; anything that is no date gives `null`. **6 more tests** (259 in all).

**📷 Reading codes with the camera — and every code the library draws read back by an independent reader**

- **New `components/barcodes/BarcodeScanner`** : films with the back camera and reports every code it reads through `onDetect( { value , rawValue , format , symbology , gs1 , elements , cornerPoints , boundingBox } )`. `formats` takes the names of the Barcode Detection API and defaults to `SCANNER_FORMATS` — `qr_code`, `code_128`, `ean_13`, `ean_8`, `upc_a`, `itf`, the codes the library draws (a GS1-128 reads as `code_128`, an ITF-14 as `itf`). 🔑 **One code, one call** : a code held in view is reported once, then again only after `dedupeDelay` (1500 ms) out of view. 🔑 **The camera is held only while it films** : it opens when `active` and the page is shown, and every track stops when either stops and on unmount — a hidden tab keeps no camera light on ; a stream that arrives after the engine failed, or after unmount, is stopped on arrival. It draws its own states — opening, refused (with how to allow it), no camera or a camera already in use, no HTTPS — with a retry where one can help, a viewfinder (`showViewfinder`), and the torch where the camera has one (`showTorch`, Chrome on Android). `interval` (100 ms) paces the readings ; `facingMode`, `onReady( { engine , formats } )`, `onError( error , status )`, labels under `components.barcode.scanner`. It makes no sound : pair it with `useFeedbackSignal`. ⚠️ HTTPS only, as every camera on the web.
- 🔑 **Two engines, one API** (`components/barcodes/engine`) : `createDetector( formats , { engine } )` uses the browser's own `BarcodeDetector` where it reads every requested format — Chrome on Android and macOS — and otherwise ZXing compiled to WebAssembly through **`zxing-wasm`, a new optional peer** (`^3.1.0`), imported dynamically so neither its JavaScript nor its 1 MB binary is ever downloaded on a phone that has a native detector. 🔑 ZXing is called directly — each frame copied to a canvas and read in « Plain » text mode — and not through a `BarcodeDetector` ponyfill : a ponyfill must return what the standard API returns, which has no field for the symbology identifier, so it throws away the one thing that tells a GS1-128 from a plain Code 128 — a pallet label `(00)…` would read as twenty digits like any other. `engine="zxing"` forces it — the path of every iPhone, worth replaying on Android ; `engine="native"` refuses the fallback.
- 🚨 **The WebAssembly is served by the application, never by a CDN.** Left to its defaults, `zxing-wasm` fetches its binary from jsDelivr : no reading without a network, a third-party request on every first scan, and a strict CSP blocks it. **New `oihana-copy-zxing-wasm`** (and `bun run copy-zxing-wasm`), on the model of `oihana-copy-maplibre-worker` : it copies the installed reader into `public/zxing/<zxing-wasm version>/`, and the engine points `locateFile` there with the exported `ZXING_WASM_VERSION` — so an upgrade never pairs a new loader with a cached old binary. Absent peer, ordinary outcome : it says so and exits `0`. Applications that scan add it to their `predev` / `prebuild` and ignore `/public/zxing/`.
- 🔑 **The same reading from either engine** — new **`helpers/barcodes/normalizeScan`**. The engines disagree on GS1 : a native detector may put the AIM symbology identifier in the text (`]C1…` on Android), ZXing keeps it apart, and the standard API has no field for it. Every reading becomes `{ value , rawValue , format , symbology , gs1 , elements }` : `value` is the data alone, the field to use ; `rawValue` the text as the engine gave it ; `symbology` the AIM identifier (`]C1`, `]E0`…) wherever it came from ; `gs1` whether the code carries GS1 data — from the identifier, ZXing's content type, or a separator inside a Code 128 ; `elements` its GS1 elements `[ { ai , data } ]`. An identifier is only taken off when it names the format read. **`splitGS1`** cuts an element string as readers return it — AIs and data run together, a separator (`GS`, ASCII 29) after each variable-length element — knowing every AI's length from its first two digits (`GS1_AI_LENGTHS`) and the fixed lengths from `GS1_PREDEFINED` ; what cannot be split gives `null` rather than a guess. Readings are deduplicated on `value`, so the same code is the same code whichever engine read it.
- **The offline service worker keeps the reader** : `sw.offline.template.js` now answers `/zxing/` cache-first — kept after its first fetch, so a scan works offline. Nothing else changes : the worker still caches pages only. **`preloadScanner()`** fetches the reader ahead of need — call it while online on a device that will scan without a network ; it does nothing where the native detector reads every format, unless forced.
- **The library's encoders read back** : 53 more tests (162 in all) rasterize every code the library draws and have ZXing read it, offline, from the very binary the scanner serves — QR codes in every mode and correction level, Code 128 across its three sets and control characters, five GS1-128 element strings recognized as GS1 (`]C1`, FNC1 found), EAN-13, EAN-8, UPC-A, ITF-14 under its three bearers, both text layouts, no vertical margin. The encoders were checked against the standards' tables ; here a reader that owes them nothing has the last word. `tests/support/zxing.js` holds the rasterizer (to PGM, no canvas needed) and the reader. And `normalizeScan` : the Android form with `]C1` in the text, ZXing's form, a GS1 identifier over data that is no element string, separators with and without an identifier, a plain Code 128 left alone — and the five GS1-128 of the library, read as the engine reads them, coming back `gs1` with exactly the elements they were drawn from, while a plain Code 128 of digits is not taken for GS1.
- **New lab page « Scanner »**, after « QR & barcodes » : the scanner with its settings — on or off, beep and vibration through `useFeedbackSignal`, the engine (auto, native, zxing), the formats (all, QR, products, logistics) — the engine that runs, the formats the browser's own detector supports (why `auto` picks it or falls back), `preloadScanner()`, and the codes read, newest first — the normalized value, a GS1 badge, the symbology, the split elements, and the raw value when it differs. Open it on a phone through the deployed lab, which has HTTPS.

**⌨️📷 A scan field : the camera or the keyboard, the same reading**

- **New `components/inputs/InputScan`** : an `Input` with a camera button stuck to it — `BarcodeScanner` opens in a `Modal`, full screen under `sm`, in a window above — and a field that takes what is typed, sent with Enter. 🔑 **Enter is taken**, so a scan field inside a `<form>` never submits it ; the camera button is `type="button"` for the same reason. **`onScan( reading )`** gets the same reading from both sources — `{ value , rawValue , format , symbology , gs1 , elements , source }`, `source` being `'camera'` or `'keyboard'` (and `'wedge'` once a hardware scanner is supported). 🔑 **The library knows no trade** : **`validate( reading )`** returns `true` or a message ; refused, the message shows under the field, **`onReject( reading , message )`** is called and `onScan` is not. **`closeOnScan`** (on) closes the camera after a code, off for a run of scans ; **`clearOnScan`** (off) empties the field after each accepted code — otherwise it shows the last one, a GS1 code as on its label. `formats` and `scannerProps` go to the scanner, `showCamera` hides it, labels under `components.input.scan`. It makes no sound : the demo pairs it with `useFeedbackSignal`.
- **A GS1 code typed by hand reads as the scanned one** — new **`helpers/barcodes/readTypedCode`** : plain text is trimmed and normalized ; an element string written as on a label, `(01)09501101530003(10)LOT-42`, is checked like a GS1-128 to be drawn (fixed lengths, check digits, character set) — a mistyped check digit is refused with the element at fault — and its `value` is the element string a reader returns for the same label, separators included, through the new **`joinGS1`**, the inverse of `splitGS1`. An operator copying a damaged label gets the very value a camera would have read.
- **9 more tests** (171 in all) : `joinGS1` and `splitGS1` undoing each other, `readTypedCode` on plain text, on GS1 strings, on a wrong check digit — and four GS1-128 element strings, typed and scanned, giving the same `value` and the same `elements`.
- The inputs page gains a « Scan » row : a plain scan field, and one that accepts EAN-13 only and takes a series ; the last `onScan` and `onReject` printed as received.

### Signals and sound

**🔔 A sound and a vibration that tell what just happened**

- **New `hooks/useFeedbackSignal`** : `signal( 'success' | 'warning' | 'error' | … )` plays a short sound and vibrates, so an outcome — a code scanned and accepted, one refused — is known without looking at the screen. Three signals told apart by ear : one short high beep (1 kHz, 80 ms) for `success`, two beeps for `warning`, a long low buzz (220 Hz square, 350 ms) for `error`, each with its own vibration pattern. `signals` adds others or replaces these — a sequence of tones (frequency, duration in ms, wave, silence before) and a `navigator.vibrate` pattern. `sound`, `vibration` and `volume` are the screen's settings. Returns `{ signal , unlock , unlocked , supports }`.
- 🔑 **A signal, never a message** : the hook draws nothing and toasts nothing — the screen decides what it shows beside the sound, the rule `CopyBadge` already follows. 🔑 **Synthesized, not played** : Web Audio oscillators, no sound file to fetch or cache, so the first signal works offline ; every tone fades in and out over 5 ms so it does not click.
- **What browsers allow, handled** : sound only plays after a first gesture on the page — with **`autoUnlock`** (on by default) the first click or key press anywhere unlocks it, no permission prompt involved ; `unlock()` does it by hand, `unlocked` says where it stands. 🚨 A signal asked for while locked is **dropped, never queued** : outside a gesture a browser may keep `resume()` pending until a later click, and a beep that came out then would lie — the wait is cut at 200 ms. Vibration works on Android and is silently skipped elsewhere (no iPhone has it) ; `supports` says `{ audio , vibration }` after hydration. **`ignoreSilentMode`** (off by default) plays through an iPhone's silent switch on Safari 17+ — it overrides a choice the user made, so it is the screen's to turn on.
- **New `helpers/audio`** : `playTones( context , tones , { at , volume } )`, the scheduling alone — one oscillator and one gain per tone — with `DEFAULT_SIGNALS` and `RAMP` ; and `sharedAudioContext` (`getAudioContext`, `resumeAudio`, `isAudioRunning`, `subscribeAudio`, `hasAudio`, `RESUME_WAIT`), **one audio context for the whole page**, created on the first request and never at import, so nothing runs on the server.
- **14 more tests** (109 in all), against a fake audio context that records what it is asked : the oscillators and their wiring, tones following each other with their gaps, the fade in and out, a square wave played softer, the volume held between 0 and 1, the three default signals told apart ; one shared context, no sound and no error without Web Audio, a pending resume answered « no » instead of a beep for later, subscribers told, the iPhone audio session set to playback on request.
- **New lab page « Signals »** in the feedback section : the device state (unlocked, Web Audio, vibration), the screen's settings (sound, vibration, volume, the silent switch), the three signals as large buttons, a signal of our own, and a scan where the screen shows an alert beside the signal.

**🔇 One switch for every sound and vibration, kept on the device**

- **New `contexts/feedback`** — `FeedbackProvider` and `useFeedback()` — the device's settings for every signal : `{ sound , vibration , volume }` with `setSound`, `setVibration`, `setVolume` and `toggleSound`. 🔑 **A master switch, never a second opinion** : `useFeedbackSignal` plays when the screen asks AND the settings allow — a screen can silence what is on, never sound what was turned off ; sound and vibration are switched apart ; the volume is the screen's when it names one, the settings' otherwise. 🔑 **Kept on the device, not the account** — the device is what makes the noise : a shared terminal in a loud warehouse, a phone in a meeting. The settings live in `localStorage` under keys derived from `storageKey`, one key per setting, read through `useSyncExternalStore` like the theme so the server and the first client render agree ; no cookie. `defaultSound`, `defaultVibration`, `defaultVolume` hold before the device has said otherwise. **Without a provider nothing changes** : every signal plays as the screen asks, as before. `useFeedback()` returns `null` outside one rather than throwing.
- **`ApplicationProviders` mounts a `FeedbackProvider`**, with the new prop **`feedbackStorageKey`** — name it per application, as `navigationStorageKey`. Inert until someone touches a setting.
- **`hooks/useFeedbackSignal` obeys it** : its `volume` option no longer defaults to 0.6 but to the device's volume ; `sound` and `vibration` still default to on, under the switch.
- **New `components/buttons/SoundButton`** : mutes and unmutes every signal on this device. A toggle button — named after what pressing does (« Mute », translated under `components.buttons.sound`), `aria-pressed` for whether it is down — showing a speaker or a speaker struck out. Renders nothing outside a `FeedbackProvider`.
- **`display/ui/Navbar` : a fourth end-section control, `sound`**, the `SoundButton`, placed before the theme switch. **Opt-in** : `controls={ { sound : true } }` shows it, where `fullscreen`, `lang` and `theme` stay shown by default — an application's navbar does not gain a button it never asked for.
- **New `helpers/audio/resolveFeedback`** with `DEFAULT_VOLUME` : the rule above, as a pure function — 5 more tests (176 in all).
- **In the lab**, the navbar shows the sound switch ; the Signals page opens on « The device's master switch » — the `SoundButton`, sound, vibration and default volume, and what `useFeedback()` holds — and its own settings now only silence, the volume left to the device until the page names one. The scanner and scan field pages follow the switch too.

### Field input

**🔢 A numeric keypad for the thumb**

- **New `components/inputs/NumericKeypad`** : a quantity typed on large keys that never move — made for a phone held in one hand, a glove on, eyes on the shelf. The number shows big in an `<output>` with its `unit` (`m³`, `kg`, `pieces`) ; 🔑 **the display is not a field, so no system keyboard ever opens** and slides over the screen. Keys 1 to 9 and 0, ⌫ (the last character), C (everything), the language's decimal separator (`,` in French) when **`decimals`** is above 0, **−/+** around the display stepping by **`step`** (`showStepper`, on by default), and a confirm button when **`onSubmit`** is given. **`layout`** : `'phone'` puts 1-2-3 on top (the default), `'calculator'` 7-8-9. **`size`** : `md`, `lg`, `xl` — keys of 48, 56 or 64 pixels, never under 48. Controlled or not : **`value`** / **`defaultValue`** / **`onChange`**.
- 🔑 **A number, never a string** : `onChange` receives a `number`, or `null` while nothing is typed — `0` is a quantity, empty is not. What the screen shows meanwhile (`12,` or `0,50`) is kept apart, so a trailing separator or zero stays on screen while it is being typed.
- 🔑 **A key past a limit is refused, not corrected** : past **`max`**, one decimal too many, more than 15 digits, a negative number (refused by default — **`min`** is 0 ; a negative `min` lets the stepper under 0) — the value stays as it was and **`onLimit( { reason , value } )`** says why (`max`, `min`, `decimals`, `length`), with the value the key would have given. Confirming under `min` is refused the same way. A positive number under `min` is let through while typing : `1` is on its way to `15`. Nothing is ever brought back inside the range by itself — a quantity that changes on its own is a quantity nobody typed.
- **The physical keyboard works when the keypad has the focus** : digits, `.` or `,`, Backspace, Delete and Escape (clear), `+` and `-` (when the stepper shows), Enter to confirm. 🔑 **Enter is taken**, so a keypad inside a `<form>` never submits it, and every key is `type="button"`. Escape on an empty keypad is let through, to close the sheet or window around it. The keys are no tab stops — the keypad is, and its confirm button : a tap on a key keeps the focus on the keypad, so the keyboard goes on working after a tap.
- **Accessible** : a named group (`label`, or « Numeric keypad » under `components.input.keypad`), the display announced as it changes, ⌫, C, − and + named (`backspace`, `clear`, `decrease`, `increase`), the confirm button worded by `submitLabel` or `submit`.
- It makes no sound : the demo pairs it with `useFeedbackSignal` — `success` on confirm, `warning` on a refused key.
- **New `helpers/numbers/applyKeypadKey`** : the keypad's rules as a pure function — `applyKeypadKey( text , key , { decimals , max , min , step } )` returns `{ text , value , refused? }` — with `parseKeypadText`, `toKeypadText` (rounded, never an exponent), `formatKeypadText` (the locale's grouping and separator, keeping what a formatter would drop), `getDecimalSeparator`, `keypadKeyFromEvent`, `KEYPAD_KEYS`, `KEYPAD_LIMITS`, `KEYPAD_MAX_DIGITS`. **39 more tests** (215 in all) : leading zeros, decimals, every refusal, backspace and clear, the stepper from empty, toward the range and away from it, without float noise, negative numbers, submit, the keyboard mapping, the French and English display.
- The inputs page gains a « Numeric keypad » row in Numbers : a plain keypad with its layout and size, a volume in m³ with three decimals between 0.5 and 50, and a picking line whose « Enter the quantity » opens the keypad in a `BottomSheet` ; the last `onChange`, `onSubmit` and `onLimit` printed as received, and heard once the demo's « Beep and vibration » switch is on.
- **New `inline` option on `components/checkboxes/Toggle`** : the label stays next to the switch and the toggle is only as wide as its content (`w-fit`), instead of the label and the switch spreading to the two ends of the width — the default, kept, for a list of settings. Shown in the toggle demo.
- **The lab's demos are silent by default** : the scanner, the scan field and the keypad each gain a « Beep and vibration » switch (`inline`), off until turned on. The Signals page, whose subject is the sound, is left as it is.

**⏩ − and + that go on stepping while held down**

- **`NumericKeypad` and `InputCounter` : new `repeat` option** (off by default), with **`repeatDelay`** (400 ms) and **`repeatInterval`** (100 ms). A press steps at once, on the pointer going down ; held past the delay, it steps again every interval — ten a second, a steady pace that does not overshoot — until the pointer is lifted, leaves the button or is cancelled, the window loses the focus or the page is hidden. 🔑 **It stops at the first step refused** : the keypad at its `min` or `max` calls `onLimit` once, not ten times a second, and the counter stops at its bound. Nothing else changes : a short tap is still one step, a keyboard click still one step, and holding `+` or `-` on a physical keyboard already repeats at the system's pace. The two buttons no longer open the context menu on a long press, select no text and do not wait for a double tap.
- **New `hooks/usePressRepeat( action , { delay , enabled , interval } )`** : the handlers to spread on any button that should repeat while held ; the action returns `false` to stop. The latest action is always the one called, so a repeat steps from the value on screen. Disabled, it is a plain `onClick`.
- **New `helpers/timers/createPressRepeat`**, the timing alone with injectable timers, and `PRESS_REPEAT_DELAY`, `PRESS_REPEAT_INTERVAL`. **8 more tests** (223 in all), against a fake clock : a tap is one step, the delay then the pace, the options, a refusal that ends the repeat and is made once, a press refused at once, a restart that never runs two clocks.
- In the lab, the m³ keypad repeats, and the counter demo gains a quantity from 0 to 500 that does.

**👆 One choice in one gesture : `RadioFilter`**

- **New `components/radios/RadioFilter`** : daisyUI's `filter`, wrapped — a row of large buttons of which one can be chosen ; once it is, the others fold away and a `×` comes up to take the choice back and show them all again. A reason picked in one gesture (« Damaged », « Missing »), or any quick single choice under the thumb. The API of `RadioGroup` : `name`, `options : [ { value , label , disabled } ]`, `value` / `defaultValue` / **`onChange( value | null )`** — the option's `value` as given, a number staying a number, and `null` when the choice is taken back — `label`, `legend` with `useFieldset`, `helper`, `error` ; plus `size` (`xs` to `xl`), and `color` and `style` (`outline`, `soft`…) dressing every option. daisyUI keeps a filter's checked radio out of its checked colour, so the chosen button looks like the others.
- 🔑 **Native radios** dressed as buttons : the arrow keys move through the options — every option shows again while the keyboard is in the group — and the choice is sent with a `<form>` under `name` (`''` once taken back). A label is therefore a **string** : daisyUI draws it from the radio's `aria-label`, which also names it for a screen reader. The group is a `radiogroup` named by its `label`.
- 🚨 **The `×` is a radio, never an `<input type="reset">`** : daisyUI documents both, and a reset button inside the application's form would empty the whole form, not this choice. It is always there — without it, the folded options would never come back. Named « Clear the choice » under the new `components.radio.filter.reset`, or by `resetLabel`.
- The radios page gains a « RadioFilter » section : the reason for a discrepancy with the value received, the five sizes, colours and styles with a disabled option, and the filter inside a form — a required reason, the data sent, and a comment that `×` leaves alone.

### Files and media

**⌨️ Two daisyUI components the library did not wrap yet : `kbd` and `file-input`**

- **New `components/Kbd`** : a key of the keyboard, or a short code typed by hand, rendered as the HTML `<kbd>` element with daisyUI's `kbd` and its five sizes (`xs` → `xl`, no colour : daisyUI ships none). **`keys`** draws a combination — `<Kbd keys={ [ '⌘' , 'K' ] } />` — as a `<kbd>` of `<kbd>`s, the nesting HTML uses to say « press these together », with a `separator` (`'+'` by default) that a screen reader reads out — any node : a word for a sequence (« G then G » is not a combination), an icon, an emoji ; `keyClassName` and `separatorClassName` style the parts. ⚠️ An icon separator is silent to a screen reader : pair it with `sr-only` text, as the JSDoc and the demo show. Renders nothing without a key. No `'use client'` : usable from a server component.
- **New `components/inputs/FileInput`** : the native file picker with daisyUI's `file-input` — eight colours, `ghost`, five sizes — laid out like `Input` (`label`, or `legend` with `useFieldset` ; `error`, which turns the field red, or `helper` below ; `aria-invalid` and `aria-describedby` wired). 🔑 **`onChange` receives the files** — an array of `File`, empty when the selection is cancelled — with the event as a second argument, the same contract as `Input`, whose handler receives the value. `accept`, `multiple`, `capture`, `name`, `required`, `disabled` and `ref` reach the `<input type="file">`. ⚠️ The button's text is the browser's own, in the browser's language, and nothing changes it ; ⚠️ `capture` (`'environment'` / `'user'`) opens a camera on a phone and is ignored on a desktop.
- **New generators `themes/components/kbd` and `themes/components/fileInput`** (`getKbdClasses`, `getFileInputClasses`), with their literal class maps.
- The typography page gains a `Kbd` section (single keys, sizes, combinations, an icon separator with its hidden text, keys inside a sentence) ; the lab a « File » demo — now the « File » page of the « Files & media » group — every handler printing the files it received.

**📸 A photo taken on the spot, shrunk and stripped before it leaves**

- **New `components/media/PhotoCapture`** : a large button opens the back camera of a phone at once (`capture`, `'environment'` by default) — the file chooser on a desktop — and **`allowGallery`** (off) adds a second button for a photo already taken. Every photo is shrunk before it leaves the component and shows as a thumbnail with its weight and a button to remove it ; the buttons go away once **`max`** (1) is reached. **`resize`** sets the shrinking — `{ maxSize , quality , type }`, 1600 pixels, 0.8 and JPEG by default. **`onChange( photos )`**, each `{ id , file , url , width , height , size , originalSize , location? }` : `file` is what to send, `url` the preview, released when the photo is removed and on unmount. With **`name`**, the shrunk files also go with a `<form>`, through a hidden file input filled by `DataTransfer`. A file that is not an image, or that the browser cannot read (a HEIC photo in Chrome on a desktop), is refused with a message and **`onError( error , file )`**. `label`, `helper`, `error`, `disabled`, `size`, labels under `components.media.photo`. Keeping the photos until the network comes back, and sending them, stay the application's.
- 🔑 **Nothing of the original metadata leaves** : no EXIF, **no GPS**, whatever the photo — encoding from a canvas writes the pixels and nothing else. A property, not an accident : a small JPEG is encoded again too. **`readLocation`** (off by default) reads the position from the original first and gives it apart, as data — **`location : { latitude , longitude , elevation? }`**, the names of schema.org's `GeoCoordinates` (`elevation`, not the Geolocation API's `altitude`), negative below sea level, or `null` when the photo has none. ⚠️ Most have none : iOS takes the position out before a page sees the file, and an Android camera only records one when its own setting says so.
- **New `helpers/images/resizeImage( file , { maxSize , quality , type } )`** — browser only : decodes the image upright, draws it no larger than `maxSize` (never enlarged), encodes it again, and returns `{ file , width , height , originalWidth , originalHeight , originalSize }`. 🚨 **The photo is turned before its EXIF goes** : a phone often stores its pixels unrotated and says how to turn them in the EXIF, which the encoding removes — so the image is decoded with `imageOrientation : 'from-image'`, or the photo would come out lying on its side. A browser that cannot encode the asked type (WebP in an older Safari silently gives PNG) gets JPEG ; a transparent PNG turned to JPEG gets a white background rather than a black one. **`ImageResizeError`** with `reason` : `type`, `decode`, `encode`. **`RESIZE_DEFAULTS`**.
- **New `helpers/images/exif`** — a reader of only what is needed, never a writer : **`hasExif( bytes )`** and **`readGpsLocation( bytes )`**, over the first `EXIF_READ_LENGTH` bytes of a file ; both byte orders ; anything malformed reads as nothing there, never throws. And **`helpers/images/fitWithin( width , height , maxSize )`**. **12 more tests** (235 in all), on JPEG built byte by byte : the size within its bound and never enlarged, the `Exif` segment found after an APP0 and absent from a JPEG as a canvas writes it, degrees-minutes-seconds turned to decimal degrees, south and west, the elevation and its sign, little- and big-endian, and nonsense — a zero denominator, a latitude past 90° — read as no position.
- The lab's « Photo » page, in the « Files & media » group, shows it : the resize settings and both options, one photo, up to three in a form with what the form receives, the last `onChange`, and `resizeImage` alone — the original and the result side by side, size, weight, format, EXIF present then absent, and the original's GPS.

**📥 Files dropped from the desktop, checked before they are taken**

- **New `components/media/FileDropzone`** : a zone files are dragged onto from the desktop, which is also a button — a click, Enter or Space opens the file chooser, and on a phone, where nothing can be dragged onto a page, a tap does (the sentence says « Tap to choose files » under a coarse pointer). 🔑 **Every file is checked before it is taken** : **`accept`** (the syntax of a file input — MIME types, `image/*`, `.pdf`), **`maxSize`** / **`minSize`** in bytes, **`maxFiles`** (those already there counted, the first dropped kept), **`minWidth`** / **`minHeight`** / **`maxWidth`** / **`maxHeight`** for images — decoded upright, and only when such a rule is set — and **`validate( file )`**, a rule of the host's returning `true` or a message. A file refused never enters the list : it shows under the zone with its reason, worded with its weight and the limit (« too heavy (7.2 MB, 5 MB at most) »), and **`onReject( [ { file , reason , message } ] )`** is called. While files hover it, the zone turns « drop to add » or « not accepted here » — from their types alone, all a browser tells before the drop. **`value`** / **`defaultValue`** / **`onChange( files )`**, each `{ id , file , url? , width? , height? , originalSize? }` ; a list under the zone — a thumbnail for an image, an icon for a PDF, a video, a sound or anything else, the weight, a remove button — that **`showList={ false }`** leaves to the host. **`resize`** (off) shrinks the images through `resizeImage`, which also takes their metadata out. **`name`** sends the files with a `<form>`. `label`, `helper` (shown in the zone : say what it takes), `prompt`, `error`, `disabled`, labels under `components.media.dropzone`. No dependency : the browser's own drag events — `@dnd-kit` moves things within a page, a file comes from outside it.
- 🚨 **A file dropped beside the zone does nothing.** Left alone, a browser opens a file dropped on a page — the page, and whatever was typed in it, are gone. While a zone is mounted, a file dropped anywhere it does not take is ignored, on the zone itself too once it is full or disabled ; a drag of text or a link is left alone. The zone counts the enters and leaves of its children, so it does not blink while a file crosses them.
- **New `helpers/files`** : **`matchAccept( file , accept , { unknown } )`** and `acceptTokens` ; **`checkFiles( files , rules , { count , dimensions } )`**, `checkFile`, `needsDimensions` and the reasons `FILE_REFUSALS` (`type`, `maxSize`, `minSize`, `maxFiles`, `minDimensions`, `maxDimensions`, `decode`, `custom`) — pure, the dimensions read by the caller ; **`formatFileSize( bytes , locale )`** — `7,2 Mo`, `7.2 MB`, steps of 1024. And **`helpers/images/readImageSize`**, browser only. **18 more tests** (253 in all) : types, wildcards, extensions in any case, a file without a type, a drag without names ; each refusal and their order ; the count with the files already there and a refused file taking no place ; the dimensions by file ; sizes in English and French.
- **`PhotoCapture` moves to `components/media/`**, its labels to `components.media.photo` — before it was ever published. `FileInput` stays in `components/inputs/`, a form control among the others.
- **The lab gains a « Files & media » menu group**, after Form — « Codes » now follows it, rather than closing the menu — a page per component as in « Codes » : « File » (`FileInput`), « File drop zone » (`FileDropzone`) and « Photo » (`PhotoCapture`) — replacing the single « Files & media » page. The drop zone page : delivery notes (PDF, 5 MB, 3 files), product photos of 800 × 600 at least, shrunk, and a zone in a form refusing executables ; the last `onChange` and `onReject` printed as received.

### Fixes

**🩹 Asking for the camera no longer leaves it filming**

- 🚨 **`hooks/useMediaPermission` : `request()` stopped nothing it opened.** To ask for the camera or the microphone it opens the device — and it kept the stream : the camera light stayed on and the device stayed busy until the tab was closed, with nothing on screen using it. The stream is now stopped, track by track, as soon as the permission is granted ; the component that films opens its own when it needs one. Found while preparing the camera scanner, which relies on this hook.
- **`hooks/useMediaPermission` : the `change` listener is removed on unmount.** It was attached to the permission status and never taken off — harmless thanks to the mounted guard, but left behind for every mount ; and a query that answers after unmount no longer attaches one at all.

**🩹 A release no longer wipes the device's settings it was told to keep**

- 🚨 **`config.versionCheck.keepLocal` matched its keys one by one**, so the settings written under a prefix — the sound, vibration and volume of `FeedbackProvider`, one key each — had to be listed one by one, and an application that listed `my-app:feedback` kept none of them : on every new version, `ApplicationProviders` emptied the storage and the device's settings went with it. **`helpers/storage/clearStorage` now takes a prefix ending with `*`** — `'my-app:feedback:*'` keeps every key under it, a setting added later included — and exact names as before. `useVersionCheck`'s `keepLocal` and `keepSession` read it the same way. **5 more tests** (264 in all).
- **The lab keeps its menu and its sound settings across releases** : its `keepLocal` gains `oihana-next-ui:lab:nav` and `oihana-next-ui:lab:feedback:*`.

### Documentation

**📚 New guides in the wiki, and the README brought up to date**

- **`wiki/components/barcodes`** : drawing a code — which format for which need, the light plate, exporting to SVG or PNG for a server, GS1-128 written as on the label — and reading one : the two engines and when each runs, HTTPS, serving the WebAssembly yourself with `oihana-copy-zxing-wasm`, keeping it offline with `preloadScanner()`, the one reading `normalizeScan` makes of every engine, and `InputScan`.
- **`wiki/contexts/feedback`** : `useFeedbackSignal` — the three signals, why a signal is never a message, what browsers allow (the first gesture, a locked signal dropped rather than queued, vibration on Android only, the iPhone's silent switch) — and the `FeedbackProvider` master switch kept on the device, with `SoundButton` and the navbar's opt-in control.
- **`wiki/components/media`** : which of `FileInput`, `FileDropzone`, `PhotoCapture` to reach for, what `resizeImage` takes away and why it turns the photo first, keeping a position apart, the checks before a file is taken, and sending the shrunk files with a plain form.
- **`wiki/display/application`** — setting up an application : `ApplicationProviders` at the root and the `Dashboard` chrome in the layouts that show it, the configuration imported on the client (a navigation tree carries functions a Server Component cannot hand down), the order of the stack and what each provider gives, the theme script and the language cookie that agree before the first frame, the keys kept on the device — and the release that empties all but the ones listed in `versionCheck.keepLocal`, key by key.
- **`wiki/contexts/locale`** — translations : bundles whose leaves carry the languages, assembled by `getLocaleFromI18n` ; reading them with `useI18n`, and the `NO_LOCALE`-and-English habit of the library's components ; `I18nText` where a server-resolved string would freeze ; merging the labels the library ships rather than copying them ; `initServerI18n` and `getServerI18n` on the server ; `intl.locales` and `timeZone` for numbers and dates ; and content written in several languages, read by `getLocale*` and edited by `I18nInput`.
- **`wiki/contexts/navigation`** — the menu as data (`LINK`, `COLLAPSE`, `TITLE`, `DIVIDER`) named by id from the `navigation` bundle, the groups open by mode and remembered under a versioned key, the single active link — the longest path that matches ; `Link`, `LinkPending` and `BusyNavigationProvider` — one transition for a whole screen, `navigate` and `run`, the floor that keeps `busy` readable ; state in the URL through the router or `useShallowParam`, and which for what ; `PreviousPathProvider` and `BackLink smart`, mounted high enough to survive the moves they remember.
- **The wiki's index lists the maps guide**, which existed and was linked from nowhere, and the demo app's scenarios. **The README** starts the reader on setting up an application, then lists the guides, the scenarios, and the five commands the package ships — `oihana-copy-maplibre-worker` was missing, `oihana-copy-zxing-wasm` is new.

### The demo app

**🗂️ The lab's menu : Components and Modules**

- **« Lab » gives way to two sections.** **Components** — the daisyUI components and the library's own, with no trade in them : Actions, Layouts, Display, Navigation, Feedback, Form, Files & media. **Modules** — whole families an application adopts or not, most of them on an optional dependency : Codes, Maps, Kanban, Scheduler, Charts.
- **The addresses follow** : `/components/…` and `/modules/…` instead of `/lab/…` — the lab was the experimental place, and these pages show finished components. 🔑 **No link breaks** : `next.config.mjs` redirects every former address for good (308), each module by name to `/modules/…`, every other page to `/components/…`. The pages sit in a route group, `app/(showcase)/`, whose layout holds the `PreviousPathProvider` above both sections — a move from a component to a module keeps what `BackLink smart` remembers. The links written in the demos, the Markdown examples' loader, the README and the wiki follow ; the bundles keep their `app.lab.*` paths, which nobody sees.

**🧭 The lab's inputs page, lighter**

- **The inputs page opens on one category** — « Text » — instead of mounting its twenty-odd demos at once : a long page, and a heavy one. The tab bar gains **a tab per category** (Text, Numbers, Dates, Security, Specialized), bold, before the fields it holds ; « All » is still there. **The tab is in the address** (`/lab/inputs?filter=numbers`, `?filter=keypad`), written in place through `useShallowParam` — a link opens on it, nothing reloads.
- `FileInput` and `PhotoCapture` leave the inputs page for the « Files & media » menu group (see above).

**🎬 Scenarios : screens of use that bring the components together**

- **A third section in the demo app's menu, « Scenarios »** (`/scenarios/…`), after Components and Modules : where a page shows one component and its options, a scenario shows a whole screen of use, built of several. It sits in the same route group, so `BackLink smart` remembers across the three sections. Home takes a house for its icon, which the Components' squares too much resembled. The menu is wider on a large screen (304 pixels instead of 272) : the third level's labels fit.
- **Grouped by trade** : « CRM », « Dashboards », « E-commerce » and « Logistics » — each trade its own group in the menu, its folder of demos and its bundles.
- **« CRM »**, a trade whose pages share one base : a provider mounted by the layout of `/scenarios/crm/` holds forty fictitious customers, four sales reps, their exchanges and their opportunities — generated from fixed seeds, dated from today, kept in memory until the page is reloaded — so what one page changes the others see.
- **« E-commerce » › « Checkout »** (`/scenarios/ecommerce/checkout`) : from the cart to the confirmation, on `Steps`. The cart — quantities on `InputCounter` with `repeat`, a remove button, a promo code through `InputAction`, accepted or refused, and a summary of subtotal, discount, delivery and total ; the delivery — home, pick-up point or store as `PickerOption` choice cards, an address from the French national base with `InputAddressSearch`, a working day from the first possible one with `InputDatePicker` ; the payment — a public test card on a button, `InputCardNumber` with its brand detected, `InputCardExpiry`, `InputCardCVV` four digits long for an Amex, each checked (Luhn, a date to come, a complete code) once « Pay » is pressed, then a simulated bank confirmation by a six-digit `InputPin` and a short wait ; the confirmation — the order number on a `CopyBadge`, a `QRCode` to collect in store, a success toast, and the record the application would send, which keeps only the card's brand and last four digits. Nothing is paid, nothing leaves the page.
- **« Customers »** (`/scenarios/crm/customers`) : the customer base. A search over names, contacts, towns and tags ; three criteria through `OptionFilterPicker` — status and sales rep single, sectors several — each counted, the applied ones as `FilterChip` with a `ClearFiltersChip` ; a sort ; a `Pagination` of ten. A customer opens in a `SidePanel` of five `Tabs` : the summary — status, sector, tags, the contact's e-mail and phone as `CopyBadge`, the address on a small `Map`, the rep, the revenue ; the history of exchanges ; the opportunities with their stage ; the documents, a `FileDropzone` ; the notes, a `TextAreaMarkdown`. Documents and notes are written back to the base. « New customer » opens a `FormModal` : `InputAddressSearch` over the French national address base gives the street, the town and the position, `InputTags` the tags ; the customer joins as a lead.
- **« Sales pipeline »** (`/scenarios/crm/pipeline`) : the opportunities in a `Kanban`, one column per stage — prospect, qualified, proposal, negotiation, won, lost — each header with its count and its total. A card dragged to another stage changes it in the shared base, so the customer's sheet shows it there ; a reorder within a column is kept too. On top, `Stats` of what is open, its value weighted by each stage's odds, what was won and the win rate ; a `SegmentedControl` narrows the board to one sales rep, the other deals keeping their place.
- **« Sales planning »** (`/scenarios/crm/planning`) : the reps' appointments — three weeks of them around today, in the shared base — on a `Scheduler` : the week, the agenda on a phone, and the timeline with a row per rep. An appointment is moved and stretched with the pointer, or dragged to another rep's row through `getResourceId` / `setResourceId` ; a `SegmentedControl` narrows the week to one diary. « Book an appointment » opens a `FormModal` : a customer, a kind — call, visit, meeting, each its own length — and a `SlotPicker` offering the rep's free slots, weekday mornings and afternoons minus what the diary holds.
- **« Map and round »** (`/scenarios/crm/map`) : every customer on a `Map`, grouped by `MapMarkers` when close together and coloured by status ; a sales rep and a working day — the week-end skipped — draw their round with `MapRoute`, the day's appointments joined in order and listed beside the map with their times. The round reads the shared appointments, so one booked or moved in the planning changes it. A customer clicked, on the map or in the list, opens a `MapPopup` holding a `Card` of its essentials, whose « Open the sheet » opens the very sheet of the Customers page in a `SidePanel`.
- **« Site analytics »** (`/scenarios/dashboards/analytics`), the first of the dashboards : a site's audience on one screen, over 7 days, 30 days or 12 months chosen with a `SegmentedControl`. `Stats` of visitors, page views, bounce rate and average duration, each with its `Delta` against the period before — the bounce rate `inverted`, falling being the good news — and its `Sparkline` ; the traffic in a `LineChart`, day by day or month by month ; the sources in a `BarList` with their shares ; the devices in a `PieChart` ; the busy days and hours in a `HeatMapChart` ; ninety days of uptime in a `Tracker` ; the most viewed pages in a table with their trend. The data is generated from a seed per day — the same day always gives the same figures — and the window ends today, worked out in the browser.
- **« Sales and customer service »** (`/scenarios/dashboards/customers`) : a furniture shop on one screen, over the same three periods. `Stats` of revenue, orders, tickets still open — `inverted` — and satisfaction ; the revenue in a `LineChart` against the same days last year ; sales by category in a `BarList`, by channel in a `WaffleChart` out of a hundred ; tickets by reason in a `BarChart`, resolved and open ; the first response time in a `RadialBarChart` — under 4 hours, under 24, beyond ; the average rating on a read-only half-star `Rating`, and day by day in a `Tracker` with its legend ; the best sellers in a table with their trend. The seeded data, the period picker and the panels are now shared by the dashboards.
- **« Project tracking »** (`/scenarios/dashboards/project`) : the rebuild of an online shop halfway through, its dates and its team — an `AvatarGroup` of `InitialsAvatar`. `Stats` of progress and budget spent, their change in points through `Delta`'s `valueFormatter`, tasks done and tasks late ; the phase the project is in on `Steps` ; the work remaining in a `LineChart`, planned against actual ; each workstream done, in progress and to do on a `CategoryBar` ; the hours of each person, spent and planned, in a stacked `BarChart` ; the upcoming milestones, their owner and a status badge — on track, at risk, late. The project is dated from today, so it is always halfway through.
- **« Order picking »** (`/scenarios/logistics/picking`) : a picking line from end to end. Scan the location, then the product, with `InputScan` — a wrong code buzzes, says what was expected and stays on the step ; enter the quantity picked on a `NumericKeypad` in a `BottomSheet`, the expected quantity as its `max` ; when it falls short, choose a reason with `RadioFilter`, and for damage take its photo with `PhotoCapture`, required ; confirming prints the record the application would send — location, product, expected and picked, the gap, the reason, the photo shrunk, the time. `Steps` follows the line. The labels to scan are drawn on the page with `Barcode` — two right, two wrong : a phone scans them off the screen, or they are typed, or used with a click — and the beep and vibration of `useFeedbackSignal` wait for their switch. At the bottom, each component used leads to its own page.
- **« Counting a location »** (`/scenarios/logistics/inventory`) : the book stock against what is really there. Scan the location ; scan each product and enter how many on a `NumericKeypad` in a bottom sheet — or enter it from its line, for one that cannot be found, a line never counted closing at 0 ; a product not expected there joins the count, at 0 in the book. 🔑 **Blind by default** : a `Toggle` hides the book stock while counting, so one counts what one sees rather than the number one expects. Once the count is over the book shows, with each gap, and **every line off asks for one recount**, the second count being the one kept. Each gap confirmed takes a `RadioFilter` reason — damaged, lost or stolen, movement error, other — and confirming prints the count, both counts per line, and the stock adjustments, signed.
- **« Receiving a delivery »** (`/scenarios/logistics/receiving`) : a pallet checked against its order, the GS1 labels read in full. Scan the pallet's SSCC `(00)` to open the receipt — another pallet is refused ; scan each parcel label, `(01)` product, `(10)` lot, `(17)` expiry, `(30)` quantity : the GTIN finds the line, the quantity adds up, the lot and the date are kept under the line ; an expired parcel is refused, one expiring within 30 days warned of, a product not ordered refused. A table follows each line — expected, received, complete, short or in excess — and a keypad in a bottom sheet corrects a count. Closing asks a `RadioFilter` reason for each line that is off and the photo of the signed delivery note ; confirming prints the record, lines with their lots. The labels are drawn on the page with their dates worked out from today, so the demo does not age.

## [0.31.0] — 2026-10-09

**🔗 A link that says its own navigation is pending — opt-in**

- **New `components/links/LinkPending`** : sits inside a `next/link`, reads Next's `useLinkStatus`, and trades its children — the icon, as a rule — for a spinner from the click to the first render of the destination. Outside a link, the children stand as they are. ⚠️ How long it shows is Next's to decide : on a route with a `loading.js` the first render is the fallback, prefetched in production, so the spinner lives milliseconds there ; it earns its keep on routes without a loading boundary, and in development, where nothing is prefetched. Hence **off by default everywhere**.
- **`pendingIndicator` on `Link`** (an indicator after the content), **`MenuLink`** and **`LinkTabs`** (the icon trades for the indicator), and **on the navigation menu** through `NavigationProvider`'s `pendingIndicator` — `ApplicationProviders` hands it `navigationPendingIndicator`. `true` for the defaults, or `LinkPending`'s own props — `animation` (`spinner`, `ring`, `dots`, `bars`, `ball`, `infinity`), `color`, `size`, `className` — as in `pendingIndicator={ { animation : 'dots' } }`. A consuming application asked for the option to exist now, to switch on where it serves.
- The tabs demo shows it on its path tabs, and on a row of menu links with `dots` ; the lab's own sidebar has it on.

**🔍 A search that says it is in flight, and may keep out of the screen's transition**

- **`hooks/useFilterParams` : option `shared` (default `true`) and a `busy` in its return.** Under a `BusyNavigationProvider` every push went through the screen's transition — a search field included, whose every pause of typing faded the whole list. `shared : false` keeps a push on the hook's own transition, so the surface does not fade for it. And `busy` always says a push is in flight : the screen's `busy` when shared, the hook's own otherwise — outside a provider, a plain push had no pending state at all until now.
- **`components/inputs/InputSearch` : prop `busy`.** The clear button trades its icon for a spinner and ignores clicks, `aria-busy`, but stays in the tab order — one sign of waiting per field, so the search button, when shown, keeps its icon and only ignores clicks ; the field keeps taking keystrokes, so a reader can change their mind mid-wait. Not a native `disabled`, which would drop the focus of whoever pressed the button. Asked for by a consuming application whose lists fade on every filter.
- **`components/inputs/UrlSearch` : prop `shared`** handed to the hook, and the hook's `busy` handed to the field : by default the list fades AND the clear button spins ; with `shared={ false }`, the clear button alone.
- **`components/dropDowns/DisplayDropDown` : with `pageKey`, the mode is written through the screen's shared transition** when there is one, like a filter — the list fades while it is laid out again. `shared={ false }` keeps the plain push.
- The inputs page's search demo gains two frames : a `busy` toggle, and a URL search under a provider with `shared` on a toggle and a surface that fades.

## [0.30.2] — 2026-10-08

**🔁 The shared transition takes work that is not a navigation**

- **`contexts/busyNavigation` : the provider's value gains `run( work )`** — the same `useTransition` that `navigate( href )` pushes through, for what is not a push : a Server Action, then a `router.refresh()` ; a mutation, then a reload. An async function keeps `busy` up until it resolves, and `BusySurface` fades the data for the whole of it, floor included. Found in a consuming application whose refresh button cleared a server-side cache then re-rendered the page : its private `useTransition` greyed the button and nothing else, while the stale figures stayed on screen for the three seconds of the read.
- ⚠️ **What follows an `await` is no longer inside the transition** — React covers the synchronous part and the promise, not the continuation — so a router call or a state update made after one is wrapped in `run` again. The hook's example says so.
- Outside a provider `run` is `null`, like `navigate` : a consumer falls back on its own transition. Nothing written against 0.30.x moves.
- The pagination page's demo gains a second control beside the stepper : a simulated wait, then a refresh, through `run`.

## [0.30.1] — 2026-10-07

**🩹 A bottom sheet's own rows could not close it properly**

- 🚨 **`BottomSheet` said every exit went through the fall, and gave its CONTENT no way to take it.** The swipe, the backdrop and Escape worked ; a row that navigates or a cross in a header could only call `onClose`, which shuts the dialog outright and skips the one behaviour the component exists for. Found on the first real use — a profile menu whose five rows all close it.
- **`children` may now be a FUNCTION**, called with `{ close }` : the request its own rows close through. A node still works, for content that closes nothing, so nothing written against 0.30.0 moves.
- ⚠️ **`close`, not `onClose`.** The first asks the panel to fall and lets the dialog go when it rests ; the second ends it in the frame it is called.
- **The demo had the defect too** — its cross called the parent's state setter — which is what a demo that does not exercise what it documents looks like. Its rows and its cross go through `close` now, and the note says so.


## [0.30.0] — 2026-10-07

**📱 A panel rising from the bottom, dismissed by a swipe down**

- **New `components/modals/BottomSheet`** — what a menu anchored to a corner cannot be on a device held in two hands : the rows fall where the thumb already is, and they span the width instead of hanging off one edge. 🔑 **It carries NO content of its own** : the sheet is the surface, what goes on it belongs to the product. Gathered from one application's profile menu, which keeps every one of its rows.
- 🔑 **The box is neutralised and the inner panel IS the sheet.** daisyUI animates `modal-bottom` on its own, but only for a `<dialog>` that was in the DOM *before* it opened — one created already open has no starting state to run from, so the transition never plays. The `modal-box` gives up its background, padding and shadow to a `motion.div` which carries them and owns the movement.
- 🚨 **Closing is a REQUEST, not an act.** A `<dialog>` closes in the frame it is asked to, which makes every dismissal a disappearance : nothing tells a reader whether their swipe worked or the sheet simply blinked out. Every exit — the swipe, the backdrop, Escape, and whatever the content calls — sets the panel falling, and the dialog closes when the movement rests. Which is why the backdrop and Escape are taken back from `Modal` here : left to it, both would close outright and skip the fall.
- **`animate={ false }` is not a detail.** A sheet that appears because the WINDOW was resized past a breakpoint must not slide : nothing was asked for, and a surface arriving unbidden reads as a glitch. The demo puts that on a toggle, because it is the one behaviour a screenshot cannot show.
- **Swipe down to dismiss**, at the same distance and velocity as `Sidebar`'s swipe-to-close — two surfaces dismissed by the same gesture must answer to the same hand. ⚠️ **Spelled twice for now** : `Sidebar` still carries its own defaults inline.
- ⚠️ **Mounted means open.** There is no `open` prop : render it when the sheet should be there, and let `onClose` take it away. A sheet kept mounted and hidden would hold a `<dialog>` over the page for nothing.
- `maxWidth` caps it — full width at a tablet's thousand pixels reads as a broken layout — and `showHandle` keeps the grab bar, which says the sheet can be pulled down where no label could.
- **Demonstrated in the modals page of the lab**, with generic rows on purpose : a demo that filled the sheet with one product's menu would suggest the sheet knows what a menu is.


**🚧 The page that stands in for a page**

- **New `components/ErrorScreen`** — a number, a line saying what happened, and one way out. 404, 403, and whatever else a product needs to say.
- 🔑 **This library already had the recipe, written out by hand** : its own catch-all page composed the same wrapper, the same `Jump` on a six-extra-large secondary headline, the same `LetterReveal` tagline and the same `LinkButton` — in hardcoded French, inside a library that ships an i18n system. **That page is now the component's demonstration**, which a page that really is a 404 shows better than a card pretending to be one.
- **The illustration is optional.** The shape reads without it — the gathered version always had one, this library's page never did — and an application with no artwork of its own should not have to find some.
- 🔑 **Every word is a prop, and there is no bundle behind this one.** A 404 says « page introuvable » in one product and « this page has moved » in another ; the way out is `/` for some and `/home` for others. What the component owns is the arrangement, not the vocabulary.
- ⚠️ **`title` must be a real string**, not a node : it is read as the illustration's alternative text as well as shown under the number.
- ⚠️ **Server-safe on purpose** — no `'use client'`. The three motions it composes opt into client rendering themselves, so it renders inside a route group or as a bare catch-all alike.
- **`actionPosition` puts the way out above the message or under it.** Under by default — a reader learns what happened, then acts — and `top` for a screen whose illustration already fills the upper half, where the button reads better between the picture and the words. Both orders exist in the wild ; neither is wrong, so neither is hardcoded.
- The backdrop goes through `getPatternClass` rather than a literal, and `pattern={ null }` removes it.


**🩹 The scheduler read a translated field and showed nothing, or an object**

- 🚨 **`helpers/schedule/eventFields` resolved no language at all**, and its result goes to `SchedulerEventField` and `useEventEditor`. A schema.org field spelled `{ fr : '…' , en : '…' }` — as legitimate as a bare string, and what a translated API serves — produced **four different wrongs**, measured on the module itself : a `description` came back `null` and **the row never drew** ; a `Place` whose `name` is translated came back an **object**, which React refuses as a child ; so did an agent's `alternateName` ; and a `PostalAddress` whose country is translated printed `« 1 rue A, 75001 Paris, [object Object] »`, which breaks nothing and reads as rubbish.
- **New `helpers/i18n/resolveLocaleValue`** — the primitive both shapes go through, for when the translated map IS the value you hold rather than a field of something. `getLocaleProperty` is now this, reached through a field name.
- `nameOf` reads its three names — `name`, `alternateName`, `legalName` — through that family, and an address's country with it. 🔑 **The language was already in scope** : `formatValue` has taken `options.lang` for its dates all along, and simply never passed it down. The address it builds for a nested `Place` now gets it too, where it used to fall back to English.
- ⚠️ **A plain object still falls through untouched.** The resolution is asked with the value as its own fallback, so a `Place` or an agent — an object with no key matching the reader's language — comes back unchanged and reaches the branches that know how to read it. Only a map carrying that language is resolved.
- ⚠️ **A map carrying none of the reader's languages still draws nothing**, as before : which language a record was written in is the caller's to name, and no library can guess it.

**🗓️ Month names, and a thing's property in the reader's language**

- **New `helpers/date/monthNames( locale , style )`** — the twelve names, january first, from `Intl` rather than from a translation bundle : twenty-four correctly accented strings every platform already knows, which an axis wants short and a sentence wants long.
- ⚠️ **A LOCALE, not a language, and the region is not decoration** : `en-GB` writes **Sept** where `en` and `en-US` write `Sep`, and `fr-CA` writes **juill.** where `fr-FR` writes `juil.`. An application naming its locales must hand the resolved one over — `helpers/numbers/resolveLocale` does that — or its axes change spelling.
- 🚨 **Formatted on a FIXED date, never on today** : day 15 of a fixed non-leap year, in UTC. Formatting « now » would make the answer depend on when the page renders, and a server and a browser disagreeing on a month name hydrate as a mismatch. **Replayed in two extreme time zones** — UTC+14 and UTC−11 — across seven locales and five styles, with no difference.
- **New `helpers/i18n/getLocaleProperty`** and the seven readers built on it : `getLocaleName`, `getLocaleAlternateName`, `getLocaleDescription`, `getLocaleHeadline`, `getLocaleAlternativeHeadline`, `getLocaleText`, `getLocaleNotes`. A schema.org field is spelled two legitimate ways — `name : 'Oak'` and `name : { fr : 'Chêne' , en : 'Oak' }` — and these answer « the text, in the reader's language » for either, so a caller never switches on which one it was handed.
- 🚨 **This library has the very defect they prevent.** `helpers/schedule/eventFields` reads `value.name ?? value.alternateName ?? …` with no language resolution at all, and hands the result to `SchedulerEventField` and `useEventEditor` : fed a translated payload it returns an OBJECT, which React refuses as a child. The language is already in scope there — `formatValue` takes `options.lang` for its dates — so the repair is short, and it is deliberately **not** in this entry : it changes what the scheduler shows, and that is worth its own reading.
- **Replayed before being kept** : 1 020 cases through the gathered implementation and the new one — a plain string, a translated map, an empty string, a missing language, a fallback language, a number, a boolean, an array, a `String` object, a thing of `undefined` — **not one difference**. The signature is unchanged, fallback value before fallback language included.
- ⚠️ **They read a THING, not a bundle.** The copy of an interface comes from `useI18n` ; this is for the DATA, whose languages are whatever was stored.
- **Not demonstrated in the lab** : neither shows anything on a page on its own.

**✏️ Three invented words leave the lab's copy**

- « portaillée », « se portailler » and « portalled » were a VERB coined on React's `Portal` — and no such verb exists, in French or in English. The NOUN always did, in both, so the sentences turn on it instead : a surface is « placed in a portal », or « goes through » one, rather than being portalled. The three cards of the mounted-open demo now read in parallel.
- ⚠️ **Left alone in the JSDoc** : « portalled » in a code comment is prose for a React developer, where a string on screen is not.

**🎨 A hex colour, as strict as the caller needs**

- **`validateHexColor` takes an options object** — `digits`, `hash`, and the `alpha` it already had. 🚨 **Gathered from an application that wrote `` /^#[a-fA-F0-9]{6}$/ `` in SIXTEEN files rather than call this helper**, because it needed what a boolean could not say : six digits exactly, and the `#` required. A helper nobody can ask the right question of is a helper nobody calls.
- The boolean second argument still works and still means `alpha`. **Replayed before being kept** : 102 cases through both implementations — three and six digits, four and eight with and without alpha, a leading `#`, a double `#`, non-hex letters, the empty string, surrounding spaces, and seven non-strings — **not one difference**.
- `HASH_OPTIONAL`, `HASH_REQUIRED` and `HASH_FORBIDDEN` are exported : a value stored without its `#` is as real a contract as one stored with it.
- ⚠️ **`digits` given explicitly IS the answer**, and `alpha` is then not consulted : a caller naming the lengths has already decided. `alpha` governs the DEFAULT set, where it says whether the two lengths carrying an alpha channel belong to it.
- **Not demonstrated in the lab**, on purpose : a predicate shows nothing on a page, and the component that leans on it — `InputHexColor` — is already there.


## [0.29.1] — 2026-10-06

**🔗 Two controls over one URL parameter stay in step**

- 🚨 **A shallow write announced nothing, so only its author heard it.** `useShallowParam` rewrites the address with `window.history.replaceState`, which fires no `popstate` and does not touch the router — the point of the hook, and also the whole defect : the rendered value is local state, and nothing told the OTHER readers of that parameter to look again. A second control over the same parameter kept showing the value it had until a reload or a Back happened to re-sync it. Which is to say two controls over one parameter — the reason such state lives in the address rather than in a component — could not work at all.
- **The write announces itself now**, on `window`, and every instance re-reads the address bar on hearing it. 🔑 **The announcement carries no value** : the address is the one place the truth lives, and re-reading it is exactly what each instance already did on `popstate`. So the fix adds a listener, not a second source of truth.
- **New `helpers/routes/shallowParamEvents`** — `SHALLOW_PARAM_EVENT`, `notifyShallowParam()` and `subscribeShallowParam()`, which listens for both the announcement and `popstate` : the two ways an address moves without the listener asking. The event name is exported so a screen rewriting the address in place by its own means can join in.
- ⚠️ **Never a synthetic `popstate`.** Next's router listens to it and would read a sort as the browser's Back button : the page would navigate, which is what a shallow write exists to avoid.
- 🔑 **The library already had the same ailment and the same remedy, in another family** : `helpers/storage/writeStorage` dispatches a `StorageEvent` after writing, because the native `storage` event only reaches OTHER tabs, and `subscribeStorage` wraps the listening. This is that shape, applied to the address bar.
- ⚠️ **Two values are normalised**, because the announcement reaches the writer too and its own value must not change twice : a CLEARED parameter now reads back as `initial` rather than as the empty string that cleared it — which the hook's own doc already promised — and a number reads back as the string the address bar actually carries. A caller writing a string, which the returned signature has always said, sees nothing move.
- **Two lists in the demo instead of one**, both over `?sort=`, since one control could never show the defect : choosing in either moves the other, with no reload.

## [0.29.0] — 2026-10-06

**🔁 The dialog that says a newer build is waiting**

- **New `components/pwa/UpdateModal`** — registers the Service Worker through `useServiceWorkerUpdate`, and once an update is announced opens a dialog showing the version running and the version waiting. 🔑 **The hook was already here and the dialog that goes with it was not**, which is the wrong way round : gathered from an application where it was written entirely out of this library's own parts — `Modal`, `ModalFooter`, `useModal`, `useI18n` and that very hook — and where nothing remained of its own but one import and one i18n path.
- 🔑 **The running version is a PROP.** A worker knows which build is WAITING ; only the application knows which one it is RUNNING, because that string is written into its own bundle at build time. A library cannot read it, and guessing would be worse than leaving it out.
- `serviceWorker` forwards the hook's own options, so an application whose worker is not at `/sw.js` can say so.
- **New accessible name on the version row.** Two version strings with an arrow between them were announced as two numbers and nothing else : the row now carries « From version X to version Y », read aloud, with the arrow hidden. 🔑 **Found by moving it** : the gathered bundle declared a `current` and a `next` label that the component had never read, which is what a row with no name looks like from the outside.
- **Not demonstrated in the lab, on purpose** : the component mounts a watcher and shows nothing until a worker finds a newer build, which the lab cannot stage without a second build of itself.

**🧹 Two browser helpers an application should not have to write**

- **New `helpers/pwa/clearServiceWorkerCaches()`** — empties every Cache Storage entry a Service Worker holds. 🔑 **Why a page needs it** : a worker caching navigate-mode responses serves them back from disk while the network round trip is in flight, so the cached HTML of pages that have stopped being the reader's to see can flash for a frame on the way out. It is the companion of `useServiceWorkerUpdate`, which this library already shipped. ⚠️ **It is not `clearCache`** — that one is a server action asking Next to revalidate a path ; these two have nothing in common but a word.
- **New `components/modals/helpers/closeAllOpenDialogs()`** — closes every open `<dialog>` at once, which is the frame between a decision and a navigation : the browser spends a few milliseconds starting it, and a modal sits over the page through all of them. Every modal here renders a native `<dialog>`, so one call covers them all. ⚠️ **It closes them without asking**, which is right before a forced departure and wrong anywhere else.
- Both were gathered from one application, where they lived under its authentication folder and explained themselves in terms of sessions and sign-outs. Neither has anything to do with either : what they describe now is the browser.
- Shown in the base modal demo : two stacked dialogs, one call from inside the deeper one, both gone. **The cache helper is NOT demonstrated** — a button emptying Cache Storage on the lab's own page would wipe the lab.
- 🚨 **The key cross-check called 43 live keys dead**, across three files of the modals family, because a bundle also travels as a PROP into a sub-component of the same file. Verified by hand, repaired, and the nine bundles of that family then came back clean. **Fifth reading idiom that check had to be taught.**

**📈 A tooltip's format is not a chart's format**

- **New `tooltipFormat` on the twelve charts** — `( value , datum ) => ReactNode`. 🔑 **A FUNCTION, not a d3 format string** : `valueFormat` is for what a chart draws inside itself, where a figure has to fit in a cell or beside a slice, and a d3 string cannot say a currency in a reader's locale. Gathered from an application that rebuilt a whole `ChartTooltip` for the one reason that its cells read a compact price where its tooltip wanted a complete one.
- 🚨 **And ten of the twelve showed a RAW number.** The library already carried `formatTooltipValue`, whose own doc says why — nivo's formatter is `v => '' + v` without a format, so a tooltip fed that shows `1234567.89` where a reader expects `1 234 567,89` — and it had only ever been wired into `BarChart` and `LineChart`. The calendar and the time range were worse off still : they handed their tooltip the value untouched, so even a caller's `valueFormat` never reached it.
- One helper now answers for all twelve, so the next chart cannot be written wrong : the caller's own formatter, else what nivo made of the value when it was given a format, else the value in the active locale.
- ⚠️ **A tooltip changes on ten charts** for a caller who gave no format : a raw number becomes a number of the reader's locale. A caller who gave one sees nothing move, which was replayed string for string.
- **Replayed before being kept** : the old reading of all twelve against the new, with and without a format, `tooltipFormat` winning over both and receiving the hovered datum, a non-number left alone, a zero not mistaken for nothing, an empty formatted string kept, and a `tooltipFormat` that is not a function ignored.

**📊 A loading list says how many rows it will hold**

- **New `skeletonRows` on `BarList`.** `loading` drew as many placeholders as the `data` already had rows, and five when there was none — so a list waiting for its FIRST answer could only be sized by handing it as many empty entries as it wanted placeholders. 🔑 **Fake data, built to be counted and nothing else, is a missing prop.** Gathered from an application whose ranking fabricated ten of them to keep a card from jumping between two years.
- An outright count wins over the data, the data over the default, and **zero is honoured** — for a caller that already knows the answer will be empty. `DEFAULT_SKELETON_ROWS` is exported and says what five is for : a panel's worth, not a ranking's.
- **Found by the key cross-check** : two labels of the bar-list demo were declared and rendered nowhere — the section comparing two series side by side never said which was which. Both read now, in each of its two blocks. The same check found nothing in the six other bundles of the family.
- 🚨 **And the check itself was wrong three times before the code was.** It followed `t.a?.b` and an alias, but not a destructuring (`const { states } = useI18n( path )`), not `useI18n( path ) ?? {}`, and not the second step of one (`const locale = useI18n( path )` then `const { bullet } = locale`). It reported **zero reads** on two demos that were perfectly correct. A check that punishes the better spelling is a check to repair.

**👤 The round avatar of a named thing**

- **Gathered from a 155-line component** in one application, which held three things at once : an avatar, and **a third copy of two helpers the library already ships** — its `getInitials`, and a `getPaletteIndex` that is `hashIndex` to the character.
- **New `components/avatars/InitialsAvatar`**, built on the daisyUI `Avatar` : a name gives the initials and, through `hashIndex`, the fill they sit on. 🔑 **The colour is derived, never stored** — the same entity lands on the same colour in a list, on its own page and after a reload, where an array position would move with the sort order.
- 🔑 **One code path, not two.** `Picture` already answers « a source, or something in its place », so it is handed the initials as its `fallback` and a missing picture is not a branch. The gathered component switched on the picture BEFORE rendering, because `next/image` cannot render without a `src` — and **its image branch went unused by all seven of its call sites**, as did four of its five sizes and three of its five props.
- **The palette is the seven pairs daisyUI guarantees**, each a background and the ink daisyUI defines for it, so a theme decides what they look like and the contrast is never computed here. A `palette` of one's own replaces it — what a caller with tints rather than fills passes.
- 🚨 **`Avatar` was swallowing every prop it did not know**, exactly as `Badge` was : no `onClick`, no `aria-*`, no `id`. It spreads the rest now, and `InitialsAvatar` needs that to carry a handler.
- ⚠️ **The box is set by `size`, not by a class.** A picture is handed the pixel size of its box, since `Picture` sets no `sizes` attribute and `fill` would warn without one ; a class that changed the box would leave the picture at its old size, centred. The initials fill their box and follow a class either way.
- ⚠️ **One behaviour differs from the gathered component, deliberately** : a name of nothing but spaces drew an EMPTY disc there, and reads `?` here. An avatar with nothing in it looks broken rather than anonymous, which is what this library's `getInitials` already said in its own doc.
- **Replayed before being kept** : 212 names through both helpers (accents, a typographic apostrophe, ideographs, repeated spaces, `undefined`, `null`) — **one difference, the empty one above** ; then 105 names picking **the same fill out of the same seven**, the five boxes matching class for class, and every pixel size agreeing with its `size-*`.

**🏷️ A mark and a badge take a colour of their own**

- **Gathered from three hand-written components** in one application : two of them a coloured mark beside a label (a role, a lifecycle state), one a pill washed with a colour out of a record. 🔑 **Both said in their own doc comment that they existed only because the library would not take their colour** — one of them names `Status` and the sentence « whereas `Status` only accepts DaisyUI palette names ».
- **`Status` takes any CSS colour.** One of the eight daisyUI names still goes through daisyUI ; anything else is painted inline and no `status-*` colour class is emitted. ⚠️ **A free colour is not an accessible name** : a palette name still stands in for a missing `ariaLabel`, as it always has, but a hex string never does and the mark falls back to `'status'`.
- **New `labelSize` on `Status`** — the label follows a size instead of reading at `text-sm` whatever the mark does. 🔑 **The two scales are not the same scale** : a mark runs from two to sixteen pixels where readable text runs from eleven to sixteen, so `xs` and `sm` share one text size. The map is the one the two gathered components had each written out, and they agreed on every row. Left out, `labelSize` changes nothing.
- **`Badge` takes any CSS colour, as a TINT.** 🔑 **A free colour washes the pill, it does not fill it** : a filled pill needs its ink recomputed for contrast, twice over, once per theme, for a colour nobody vouches for. The wash and the stronger line around it both come from `withAlpha`, so `rgb(…)` and named colours work where appending two hex digits never did. `tint` takes `false` for an ordinary plate — the form a dense list wants, where a mark beside the label already carries the colour — or a number for how much.
- 🚨 **`Badge` was swallowing every prop it did not know.** Its last line handed the element a `className` and its children and nothing else : no `onClick`, no `aria-*`, no `id` — and **its own `@example` was broken**, since `<Badge as="a" href="/new">` never gave the anchor its `href`. It spreads the rest now.
- ⚠️ **`style` on a `Badge` is the daisyUI VARIANT**, not an inline style — the name was taken long before this, and it is now said so in the component's own doc. Five call sites in the lab and in two demos passed `color="ghost"`, which is a variant and never was a colour : they emitted no colour class at all and now read `style="ghost"`, which is what they meant.
- **`style` on a `Status` reaches the mark**, merged under a free colour rather than landing on the wrapper. Nothing passed one, in the library or in the application that drove this.
- **Replayed before being kept** : the eight palette colours of each component produce the same classes as before, down to the string ; a free colour emits no colour class and the expected `color-mix` ; `tint={ false }` leaves a plain plate ; and the label scale matches the two hand-written copies on all five rows.

**🧹 The last leak, and a word of my own**

- **The lists demo was selling a handcrafted oak table.** It offers an adjustable standing desk now, as neutral as the ergonomic chair beside it. It had survived two sweeps : the first ran in French only, and the second matched whole words, so `wood` never saw `Wooden`. 🔑 **A trade is swept by stems, not by words.**
- **A key written the day before reached for a word that means both a sheet of photographs and a plank.** The photographic sense was the one meant, but a sweep cannot tell the two apart, and a check that cries wolf is a check nobody reads. Both languages say « a series of photographs » now.
- Two matches stay, and should : one scheduler sentence uses the French for « a floor width », which shares its root with « plank », and the repository's own GitHub URL carries the organisation's name.

**🌍 The lab's Images page follows the language switch (two of two), and the page is done**

- **90 more keys per language** — content at the centre, one image per theme, the animations of the wait and its sizes and colours, round pictures, priority loading and the fallback. The demo reads **180 keys** and holds **94 literals** where it held 329 : what is left is API names, `mockup-code` samples, and sample figures like a price or a duration.
- 🚨 **Two leaks named a consuming application's trade**, in English, in the overlay copy of this very page — the sweep that took out the French ones had been run in French only. They are gone, and what the overlays now sell is photographs : a subject an image demo can claim as its own. **One more is left**, in the lists demo, and it goes in its own commit.
- **A third `Reload all` label was written out a third time.** One key at the top of the bundle serves the three sections that reload.
- **The round pictures were three copies of one block.** They loop over a table, like the masonry gallery and the six other blocks that differ only by a value — eight in all on this page now.
- **`ucFirst` is gone from the demo.** The alternative texts of the three wait sections were built by capitalising an API value in code ; they read a key taking `{0}`, and a capital letter belongs to a sentence, not to a value.
- **The eighteen remaining section comments are out of the markup.** Each repeated the heading two lines below it, and the file now carries none at all — what a section is for belongs to the module's doc comment.
- ⚠️ **Twenty lab pages still carry a dead `path = 'app.test'` prop**, read by nothing. Three are now gone, with the three pages that were translated ; the rest is a job of its own.

**🌍 The lab's Images page follows the language switch (one of two)**

- **The page had no bundle at all** — one hard-coded English title, and a third dead `path = 'app.test'` prop like the two already taken out. It reads `app.lab.images` now, and `I18nMetas` puts its title and its sentence in the document.
- **90 keys per language for the first half of the Picture demo** : the plain picture and its wait, the masonry gallery, lazy mounting, automatic dimensions and fill mode, the three use cases, and content in the corners. **103 literals left the markup.**
- 🔑 **What a reader reads is copy ; what the component takes is not.** A badge naming a prop or one of its values (`objectFit="cover"`, `fill + aspect-square`) stays as it is, and so do the `mockup-code` samples and the `//` comments inside them : a sample someone copies has to read in the language the code is written in. The same goes for the `console.log` calls and the mock console mirroring them — a console is not a screen.
- **Three badges said a value and a sentence in one breath** (`lazyRootMargin="200px" (default)`). The value stays in the badge and the sentence moved beside it, rather than shutting an API value inside a translatable string.
- **Three more blocks were copies over an API value** — four aspect ratios, four object fits, three lazy margins. They loop over their values as well, which is why the file still shrinks (1586 → 1520 lines) while taking on everything a translated demo carries.
- Two things the rewrite could not keep quiet about : a fill-mode badge said `aspect-[21/9]` where the markup sets `aspect-21/9`, and three of the four named no ratio at all — the four of them now name the class they apply and the ratio it gives. And one tile carried a `console.log` of its own which printed the natural width twice instead of the height ; the section on reading dimensions does that properly, three sections below, so it is gone.

**🧹 The Images demo stops writing the same tile twenty-seven times**

- **Four blocks of the lab's Picture page were copies over an API value** — six loader animations, five sizes, four colours, and a twelve-frame masonry gallery : **27 tiles** of twelve to twenty-five lines each, differing by one word. They loop over their values now, labelled BY the value, and the file drops from **1864 to 1585 lines** with nothing changed on screen.
- **Each « Reload all » button listed its own ids** to forget, one `delete` per tile. The four of them read the same tables as the tiles do, so a value added to a table is reloaded with the rest instead of being quietly left out.
- Replayed tile by tile before the rewrite was kept : the 27 of them produce the same source, the same alternative text, the same dimensions, the same loader and the same remount key as the hand-written ones.

**🖼️ A Picture with no source, and the two helpers an avatar needs**

- **Gathered from three hand-written covers** in one application — a thing's cover, a user's picture, an entity's cover — which are one component with three fallbacks : initials on a tint, initials on a colour the entity carries, an icon on that colour. All three copied the same table of corner positions, and all three switched on whether a picture existed **before** calling `Picture`, because it could not render without one.
- 🚨 **`next/image` needs a `src`**, so a source-less `Picture` was a broken call rather than an empty frame. It now shows **`fallback`** instead of the image — initials, an icon, a word — while the four corners and the centre keep working, which is what let the three copies exist in the first place.
  - **`fallbackColor`** takes any CSS colour and paints a wash of it behind (through `withAlpha`) with the colour itself on the content : the three-line pattern those covers each wrote by hand. **`fallbackClassName`** is for a tint from the theme's own tokens, which a CSS colour cannot express.
- **New `helpers/strings/getInitials( value , { fallback = '?' , max = 2 } )`** — one word gives one letter, several give one each. ⚠️ It reads a NAME, not a record : which fields make up that name is the caller's business and changes with every payload.
- **New `helpers/strings/hashIndex( value , length )`** — a stable index from a string, for « always the same colour for the same name » without storing anything. 🔑 **Stable is the whole point** : a reader recognises an entity before reading it, and an array position would change with the sort order. ⚠️ Not a security hash, and documented as such — a 32-bit polynomial over a short name collides readily, which costs nothing when the answer is a colour.
- ⚠️ **Replayed against the application's own two functions** before being written down : the same initials and the same palette index on fifteen hand-picked names — hyphenated, accented, apostrophed, non-Latin, over-spaced — and on two thousand generated ones. **Zero divergence**, so the colours do not move when those copies go.
- They are in oihana rather than in vegas-js-core, which has neither : the component that uses them is born here, and a second library publication for thirty lines of pure string work would double the round-trip. A later move is a re-export.
- Lab, images page : the fallback in four frames — a tint picked from the name, another name picking another tint, a colour an entity carries, and an icon with a corner badge over it.


**🔵 The round colour mark, and a colour made translucent**

- **Gathered from five hand-written copies of the same mark** in one application — a coloured disc beside a name, in a row — which spelled « no colour » **four different ways**. The difference is not cosmetic : the same entity is served with its colour in one place and without it in another, and a grey disc would read as « its colour is grey » rather than « nobody gave it one ». One of the five carried that argument in its own doc comment.
- **`ColorIndicator` answers two questions apart.** 🔑 **`bordered` governs the swatch that HAS a colour** — a mark beside a name usually wants no border, a swatch one points at wants one or a white colour vanishes into a white card. 🔑 **`empty` governs the one that has none** : `transparent` keeps the ordinary border and shows no fill, which is what the picker has always shown ; `ring` draws a mark carrying no border when filled ; `dashed` says nobody ever gave this one a colour. Two props, four renderings, and every one of the five copies lands on them.
- `shape="circle"` beside the square the picker shows, and a **`2xs`** size (eight pixels) under the existing `xs` : the mark in a dense row is half the size of the smallest swatch. The inner shadow now belongs to the **square** only — on an eight-pixel disc it was noise, and its job is to make a white swatch visible on a white card.
- ⚠️ **No change for `ColorPicker`** : replayed on the class generator, a square swatch with a colour comes out with exactly the classes it had. The swatch also carries `aria-hidden` now — it never had an accessible name, being a `span` with a background, and the preset buttons around it keep theirs.
- **New `helpers/colors/withAlpha( color , alpha = 0.15 )`** — the same colour as a wash, behind initials or an icon. 🚨 **Gathered from six places appending two hex digits** to a colour to mean « about 15 % ». That works for a six-digit hex and for nothing else : a colour served as `rgb(…)`, named, or already carrying an alpha produces an invalid string and a background that disappears **with no error at all**. `color-mix` takes any CSS colour, and is no new requirement — Tailwind 4 and daisyUI already use it in their own stylesheets.
  - It returns `undefined` when handed no colour, so a caller can pass the result straight to `style` and get no background rather than a broken one. `null` as the alpha takes the default — a caller passing a value it does not have should get the wash, not an invisible background — while `0` is honoured.
- Lab, colours page : the round mark in its four settings, each shown with a colour and without one side by side, and four washes through `withAlpha` including a named colour and an `rgb(…)` one.


**🌍 The lab's TextAreas page follows the language switch**

- The twin of the Inputs page, in the same state : a `path = 'app.test'` prop it never read, seven filter rows of hardcoded English, and six demos that had never seen a bundle. Now **190 keys per language** — 18 for the page, 172 for its demos — and `I18nMetas` gives the document its title.
- 🔑 **Eleven near-identical blocks became two loops.** The sizes and the colours sections of the text area demo wrote the same field out eleven times, each labelled with the value it was passing. They loop over `SIZES` and `COLORS` now, labelled with the value itself — a `size` is not copy, and a demo that repeats itself eleven times teaches nothing the twelfth would not. Same for the four resize modes and the three row counts.
- **Three demos were already part French**, frozen where no switch reaches : two placeholders and, in the code demo, a whole `CodeBlock` whose copy labels and toast messages were spelled in French to show they could be overridden. That block now takes them from the bundle, under a line saying they come from the HOST — the example keeps its point in both languages.
- Still hardcoded, deliberately : every `CONTENT_*` and code sample, because they are the DOCUMENT being edited and what the preview or the highlighter has to render ; the `{ fr , en }` maps of the two multilingual demos, which are the value those components exist to hold ; and `tabSize = { 2 }` shown as code.
- **Found by the key cross-check** : a section title declared and rendered nowhere — the indentation pair of the code demo had two sub-headings and no heading of its own. It has one now, like every other block on that page.
- 🔑 **And the checker learned to read a loop.** `t.resize?.[ mode ]?.label` is a key it cannot know, so it counted fourteen declared keys as dead ; a computed access now stars its branch and everything under it counts as read. Second time this week the tool was wrong before the code was.


**🌍 The Security and Specialized demos follow the language switch, and the Inputs page is done**

- The last seven — password, strength, PIN, validator, card, colour, address and link — bring **160 keys per language**. The page now reads **500 keys** where it had none this morning : 435 under `demo.inputs.*`, 14 under a new `demo.passwords.strength`, and 51 for its own chrome.
- A new `demo.passwords` family rather than a fourteenth `demo.inputs.*` entry : the demo it serves lives in `demo/passwords/`, beside the components it shows, and a bundle that does not follow its demo is a bundle nobody finds.
- 🔑 **The password demo's French example was the point, not an accident.** Its last field showed `showPasswordLabel` and `hidePasswordLabel` being overridden — in French, hardcoded, on an otherwise English page. The two labels now come from the bundle and the helper says they were passed by the HOST, so the example keeps what it demonstrates and loses what it froze.
- **An `alert()` is copy too.** The PIN demo announced a typed code and a wrong one, the card demo its submitted number, all three in English literals inside the handlers — they go through keys with `{0}` like any other sentence.
- Still hardcoded, deliberately : the values typed INTO the fields — `mail@site.com`, `0123456789`, `FFFFFF`, a card number, an expiry — and the `ValueProbe` labels, which name the variables being watched. A sample value is data ; the sentence around it is copy.
- 🔑 **The checker was wrong before the code was.** The address demo aliases `t.email` and `t.url` once rather than repeating two levels over thirty-four reads, and the key cross-check counted that as two keys read and thirty-four unused. The tool now follows such an alias : a verification that punishes the better spelling is a verification to fix.


**🌍 The Numbers and Date & Time demos of the Inputs page follow the language switch (two of four)**

- Six more demos — counter, currency, percentage, date, date range, time — read `demo.inputs.*` : **177 keys per language**, which brings the page's first thirteen demos to 289.
- 🔑 **A format pattern shown to a reader is copy ; the `mode` that produces it is not.** `mode="dd/mm/yyyy"` and `separator="."` are the component's API and stay as they are, while the helper spelling that same format out is written with the letters of the reader's own language — the date demo's eleven format lines were the clearest case of a string that looks technical and is not.
- 🚨 **The date and range demos were the most French of the twenty** : a birth-date label, two separator labels, an appointment legend and its helper, a booking period, a rental period and its « from … to … » line, all frozen in the code under section titles written in English.
- The `{ start , end }` and time objects handed back are reported through keys with `{0}` placeholders rather than template literals, so the sentence around the value is translatable and the value stays a value.
- Dropped on the way through : an icon imported and never used by the currency demo, and a duration computed inside the JSX of the range demo rather than above it.
- The debug probes keep their hardcoded labels — `probeControlled`, `price`, `percentage` are the names of the variables they watch, not copy, the same way `size="xs"` is shown as code in the sizes demo.
- ⚠️ **Seven demos still to go** on this page : the Security and Specialized categories, 149 strings.


**🌍 The Text demos of the Inputs page follow the language switch (one of four)**

- The seven demos of the page's first category — transform, clear, search, sizes, action, tags, multilingual — read `demo.inputs.*` now : **112 keys per language**, each in a bundle of its own, the way the Modals page's nine demos already did.
- 🚨 **Four of the seven were already part French**, frozen in the code where no language switch can reach it : the whole explanatory paragraph of the deferred-search bench, its placeholder and its empty line, two field labels, one helper, and a search field pre-filled with a French word. They sat next to section titles in English, which is what a page translated by nobody looks like.
- 🔑 **What is data stays data.** The `{ fr , en }` maps of the multilingual demo are the VALUE that component exists to show — one language filled and the other empty is what makes its dot indicator visible — so they are literals with a comment saying why, not keys. Same for `size="xs"` shown as code, and for a coupon code nobody reads as a sentence. Two keys written for those maps were dropped rather than left unread.
- Each declared key is read and each key read is declared, checked on the parsed sources rather than by eye : seven bundles, 112 keys, no dead one and none missing.
- The demos lose their JSX comments on the way through — a comment inside a ternary is a build error waiting for the next edit, and the module doc says what the file shows.


**🌍 The lab's Inputs page follows the language switch**

- The page declared `path = 'app.test'` and **never read it** : a dead prop pointing at a bundle that does not exist, on the page carrying twenty-one filter rows of hardcoded English. New `app.lab.inputs` : 51 keys per language — the title, the intro, the footer tip, the count, the five categories, and a `label` + a `description` per row, each read under the row's own key so a row and its sentence cannot drift apart.
- 🔑 **A category is an identifier, not a label.** The five categories were strings used BOTH as headings and as the grouping key (`category === 'Text'`), which breaks the grouping the moment the heading is translated. The rows now carry `text`, `numbers`, `dates`, `security`, `specialized`, and the heading is read from the bundle.
- The twenty-one rows become a table at module level — they never depended on state — and the component maps the copy onto them in one place rather than repeating a lookup twenty-one times. The page loses 124 lines (395 → 271) and `I18nMetas` now gives the document its title.
- `'1 component'` was a hardcoded branch beside `{0} components` : one key with a `(s)` carries both, the way the rest of the library counts.
- ⚠️ **The twenty demos ON that page are still hardcoded** — 422 strings, which is the lot after this one. The page's own chrome is what this entry covers.

**🧹 The demos stop naming a consuming application's trade**

- A library's demo may not advertise the business that paid for it, and nine spots did. `InputSizesDemo` typed an oak species into a search field ; `PageHeaderDemo` showed a real company name as its example title, in the rendered card AND in the code sample beside it ; `AnimationDemo` announced a component library « for the timber trade » ; `MarkDownDemo` and the two Markdown example files priced wood by the cubic metre ; `CardDemo` named a warehouse concept of that application ; `CookieDemo` escaped an oak species to prove a cookie write was safe ; the typography page sold timber across four heading levels.
- Replaced with neutral copy of the same shape — same lengths, same column counts, same accented characters where the point was the escaping — so each demo still shows exactly what it showed.
- ⚠️ **What is left**, and why it is not here : `TypographyDemo` is sixty lines of prose about woodworking, which a typography demo genuinely needs — real text, with headings, a quotation and lists. Swapping words would leave it incoherent ; it wants a subject of its own, and that is a rewrite rather than a cleanup.

**🏷️ `InputTags` : a list of entries built one at a time**

- **Gathered from a consuming application**, where a 150-line field managed an array of patterns : one regular expression of its own, and 149 lines of draft, chips, duplicate check and refusal that any tag field writes the same way. The library had none — twenty-seven `Input*` components and no way to collect several values in one field.
- **New `components/inputs/InputTags`** — built on `InputAction`, so Enter and the « + » commit, and everything else (`label`, `helper`, `placeholder`, `size`, the masks) still reaches `Input`. The value is the ARRAY, controlled : `value` in, `onChange( next )` out, and the draft never leaves the field.
- 🔑 **`validateTag`, not `validate`.** `Input` already has a `validate` and it means something else : it gates the draft character by character, beside `revertOnBlurIfInvalid`. A tag list asks « may THIS become an entry ? », once, on the commit. Two questions, two names — and a host can ask both. It answers `true` to accept, a **string** to refuse with that sentence, or `false` to refuse with the bundle's generic one : the application this came from had a regular expression and no sentence to add, while a field refusing a malformed address wants to explain.
- 🔑 **A refused entry stays in the field.** The draft is kept and nothing is added, so the reader corrects what they typed rather than typing it again. The refusal shows where an error shows — and `Input` draws an error INSTEAD of its helper, so the two never crowd each other. Typing again clears it.
- `unique` (on by default) compares **exactly** : a pattern, a code or an identifier is not the same thing spelled in another case. `chipClassName` carries a `font-mono` or a size ; `renderChip` draws the chip whole and is **keyed for the caller**, which is one « unique key » warning nobody has to meet.
- ⚠️ **A chip's « × » is named, not tooltipped.** Twelve pixels inside a badge have no room for a tooltip, and a thumb would open one instead of removing the entry : it carries an `aria-label` and nothing else.
- `components.input.tags` : `add` and `remove` name the two controls, `duplicate` and `invalid` are what a refused entry says — a field that silently drops what was typed tells nobody why. They sit in the `input` bundle rather than one of their own, beside the stepper buttons of `InputCounter` and the visibility toggle of `InputPassword`.
- Lab : a « Tags » demo on the Inputs page — free keywords, an address list refused with the host's own sentence, three capital letters refused with the bundle's, a chip drawn by the host, and a disabled field whose entries keep their text and lose their way out. **`InputActionDemo` stops assembling a tag list by hand** : those forty lines were what this component replaces, and the lab would have taught both.

## [0.28.0] — 2026-10-05

**🔗 Attaching and detaching : `useSelectionDiff`, `AssignmentList`, `AssignmentEditorModal`**

- **Gathered from a consuming application**, where two « lists » and three editors carried the same shape five times over. Measured rather than guessed : the two lists are **80 % identical** once the entity names are neutralized, and the three editors share 88, 77 and 74 % of their smaller half.
- 🚨 **New `hooks/useSelectionDiff`, and the guard it exists for.** An attachment screen never saves a selection, it saves a DIFFERENCE : the server is told « attach these two, detach that one », never « here are the fourteen that should end up attached » — or two readers editing the same entity overwrite each other wholesale. **And a locked key never reaches that difference.** `locked` marks the rows a reader may see and not touch ; filtering them out of the RENDERING is not enough, because a locked key that finds its way into the selection — through a state inherited from a previous entity, a group tick, a reload — would travel to the server as an ordinary change. The guard lives in the hook rather than at the call site precisely because it is the line nobody writes again in the fourth copy. One of the three editors had it ; another did not.
- **New `components/assignments/AssignmentList`** — what is attached, searchable, with one button that opens the editor. It knows nothing about what it lists : `renderRow` draws the row and `match` decides what a search reads. ⚠️ **Three empty states, not one** : nothing attached is not nothing matching, and the second has to say what was searched or the reader clears a filter they cannot see. It owns whether the editor is open, and `renderEditor` is called only while it is — a catalogue of hundreds is not built behind a dialog nobody opened. `getKey` defaults to `_key`, then `id`, then `key`, as a convenience and not a contract : React's « unique key » warning is what says a payload names its identity otherwise, and it is how this list's own demo was caught.
- **New `components/assignments/AssignmentEditorModal`** — a preset of `FormModal` carrying the shell, the selection, the count of pending changes beside the title and in the footer, the question before losing them, and a save that closes only when it worked. 🔑 **It does not own HOW one chooses** : `children` is a function handed the selection and the two ways of changing it, so a host writes rows, a tree, or a two-column picker without the component growing a flag for each. 🔑 **`onSave` receives `( toAdd , toRemove )` and says whether to close**, by returning — a falsy answer keeps the dialog open with its changes, which is what a partial failure needs. What happened is announced by the HOST : the shape of an attachment response belongs to an API, and a library announcing it would be guessing.
- `components.assignment` : the vocabulary of the gesture — how many, how to filter, what a pending change reads like, and the question asked before changes are lost. Nothing in it names what is attached.
- Lab : a new « Assignments » page. Its catalogue is a list of modules a workspace switches on, one of them locked, and its fake server can be told to refuse — because a save that fails has to keep the dialog open with its changes, and that is only visible by trying.

**🌳 A tree out of dotted paths : `groupByPath`, `PathTree`, `usePathTreeOpenState`**

- **Gathered from a consuming application**, where three screens each carried their own recursive `TreeNode`, their own « expand all » and their own « a search opens the branches » — and where the prop list of those three copies grew by two at each rewriting, which is the order they were written in.
- **New `helpers/trees/groupByPath`** — builds a tree out of a flat list by reading a dotted path on each item. The hierarchy is in the strings and nothing records it, which is what this reads out : each segment becomes a folder, and an item lands in the folder its prefix names. It does not read the path itself : `getPath` does, because only a caller knows whether the hierarchy lives in a key, a code or a slug.
  - 🔑 **Beyond `maxDepth`, the tail is REJOINED rather than cut.** `a.b.c.d.e` capped at four gives `a`, `b`, `c`, `d.e`. Cutting it would leave two different items in a folder that names neither ; dropping it would lose them. **Every item must find a home**, or a list that claims to show everything quietly stops doing so. An item with no readable path lands in an orphan folder for the same reason.
  - Each node carries `allItems` — its own leaves plus every descendant's — which is what a tri-state checkbox needs, and `path`, which is what everything keys on : a path survives a re-group, and a tree is re-grouped on every keystroke of a search.
- **New `components/trees/PathTree`** — the folders, their leaves drawn by the caller's `renderItem`, a count, and optionally a tri-state checkbox per folder. It is not `SortableTree` : that one REORDERS a hierarchy by drag and drop, keyed on `parentId` ; this one reads one that exists only in the strings, and nothing here moves.
  - 🚨 **The disclosure is a button and the checkbox is its SIBLING.** One of the three copies spelled it `<details>` / `<summary>` with the checkbox inside the summary — and a `<summary>` IS a button, so that is interactive content nested in interactive content : invalid, and it forced a `stopPropagation` on the checkbox to stop a tick from toggling the folder. Beside it, no guard is needed and each control keeps its own name.
  - 🔑 **A locked leaf is out of the count entirely.** A folder of ten leaves where nine are locked and the tenth is ticked reads FULL, not « one of ten » : ticking the box can only ever reach that one. Counting the locked ones would leave the box forever indeterminate and the reader forever wondering what is left to tick.
- **New `hooks/usePathTreeOpenState`** — which folders are open, and the three gestures that change it. ⚠️ **A search opens the branches and never closes them** : the effect runs on the QUERY, not on the tree, so a folder the reader closes by hand while searching stays closed, and clearing the search leaves the tree as they left it rather than snapping it shut.
- `components.tree` : the count pattern the component reads, and the two toolbar labels a HOST reads — three screens of a consuming application were each spelling the « Collapse all » label inline, in that application's own language, as the fallback of a key they had declared separately.
- Lab : the « Tree » page becomes « Trees », localized, and opens on a `PathTree` demo — twenty-one settings keys, folders that hold both their own leaves and sub-folders, a checkbox on every leaf, and the two decisions worth SEEING rather than reading : a path past the cap whose tail is rejoined, and a key with no dot at all sitting in the orphan folder. Unticking one leaf turns three levels of folders indeterminate above it while their siblings stay full, which is the whole behaviour in one gesture. **`SortableTreeDemo` follows too**, so the page is localized whole : its nine sections, its buttons, the two prose comments of its code samples, and its props reference — whose fourteen rows became a loop over a table of names and types, each description read from the bundle under its own name, so a row and its sentence cannot drift apart. It loses 79 lines on the way in, most of them that table and ten section markers.

## [0.27.0] — 2026-10-05

**🔧 The gaps 0.26.0 left in the four modals, and a cap that hid what was typed**

- **Reported from the consuming application that migrated onto them**, which is where every one of them showed : a dialog it could not migrate, three acknowledgements it lost, and a helper it had to import from a JSON viewer. All five were answerable by sweeping that application's call sites BEFORE the components were written rather than after.
- 🚨 **`ConfirmTypedModal` cleared the typed value on a change of `expected` ONLY.** `Modal` calls `onCancel` from the disagree and close BUTTONS ; the backdrop and `Escape` go through the dialog's own closing. Dismissed by either of those and reopened on the SAME row, the field still held its value and the agree button was already unlocked — the exact hazard the reset exists to prevent, through the two doors it did not cover. It now hangs off `onClose`, which every door passes through ; a caller's own `onClose` is chained after it.
- 🚨 **`SecretRevealModal` let the backdrop and `Escape` dismiss an unsaved secret**, which made its own promise false : the confirmation was gated and nothing else was. A stray click beside the dialog, or a reflex `Escape`, and a value shown once was gone for good. `disableBackdropClick` and `disableEscapeKeyDown` now hold until a download or a copy succeeds, and unlock with the button.
- **The two modals that copy now tell their host** — `onCopySuccess` / `onCopyError`, plus `onDownloadSuccess` / `onDownloadError` on the secret one. The library still never toasts, `useToast` throwing outside its provider, but an application that wants a toast now gets the event and says it in its own words. Three acknowledgements a consuming application had, and lost on the way in.
- **`PromptModal` takes `textAreaProps`**, spread last onto its field — the escape hatch the charts keep with `nivoProps`. Without it an autosizing prompt could not be expressed at all, and one such dialog had to stay hand-written where it was.
- **`toJsonText` moves to `helpers/strings/toJsonText`**, re-exported from `JsonViewerModal` so nothing breaks. A value is pretty-printed in plenty of places that open no dialog, and a host that needed it had to import a JSON viewer to get it.
- 🚨 **`TextArea` hid the text past its `autosize` cap instead of scrolling to it.** `overflow` was `hidden` for the whole of an autosizing box, which is right WHILE IT GROWS — a scrollbar would flicker in and out on every keystroke as the height is measured — and wrong the moment `maxRows` stops it growing : from there, what was typed could neither be seen nor reached. It was typed into nothing. The cap now decides, read from state so a re-render cannot put the hidden value back — and it is `overflowY`, never the `overflow` shorthand, which would also hand the box a horizontal scrollbar it never needs and overwrite an `overflow-x` set by a class. **Found through `PromptModal`'s new field, but it reaches every autosizing box with a `maxRows`** — nine of them in the application this came from, each one a description someone could not read back past five lines.
- 🚨 **And the measurement itself was short by the borders.** `scrollHeight` counts the content and the padding, never the border, while Tailwind puts every element in `border-box` — where the height assigned swallows the padding AND the borders. Setting it to a raw `scrollHeight` therefore left the CONTENT box two pixels short and clipped the last line, on every autosizing box, capped or not. The interline left enough slack for it to pass unnoticed, which is why it did. Reaching the cap is now detected correctly too, where it used to be read one border short — the two defects were hiding each other.
- Lab, « Modals » : each card now says what to try — dismissing the typed confirmation with `Escape` and reopening the SAME row, `Escape` on an unsaved secret, the callbacks reported as a badge, the prompt's field growing with what is typed and then scrolling, and — on the two that copy — a toast raised by the DEMO from the library's callbacks, which is the whole point of them.

**🌐 The « Modals » page of the lab now follows the language switch**

- **Asked for from the consuming application's side**, where the page was half translated and half not : nine demos, 3 079 lines, not one of them reading a bundle. Some strings were English, some French, and the language switch moved none of them.
- **All nine demos are done** : the primitive and its presets, the CRUD hooks, the asynchronous confirmation, the input-modal, the mounted-on-mount cases, the toast over a modal, the form, and the portal under fullscreen. **363 keys in each language**, one bundle per demo under `demo.modals.<name>`, plus `app.lab.modals` for the page's own title and description — which it did not have either, and which it was reading from a stray `app.test`. `ModalDemo` alone accounts for 171 of them.
- 🔑 **Code names are plain words in a translated sentence**, as in every demo already localized here (`delta`, `barList`). A `<code>` badge cannot survive a bundle string without markup parsing, and the sentence reads the same either way — so the four cards of the mounted-on-mount demo, and the notes of the toast one, lost their inline badges and kept their meaning.
- Seed data stays untranslated : the ids of the two records, the roles of the CRUD fixtures, the payload the JSON viewer shows. A payload is not interface copy, and translating it would be lying about what an API returned.
- Found and fixed on the way : **`FormModalDemo` named a timber species** — business vocabulary in a library demo, which nothing in this package may carry — and **61 JSX comments** across `CRUDModalDemo`, `InputModalDemo` and `ModalDemo`, section markers the structure already stated. `ModalDemo` loses 155 lines on the way in, most of them those markers and the prose paragraphs that collapsed into one bundle call each.
- **The page reads from the general to the particular now.** It opened on the fullscreen top-layer bench, which was put first in September because it was the fix of the day — recency, not relevance. The primitive comes first, then its presets, then the hooks and the lifecycle ; the two blocks that TEACH nothing and exist so a defect shows up — the toast over a modal, the panel under fullscreen — close the page under a divider that says what they are. `PortalFullscreenDemo` also moves into `demo/modals/`, where it was the only one of the nine not to live.
- 🔑 **Every key is checked both ways.** `fr` and `en` carry the same key tree in all nine bundles, and every key declared is read while every key read is declared — verified by importing each bundle and cross-referencing the demo that consumes it, including the ones that hand their whole bundle down to a sub-component.

## [0.26.0] — 2026-10-04

**🗂️ Four modals that ask for something : a typed confirmation, a revealed secret, a question, a payload**

- **Gathered from a consuming application**, where the four were not components : 768 lines of dialog written by hand, each one carrying a decision worth keeping and none of them saying so.
- **New `components/modals/ConfirmTypedModal`** — a confirmation whose agree button stays locked until the reader has typed the value the caller declared, compared trimmed and case-insensitively. For an action that is irreversible and where one misclick does real harm ; not for a soft delete, where an ordinary confirmation says enough.
  - 🚨 **The typed value is cleared whenever `expected` changes.** One instance commonly serves a whole list, re-aimed from row to row. Without this, a value typed for a row the reader then LEFT keeps the button unlocked for the next one — six lines that stop the wrong entity being deleted.
  - 🔑 **A preset, not a flag on `ConfirmModal`.** `ConfirmModal` is used everywhere ; giving it a field, a piece of state and a reset effect would make every one of its callers carry a variant none of them asked for.
  - `agreeDisabled` is applied AFTER the caller's own props, so a stray one cannot loosen the gate.
- **New `components/modals/SecretRevealModal`** — a value an API returns exactly once, with a download and a copy, either of which unlocks the confirmation.
  - 🚨 **`saved` is a LATCH, not the passing state of `useClipboard`.** The hook returns to `ready` a second and a half after a successful write — that is what makes an icon flip back. Gating the confirmation on it would RE-LOCK the dialog under a reader who had copied their secret and gone to paste it somewhere.
  - 🔑 **The secret itself is the trigger.** `null` renders nothing, a value opens the dialog with both gates reset. A host holds one piece of state rather than a secret AND an open flag that can disagree.
- **New `components/modals/PromptModal`** — the small dialog that asks WHY before an action is carried out, and hands the answer back trimmed.
  - 🔑 **Mounting it IS the request to open it.** It takes no ref : a host renders it when it wants to ask and unmounts it afterwards. A permanently mounted dialog held shut by a ref keeps the text of the last question alive between two unrelated gestures.
  - 🔑 **`onAgree` receives the TEXT, not the click event** — the one place this family departs from `Modal`'s vocabulary, because the text is the entire point. `onCancel` fires ONCE, from the dialog's own `close`, so the button, the backdrop and `Escape` all reach a host that unmounts from it.
  - ⚠️ **Optional by default.** `required` is there, but these are gestures made in a hurry : a mandatory field is answered with « . » or with the name of the action itself, which is worse than no answer at all.
- **New `components/modals/JsonViewerModal`** — a read-only look at a payload, with one click to copy it : what a screen was rendered from, when a field does not appear and the question is whether it ever arrived.
  - 🔑 **It takes the VALUE, not a string.** An object is pretty-printed by the exported `toJsonText`, degrading to `String()` on the cyclic case rather than throwing inside a dialog opened to investigate a defect. A string passes through untouched.
  - Drawn with `MockupCodeBlock` rather than `CodeBlock`, so no syntax highlighter is pulled into the page's bundle for the many readers who never open it ; that block's hover-only copy button is off in favour of an always-visible one in the header, a hover affordance being invisible on a touch screen.
- ⚠️ **`ConfirmTypedModal` and `PromptModal` portal by default**, unlike `Modal`. The trigger of either is almost always a row action, and a row is almost always a link : without the portal, a click on « Cancel » or on the backdrop bubbles up the DOM and navigates to the very row the reader was trying not to destroy.
- ⚠️ **None of the four reaches for a toast.** `useToast` throws outside its provider, and a primitive cannot require one to be mounted above it. A clipboard write or a download that fails is reported IN PLACE, where the reader is already looking.
- **New `helpers/net/forceDownload`** — hands a blob to the browser as a file to save. ⚠️ The anchor is attached to the document before the click and removed after : a detached link is not reliably clickable everywhere, and older Firefox builds ignored it and downloaded nothing, silently. Those two lines are the whole reason it is a helper rather than four lines written inline.
- ⚠️ **New `tooltipFloat` on `Button`**, which fills a hole the modals above surfaced : daisyUI draws its bubble in a pseudo-element of the trigger, which **cannot leave an ancestor that hides its overflow** — a modal header, a table cell, a scrolling list — whatever its `z-index`. `Tooltip` has carried `float` for that case all along, and `Button` did not forward it, so until now no button of this library could show a tooltip inside anything that clips. Portalling the surrounding dialog does not help : it moves the bubble along with it, into the same clipping box somewhere else.
- 🚨 **A floating tooltip no longer opens on a focus nobody asked for**, which the modal above surfaced : its copy button is the first focusable descendant of the dialog, and a native `<dialog>` opened with `showModal()` hands the focus to that element all by itself — so the bubble appeared the instant the dialog did, with no reader near it. `useHoverIntent` opened on ANY focus where its own documentation said « a reader who tabbed to a control », so every floating tooltip sitting on the first focusable element of a dialog had it. It now opens on a focus that FOLLOWS A KEY PRESS, read from what the reader last did rather than from `:focus-visible`, whose match on a programmatic focus is a browser heuristic and not a rule. Opening such a dialog from the keyboard still opens the bubble, which is the same contract seen from the other side.
- `components.modal` gains `json`, `secret` and `typed`, each carrying only the labels of its own making — `agree`, `disagree` and the close button stay defined once, at the root, which is what keeps a forgotten label from surfacing in the wrong language.
- Lab, « Modals » page : the four side by side, on two disposable records and a secret generated in the browser. The first card is one confirmation re-aimed at two rows, so the reset above is what the card is actually demonstrating ; the second says to wait for the copy icon to flip back, so the latch is too.

**🗺️ The map engine moves to 6, and the application serves its worker**

- **Reported by a dependency audit**, which flagged a critical advisory on `maplibre-gl` : a sanitizer bypass in `DOM.sanitize()` (GHSA-jrc7-96c5-q579 / CVE-2026-85061), covering every version up to and including 6.4.0.
- 🚨 **There is no fix on the 5 line.** The first patched version is 6.4.1, and 5.24.0 is the last 5.x ever published — staying there means staying vulnerable. The peer range becomes `^6.4.1`, the floor of the advisory rather than a pin, and it deliberately stops accepting 5 : a range keeping both would let a consumer resolve the vulnerable one. The lab runs `^6.12.0`.
- 🔑 **Not one component had to change.** `components/maps/engine` is the only module that names the engine, and it names the stylesheet and `@vis.gl/react-maplibre` — never `maplibre-gl` itself. So the headline break of 6, an ESM-only distribution that retires the default import, reaches nothing here. The one piece that talks to the engine directly, `MapDraw`, imports `terra-draw` and its adapter, which hold no import of it either.
- ⚠️ **A consuming application has one step to add : serve the worker.** From 6 the engine loads its worker from a real URL instead of building one from a Blob, and a bundler's module graph is not where that URL resolves. **Next is a documented exception on top of that**, in both of its bundler modes : it emits the worker as a hashed asset WITHOUT the `maplibre-gl-shared.mjs` sibling the worker imports on its first line.
  - 🚨 **The failure is silent, which is the whole reason this is written down.** A map whose worker never started still mounts, still draws its controls, and never requests a tile. Nothing on the page says why.
  - **New `oihana-copy-maplibre-worker`** copies both files into `public/maplibre/` on a `predev` and a `prebuild` hook. It reads them from `node_modules`, so a lockfile bump cannot leave a stale worker behind ; `postinstall` would not do, since package managers skip lifecycle scripts when an install has no work to do. It exits `0` when `maplibre-gl` is absent — an optional peer, and an application with no map must not fail its build over a worker it will never load — and `1`, naming the installed version, when that version is older than 6 and ships no worker at all.
  - **New `MAPLIBRE_WORKER_URL`** in `components/maps/engine`, and a `workerUrl` on `Map` defaulting to it. An application under a `basePath` prefixes it and hands the result over.
- ⚠️ **The peer floor of `@vis.gl/react-maplibre` moves to `^8.1.2`**, which `^8.0.0` was too loose to express : 6 removed the public `map.transform`, and 8.1.2 is the version whose shim reads the camera without it. A consumer pairing 8.0.x with 6 would have broken on the first pan.
- ⚠️ **WebGL2 is now required**, WebGL1 having been removed. Where it is unavailable the engine **throws** `GPUInitializationError` from the constructor instead of returning a map, so a fallback has to catch rather than test.
- ⚠️ `zoomLevelsToOverscale` now defaults to 4, which changes the placement of dense labels and the results of `queryRenderedFeatures` ; `undefined` restores the previous behaviour.

**⬆️ Dependency refresh**

- `@maskito/core`, `@maskito/kit` and `@maskito/react` 5.4 → 5.6, `motion` 13.4 → 13.5.1, `sanitize-html` 2.17.7 → 2.18.0.
- Lab and tooling : `next` 16.3.5 → 16.3.8, `daisyui` 5.7.42 → 5.7.47, `terra-draw` 1.35.0 → 1.36.0, `sharp` 0.35.4 → 0.35.5, `@types/node` and `@types/sanitize-html`.

## [0.25.1] — 2026-09-24

**🕛 A date served without a time zone no longer breaks hydration**

- **Reported from a consuming application**, where every record page lost its theme on reload once deployed : React threw a hydration mismatch (#418) on the creation date of `MetaDates`, `05/31/2017 2:00:00 AM` from the server against `05/31/2017 12:00:00 AM` in the browser. Invisible in development, where the server and the browser share one time zone.
- 🚨 **`helpers/date/formatDate` reads a string with neither `Z` nor an offset AS A TIME OF `timeZone`.** An API may serve a calendar day (`2017-05-31`) or a wall time (`2017-05-31T09:00:00`) with no zone at all. Parsed as usual, dayjs took it in the zone of the MACHINE — midnight UTC on a server running UTC, midnight in Paris in a Paris browser — and then converted it : two hours apart, one text each. With a `timeZone`, such a string is now parsed with `dayjs.tz( value , timeZone )` : the same text on every machine. A value carrying its zone, a timestamp or a `Date` is an instant and is converted as before ; without a `timeZone`, nothing changes.
  - It reaches every date written through `useDateFormat`, `DateLabel` and `MetaDates` — the pickers do not go through it.
  - ⚠️ **Why it surfaced now** : since `DateLabel` writes a relative date in full until the page is hydrated, a record page renders its creation date WITH ITS HOUR on the server. "9 years ago" was the same text on both sides ; `05/31/2017 2:00:00 AM` is not.
- **New `datePattern` on `DateLabel` and `MetaDates`** — the pattern of a date served ALONE (`YYYY-MM-DD`), a prop or a key of the bundle. Such a value names a day, not an instant : written with the hour of `pattern` it reads "12:00:00 AM", an hour nobody stated. **Off by default** : unset, the value is written with `pattern`, as before.
- **New `helpers/date/isDateOnly`** — whether a value is a `YYYY-MM-DD` string alone.
- Lab, "Dates" page : a day served alone, written with `pattern`, with `datePattern`, and through `MetaDates`.

## [0.25.0] — 2026-09-24

**🖥️ A floating panel no longer hides behind fullscreen**

- **Reported from a consuming application**, where the month popover of a card opened BEHIND that card as soon as the page was put fullscreen.
- 🚨 **`Portal` now aims at the element currently fullscreen**, and at `document.body` only when there is none. An element put fullscreen is promoted to the browser's **top layer**, which does not belong to the document's stacking order : a panel painted in `document.body` cannot come above it, **whatever its `z-index`**. It was not hidden — it was painted underneath, which reads as a panel half-opening behind the page.
- **One file heals four.** `Popover`, `FloatingTip`, `ChartTooltip` and `InputAddressSearch` all carry the same host lookup (`closest( 'dialog[open], [popover]:popover-open' )`, then the body), so they had the same blind spot in the same place, written four times. None of them is touched : the target they hand to `Portal` still wins, so a panel inside an open dialog keeps portalling into it.
  - ⚠️ **A modal was never affected** and still is not : a `<dialog>` opened with `showModal()` joins that same top layer, after the fullscreen element, hence above it. The demo shows it beside the others so a regression would surface there rather than on another page.
- **New `hooks/useFullscreenElement`** — the element displayed fullscreen, or `null`. It reads the document rather than the `FullscreenProvider`, which **throws** outside itself : a primitive has to work with no context mounted above it. The subscription goes through `useSyncExternalStore`, not an effect — an effect cannot tell a hydration render from a plain client mount, the very argument `Portal` already carries for `useIsHydrated`. Both spellings of the event are listened to, for the WebKit builds that only fire the prefixed one.
  - ⚠️ **Changing target unmounts what is portalled.** React reconciles a portal against its container, so entering or leaving fullscreen while a panel is open destroys and rebuilds it, its own state with it. A panel opened after the change is unaffected, which is every panel in practice.
- Lab, « Modals » page : the four floating surfaces side by side with a fullscreen switch, and a line naming the target `Portal` is currently aiming at.
- `FloatingTip` documents a trap its `as` prop cannot guard against : a trigger that is a direct flex or grid item is blockified and stretched by its parent, so the `inline-block` it carries is neutralised and the bubble is measured against the whole line. Wrap it, or give it `w-fit`.


## [0.24.0] — 2026-09-24

**🧩 Four display pieces : `SegmentedControl`, `TableSortHeader`, `RetryState`, `Measure`**

- **Reported from a consuming application**, where none of the four was a component : four shapes written by hand, several times each, and never named.
- **New `components/SegmentedControl`** — two or three joined buttons choosing HOW the same content is read : a running total or a month by month, a week or a day.
  - 🔑 **It is not a tab bar, and the difference is not cosmetic.** `Tabs` implements the WAI-ARIA tabs pattern — `role="tablist"`, `aria-selected`, roving focus, panels — which describes a set of PANELS one of which is shown. A segmented control has no panel : it changes a reading in place, and its shape is a group of toggles.
  - 🚨 **`aria-pressed` is not optional**, and it is why this exists : of the three groups it was gathered from, only one carried it. Without it the group is three ordinary buttons, none of which announces being the chosen one — it works for a reader who can see the highlight and for nobody else.
- **New `components/layouts/TableSortHeader`** — a column header that sorts, and says so.
  - 🚨 **`aria-sort` belongs on the `<th>`, never on the button inside it.** WAI-ARIA defines the attribute on `columnheader` and `rowheader` only : on a `<button>` it is simply ignored, so a table looks sorted to anyone who can see the arrow and to nobody else. It was written that way where it came from, eight times in one file, and the component exists to stop it being written again. `ASCENDING` / `DESCENDING` / `NONE` are named rather than spelled out in a nested ternary.
- **New `components/RetryState`** — what a block shows when what it had to read could not be read. 🔑 **A failure and an absence are different sentences.** Served as an empty list, a failed read says « there is nothing here » — a statement about the subject, invented out of a network problem. Without `onRetry` it re-runs the server components at the SAME url inside a transition, so the page keeps every piece of url state it was carrying ; `showRetry={ false }` says a failure nobody can act on.
- **New `components/labels/Measure`** — a figure, or the reason it is missing. 🚨 **A dash carries WHY** : between a row showing a figure and the row under it showing a dash, nothing on screen tells « nothing was ever published » from « the application has a bug », and `hint` is what settles it. 🔑 **A missing measure is never a zero** — `0` would claim the measure was taken and came out empty. Only a finite number is written ; `null`, `undefined`, `NaN` and both infinities fall through to `MEASURE_PLACEHOLDER`, exported so a host stops declaring its own em dash.
- `components.retry` : what a failed read says when the screen names nothing. It deliberately says nothing about WHAT failed — a block knows its subject, the library does not.
- Lab : « Buttons » gains the group of toggles, across sizes, colours, icons alone and a choice shown but not offered ; « Table » gains a sortable table whose missing measures carry their reason ; « EmptyState » gains the failed read, with its own retry and without one.


**📅 Writing a date : `DateLabel`, `MetaDates`**

- **Reported from a consuming application**, where the date of a record was written by a label taking an object and the name of a field, and where the relative form read the clock during the render.
- **New `components/labels/DateLabel`** — a date written for a reader : an icon, and the date itself, in full or against the clock. It is written in the application's time zone (`useDateFormat`), never the machine's.
  - 🚨 **The relative form is not rendered on the server.** `fromNow()` reads the clock, and a server and a browser never read the same one : « 59 minutes ago » on one side, « an hour ago » on the other, and React reports the difference as a hydration mismatch. The label writes the date **in full** while `useNow` still answers `null` — on the server and through the hydration pass, the two renders that must agree — and switches to the relative form once mounted. It then follows the clock rather than freezing at the first paint ; `tick` sets the pace.
  - 🔑 **It takes the date, already read.** Handing it a record and the name of a field would make a label do a lookup that belongs to its caller — the same reason `LinkCard` takes an `href` rather than a record.
  - ⚠️ **A missing date writes nothing**, and `empty` is what stands in when a screen wants something there. `dayjs( undefined )` is *today*, valid and all — a label that only tested validity would answer a record with no date by printing today's, which is not an omission but a lie.
- **New `components/labels/MetaDates`** — when a record was created and when it was last touched, as the quiet line at the foot of a page. It reads two fields, so it takes the record ; `createdMember` / `modifiedMember` name them when they are called something else. ⚠️ **The pair wraps** : each date keeps its own line and the two fall onto two rows when they must — a full-height rule between them turns into a stray vertical bar the moment a label breaks.
- **`relativeTime` joins `configureDayjs`**, beside the ten plugins already registered there : a component writing a date against now had to extend dayjs itself, at the top of its own module.
- `components.dates` : the sentence a date is written into, its pattern, and the two sentences of the pair — whose own pattern carries the hour, because « who touched this, and when » is rarely answered by a day. There is deliberately no `empty` : a missing date writes nothing rather than a dash nobody asked for.
- Lab, « Dates » page : a date in full and in a sentence, the relative form turning over after hydration, a missing and an unreadable date, the pair wrapping inside 260 px, and a record carrying neither date rendering nothing.


**📋 Copying a value : `CopyBadge`, `ContactBadge`, and a `useClipboard` that calls back**

- **Reported from a consuming application**, where copying a value had been written five times in three different shapes — three components watching the clipboard state from an effect, and two writing to `navigator.clipboard` by hand with their own timers.
- **`useClipboard` gains `onSuccess` and `onError`**, and still takes the timeout alone : `useClipboard( 2000 )` and `useClipboard( { timeout , onSuccess , onError } )` are both read, so nothing written against the older signature changes.
  - 🔑 **The state is for what is SHOWN, the callbacks for what HAPPENS ONCE.** A host that toasted from an effect on the state had to explain to its linter why the toast was not a dependency, and had to ignore both the mount and the reset back to `ready` — three chances to get it wrong, written again at every call site.
  - The `ready` / `success` / `error` constants had their three doc comments rotated by one — `ERROR` was documented as « ready to copy ». Corrected, and `DEFAULT_CLIPBOARD_TIMEOUT` is now a named export rather than a bare `1500`.
- **New `components/CopyBadge`** — a value in a badge, copied on click. The glyph flips to a check, the badge borrows the outcome's colour for a moment, then goes back. ⚠️ The click is stopped before it travels : a badge inside a card or a row that is itself a link must copy, not navigate. Nothing is rendered without a value.
- **New `components/ContactBadge`** — a way of reaching someone : a pill that acts on a URI scheme (`tel:`, `fax:`, `mailto:`) and a copy button beside it, because neither replaces the other — a number on a machine with no telephony handler is a number to copy. `icon` + `scheme` reach any other channel.
  - 🔑 **What is shown is not what is dialled.** The value keeps its separators, because that is how a reader recognises it ; the `href` keeps only the digits and a leading `+`, because that is what a handler can act on. An e-mail, having no such notion, is used verbatim.
  - `disabled` keeps the pill and takes the action away ; `copyable={ false }` takes the copy button away.
- 🚨 **Neither badge toasts.** They call `onCopy` / `onCopyError` and leave the wording to the screen : a library component that pops its own toast forces a `ToastProvider` on every host and picks a form of feedback nobody asked for. What was copied is known there ; what to say about it is not.
- Both are built on `getBadgeClassNames` rather than on colour / size / style tables of their own — the size `xl` comes for free, and a colour added to the theme reaches them.
- `components.badges` : the copy control's word, and what each contact channel promises to do. The toast that follows a copy is deliberately absent — the badges call back rather than speak.
- Lab, « Badges » page : both badges across sizes, colours and variants, an empty value rendering nothing, a pill shown but not actionable, and a channel reached through `icon` + `scheme`.


**🔐 A new password : the meter, the checklist and the couple**

- **Reported from a consuming application**, where four screens asked for a new password and the fourth had copied the bar and the list rather than import them.
- **New `components/passwords/PasswordStrengthBar`** — a thin coloured bar and a word, under a password field, saying how far a password is from satisfying the complexity rules. It renders **nothing while the field is empty** : a form opening with a red bar and « Faible » under an untouched field tells a reader they did something wrong before they typed a character.
- **New `components/passwords/PasswordRuleList`** — the checklist of what is missing, one ticked line per rule, plus a « both passwords match » line rendered **only when a `matches` boolean is passed** : a screen with no confirm field simply omits it.
  - 🔑 **The two go together.** The bar says how far, the checklist says what is missing — a meter on its own leaves a reader adding characters at random until the colour changes. Give them the same `path`, or they read two bundles and disagree.
- **New `helpers/passwords/evaluatePassword`**, **`computePasswordStrength`** and **`passwordStrengthLevels`** (`WEAK`, `MEDIUM`, `STRONG`, `PASSWORD_RULES_COUNT`, `STRENGTH_BAR_COLOR`, `DEFAULT_PASSWORD_MIN_LENGTH`) : five rules — length, an uppercase letter, a lowercase letter, a digit, a symbol — and the bucket a score falls into.
  - 🚨 **Visual only.** This says what to show a reader while they type ; it decides nothing. The server that stores the password remains the authority and may refuse one that passes every rule here — a password found in a breach list, one reused from the account's own history, a policy rule these five know nothing about.
  - ⚠️ **`minLength` is the only rule a host can move** (8 by default), because it is the only one that differs from one identity provider to the next. The other four are either asked for or ignored, and a host that ignores one says so in its own copy rather than hiding a line — a reader who satisfies a hidden rule still deserves to see it tick.
- **New `hooks/usePasswordPair`** — the state and the handlers of a « new password / confirm » couple : two controlled values, two error slots, handlers that clear an error as the reader fixes it, the mismatch raised **on leaving** the confirm field and never while typing, and the two booleans a submit button is gated on. `reset()` empties the couple once the call has gone through.
  - 🚨 **Pass the same `minLength` to the hook and to the two components.** The hook decides whether the form may be submitted, the components decide what is shown : give them different lengths and the checklist ticks every line while the button stays disabled, with nothing on screen saying why.
- `components.input.password` gains `rules` and `strength`, beside the show / hide labels it already carried — one field, one bundle. The `rules.length` line carries a `{0}` filled with the length the host asks for : a label saying « 8 » next to a field refusing anything under 12 is worse than no label.
- Lab, « Inputs » page, new « Strength » entry : a sign-up form whose button unlocks, the same couple on a twelve-character policy, and a lone field with no confirmation.


## [0.23.0] — 2026-09-23

**🗂️ The item of a list : `LinkCard` and `ItemsLayout`**

- **Reported from a consuming application**, whose list item and list container had grown around two helpers of its own and could not be used outside it.
- **New `components/links/LinkCard`** — the card of one item, which is a link when there is somewhere to go. Two shapes chosen by `display` : a row (`flex`) with a rectangular thumbnail stretched to the row's height, or a card (`grid`, `masonry`) with its cover on top. Six slots (`top`, `left`, `before`, `after`, `right`, `cornerTopRight`, the last scoped to the card so it never floats over the page's own furniture), the four corners of the image, `accentColor` as an inline style — never a class built at runtime —, `coverGradient`, `lazyMount` / `priority`, `disabled`, and the entry animation.
  - 🔑 **It takes an `href`, already resolved.** Turning a record into an address is the application's business — its API, its routes, its identifiers — and a card that went looking for one would drag all of it into the library.
  - ⚠️ **`navigable={ false }` is how a forbidden destination is said**, rather than a callback returning nothing : the same card without the pointer, the hover and the promise. A caller that has to know whether the card links reads a boolean, instead of comparing a function to a sentinel — an identity test that breaks the first time someone wraps it.
  - `title` is a title. `titleClassName` replaces the default truncation, `titleExtraClassName` is appended to it.
- **New `components/layouts/ItemsLayout`** — a collection rendered through one component : the layout, the stagger of the entry animation, the first item loaded eagerly for the largest paint, and the action each row carries (a remove button, or the caller's own `option`). `getKey` names an item, `layoutKey` forces a re-render, `itemProps` carries the context a row needs beyond its own value.
  - 🚨 **`ItemComponent` is a component, not a `renderItem` function.** A page rendered on the server names the component its rows are made of : a CLIENT component reference crosses the server → client boundary, an arbitrary function does not — a callback would forbid the very callers this exists for.
  - ⚠️ **`itemPropName` names the prop each item receives its own value under** (`item` by default). An application whose row components already speak of something else says so once, rather than renaming every component it owns.
- Lab, « Layout » page : one gallery read three ways, a row that is shown but not opened, and the remove button each item carries.

**🧰 The toolbar of a list : `UrlSearch`, `UrlPagination`, `ToolbarDisclosure`**

- **Reported from a consuming application**, where the URL mechanics around `InputSearch` and `Pagination` had been written once and grown into three components every list imported.
- **New `components/inputs/UrlSearch`** — a search field whose value lives in `?search=` (`paramName`). It runs on `useFilterParams` : the query is mirrored to the `search__<pageKey>` cookie when `persist` is on, the pagination is dropped (a new query starts on page 1), the push does not scroll and goes through the screen's shared transition when there is one, and clearing refreshes — the bare URL's server render depends on the cookie just expired. ⚠️ The placeholder is resolved here, live, because the native attribute takes a string and not a node ; the caller's bundle is read first (`path` → `search.placeholder`), then the new generic `components.input.search.placeholder`.
- **New `components/paginations/UrlPagination`** — `Pagination` over the URL : the offset in `offsetParam` (dropped on page 1, so the address stays bare), `limitParam` pinned only on `alwaysSetLimit`, the « Page n / m » counter and its spinner on the right (`showLabel`, `showLoading`), and the screen's shared transition when a `BusyNavigationProvider` is there. Its look is the caller's : `activeColor`, `color`, `compactBelow`, `jumpMode`.
  - 🚨 **It sends the page back to the top on purpose** — page 4 of a full-page list opens on its first row — and **`scrollToTop={ false }`** is there for a list that is a SECTION of a longer page : the move is then marked in place, since `scroll : false` alone does not stop the shell's own reset.
- **New `components/panels/ToolbarDisclosure`** — what stays on a list's toolbar and what folds away : a row holding the search field and a toggle (funnel, label, count of applied criteria, turning chevron), and under it the criteria in a fold animated in pure CSS (`grid-template-rows: 0fr ↔ 1fr`), two-way, with nothing measured. `defaultOpen` is the SERVER's answer — a bar opening after hydration flashes — and the reader's own choice is remembered in the `filters__<pageKey>` cookie. It never touches the URL : which criteria are SHOWN is not what the list is filtered on.
- **New `helpers/storage/searchStorageKey`** and **`helpers/storage/filtersStorageKey`** (with `decodeFiltersOpen`, which answers `null` when nothing is stored — the caller's own default then wins), beside `displayStorageKey`.
- **`useFilterParams` fix** : outside a `BusyNavigationProvider` its push was not marked in place, so applying a criterion sent the reader back to the top of the list they were reading — `scroll : false` speaks to the router, not to the shell's scroll reset. `navigate` already marked it ; the plain push now does too.
- `components.filter` gains `toolbar` (the name of the bar, where `title` names the act of filtering) ; `components.input` gains `search.placeholder`.
- Lab : « Pagination » page, a paged list reading `?labOffset=` with a second bar on its own parameter ; « Filters » page, a toolbar whose search writes `?search=` and its cookie, and whose criteria fold away and are remembered.

**↩️ Going back : `previousPath`, `BackLink smart` ; `DisplayDropDown` drives itself ; `PageHeader` folds**

- **Reported from a consuming application**, whose record pages linked back to a list that had lost its page and its criteria on the way.
- **New `contexts/previousPath`** (`context`, `provider`, `usePreviousPath`) : the URL of the page that was left, **query included** — a list holds its page and its criteria there, and the pathname alone sends a reader back to the first page of a list they had walked deep into. Published as state, so a consumer knows its destination while rendering rather than at click time. Mounted high enough to survive the navigations it observes ; outside it every consumer reads « fresh entry » and falls back on its own destination.
- **New `helpers/routes/resolveSmartHref( previousUrl , href )`** : the previous URL when it is the same page as `href`, `href` otherwise. The comparison is on the **pathname alone**, because the query is precisely what differs — and precisely what is worth carrying back.
- **`BackLink` takes `smart`** : the declared `href`, unless the page that was left IS that page, in which case its own URL is used. ⚠️ It replaces `history`, which is kept and documented as the weaker of the two : « the page rendered before » and « the previous entry of the browser history » part company as soon as a navigation replaces an entry rather than adding one, or a `back()` has already moved the cursor — the link then shows one destination on hover and goes to another on click, sometimes out of the application altogether.
- **`DisplayDropDown` takes `pageKey`** : the chosen mode is written to the URL (`urlParam`, `display` by default ; `null` remembers the mode without touching the address) and remembered for that page through `useDisplayPreference`. `value` stays an input, which a server render reads back from the parameter or the cookie. **The move is marked in place** and pushed without scrolling — a mode swapped over rows already on screen must not send the reader to the top, and `scroll : false` alone does not cover the shell's own reset. `useSearchParams` lives in that sub-component only, so a controlled dropdown never asks for a `Suspense` boundary.
- **`DisplayDropDown` fix** : its two effects sat AFTER the « nothing to switch to » early return — hooks called conditionally, which React throws on the first render where `modes` narrows to one. The guard now comes after every hook.
- **`PageHeader` takes `icon` as an already-rendered element**, as well as a component : a component type cannot cross the server → client boundary, an element can — so a Server Component renders its icon itself and hands the node over.
- **`PageHeader` takes `stackBelow`** (`sm` by default ; `md`, `lg`, `xl`, `2xl`, or `false` to keep one row) : below the breakpoint the right zone takes a line of its own. One row of three zones does not fold by itself — the title column is `min-w-0`, so its min-content width is zero and it keeps shrinking instead of pushing the actions down, and the title folded into four lines around them. Above the breakpoint nothing moves : left to wrap at every width, the row would send the actions down as soon as a description is long, on the widest screen — a layout moving for a reason the reader cannot see.
- Lab : a « Smart back link » card on the « Buttons » page (the remembered URL, exits carrying a query, the two links side by side with their resolved targets), a self-driving dropdown writing this page's own `?display=` on the « Layout » page, and `icon` as an element plus the three `stackBelow` settings on the « Headers » page. `PreviousPathProvider` is mounted in the lab's shell, above the pages, since it has to outlive the moves it remembers.

**🔗 `LinkTabs`, tabs that navigate ; `Dropdown` sections and counts**

- **Reported from a consuming application**, whose two navigating tab bars — one read by path, one by a query parameter — already planned to become one.
- **New `components/tabs/LinkTabs`** — not `Tabs`, which switches panels : each tab is a link, and the active one is read from the URL.
  - **By path** (default) : a tab is active on its `href` **and below it**, at a segment boundary (`isPathActive`) ; `exact : true` keeps it to its own page. The reverse of `Link`'s default, on purpose : a record's tab stays lit on its sub-pages.
  - **By query parameter** : with `paramName`, a tab's `value` sets the parameter (`null` removes it), the others are kept, `resetParams` drops some on every switch, and the page does not scroll. That mode alone reads `useSearchParams` : a bar read by path never asks for a `Suspense` boundary.
  - `isActive( tab , { pathname , value } )` replaces either reading.
  - **Groups** : a tab with `children` opens a controlled `Dropdown` styled as a tab, lit whenever one of its destinations is, at any depth, folded back on a route change ; a child with children is a section of the menu.
  - A sliding underline (`motion`, shared `layoutId`, unique per bar unless `indicatorId` is given) and a `count` badge per tab, through `useNumberFormat`.
- **`Dropdown`** gains a **`section`** item — a heading and its own `items` in ONE `<li>`, the rows in a nested `<ul>`, which daisyUI indents and guides : in a narrow menu a section stays told apart from the rows that follow, where a flat `title` does not — and a **`count`** badge per row. `title` is unchanged.
- Lab, « Tabs » page : a bar by path over the lab's own pages, with a group and a section, and a bar by `?statut=` with counts.
- **Lab fix, deferred-mounting demo** : its stamp counted in a `useState` initializer — a side effect in the render. The server counted for its request and the client started over, so React threw the server render away (hydration mismatch), and StrictMode spent two numbers per panel (3, 5, 7). The number is now taken in an effect, held in a ref : 1, 2, 3, and no mismatch.

## [0.22.0] — 2026-09-22

**🩹 `DualRange` : lint**

- The effect that follows a controlled value now lists `isControlled` among its dependencies, and says why it leaves the dragged pair out — a change of the parent's value re-aligns the handles, a drag tick does not. Its `eslint-disable` comment, which Biome does not read, becomes a justified `biome-ignore`. No change of behaviour.

**📏 Open ranges : `DualRangeInput`, `RangeFilterPanel`, `PeriodFilterPanel`**

- **Reported from a consuming application**, whose amount, measure and period criteria each wrote their open-ended ranges by hand.
- **New `components/ranges/DualRangeInput`** : two number fields and a `DualRange`, where an EMPTY field means « no bound » — « from 50 », « up to 200 », « between the two ». The fields are the source of truth, kept as text by the caller so typing stays fluid. A handle pushed to an extreme clears that bound ; a value typed beyond the slider's ceiling is kept, the handle pinned — the ceiling is a convenience, never a cap. The slider writes clean stepped figures (`digits`). Two layouts : a row of two fields, or a labelled row with its `unit`, compact fields and a `note`.
- **New `helpers/numbers/parseBound( raw , { floor , includeFloor } )`** — the text of a range field to a number or `null` ; `includeFloor : false` for a measure where 0 means « not filled in » — and **`helpers/numbers/niceCeil`**, a data maximum rounded up to two significant figures for a slider's ceiling (`4200.49 → 4300`).
- **New `components/filters/RangeFilterPanel`**, on `AnchoredPanel` : one `DualRangeInput` per field over a draft rewound at each opening ; « Apply » emits the ranges that carry a bound. One field reads « Clear / Apply », several « Apply (n) ».
- **New `components/filters/PeriodFilterPanel`** : five shortcuts applied on the click (computed at click time), then « From » / « To » as two `InputDatePicker`, each optional — `InputDateRangePicker` only parses when both dates are valid, so it cannot say « from 1 July ». An inverted window applies and is flagged. It emits ISO days built from LOCAL parts, through the new **`helpers/date/toIsoDay`**.
- `components.filter` gains `min`, `max` and a `period` block.
- Lab, « Filters » page : « Price » (one field, 0 a real bound), « Format » (three image measures, decimals), « Date » (shortcuts, open ends).

**🏷️ The filter bar's last pieces : `FilterChip`, `ClearFiltersChip`, `FilterSettingsButton`, `useFilterParams`**

- **Reported from a consuming application**, whose five filter bars wrote their active-filter pills by hand (21 copies) and shared a URL + cookie hook of their own.
- **New `components/filters/FilterChip`** : an applied filter under its bar — an optional colour dot or icon, a label that reopens the criterion (`onOpen`), a count through `useNumberFormat`, a round « × » (`onClear`, named by `clearLabel` or `remove`). The label is free (a path « A › B » passes) ; it pops in with `motions/Jump`, again on each new value when keyed on it, unless `animate={ false }`.
- **New `components/filters/ClearFiltersChip`** : « Clear all » in the error colour, rendered from TWO applied filters on (`count`) — with one, that chip's own « × » is the same gesture.
- **New `components/filters/FilterSettingsButton`** : a square trigger (`aria-label` and `Tooltip`) opening a modal with one box per criterion. Unticking an applied criterion clears it, and the modal says how many filters « Apply » will remove before it happens. Labels in the new `components.filter.settings` block.
- **New `helpers/filters/hiddenFilters`**, pure, for the server render as for the client : `parseHiddenFilters` (never throws on a crafted value), `serializeHiddenFilters`, `isFilterSettingsOffered( count , min = 4 )`, and `resolveVisibleFilters` — below the threshold the preference is ignored, and an applied criterion always shows.
- **New `hooks/useFilterParams( { pageKey , persist , resetParams = [ 'offset' ] } )`** → `{ pushParam , pushParams , clearParams , writeCookie }` : a criterion written to its cookie AND its URL parameter, the pagination dropped, a push without scrolling (through `busyNavigation` when a provider is there), and a `router.refresh()` when nothing is left selected — the bare URL's server render depends on the cookie just expired. Several entries travel in ONE navigation.
- `components.filter` gains `clearFilters` and `remove`.
- Lab, « Filters » page : chips under the bar, « Clear all », a settings button hiding criteria, and a `useFilterParams` card writing to this page's own URL and cookies.

**☑️ `ChecklistPanel` : a filter criterion where several values are picked**

- **Reported from a consuming application**, whose three multi-select criteria wrote the same draft, the same footer and the same counts three times — and did not agree on the order they emitted.
- **New `components/filters/ChecklistPanel`**, on `AnchoredPanel` : boxes over a LOCAL draft rewound at each opening, a « Clear / Apply (n) » footer.
  - **It emits in the OPTIONS' order** — `options`, then `extraOptions`, then any applied id neither lists, kept rather than dropped — so two identical selections give the same value, whatever the clicks.
  - A search (accent-folded, or `fold`) narrows what is shown, never what is selected ; `showSearch` / `searchThreshold` leave it out of a list one reads whole.
  - `pageSize` shows a long list by slices as it scrolls ; `extraOptions` are pinned under the list and hidden while searching (a « none » value) ; `showAll` adds an « All » row ; `countCaption` names what the numbers count ; `listClassName` caps the list on the dropdown.
  - **A `header` of the caller's joins the same question** : `extraDirty` keeps « Clear » enabled, `onClear` resets it with the draft, `onOpen` rewinds it at each opening.
- **`OptionFilterPicker`'s `multiple` mode now runs on `ChecklistPanel`** (with `showAll`) : one footer instead of two. Its search field gains a clear button, and an applied id missing from the options is kept.
- **`FilterOption` takes `color`** : a dot before the label, the colour of the badge the same value wears elsewhere.
- Lab, « Filters » page : « Status » (no search, colour dots), « Label » (120 values by slices of 25, « No label » pinned), « Size » (a fit `header` in the same draft).

**🔎 The filter criteria : `OptionFilterPicker`, `RemoteFilterPicker`, `FilterOption`**

- **Reported from a consuming application**, whose filter bars ran on two criteria of its own, already free of any domain rule.
- **New `components/filters/`**, both criteria on `AnchoredPanel` — a dropdown on `md`+, a sheet below :
  - `OptionFilterPicker` — a closed set held in hand, searched in the browser (accent-folded through `foldText`, or a `fold` of the caller's), matching a name or an id. Single-select applies on the click ; `multiple` drafts, with a « Clear / Apply (n) » footer. A multi-select emits in the OPTIONS' order, never the click order, so two identical selections give the same value ; a search narrows what is shown, never what is selected. The search and the draft rewind at each opening. `countCaption` names what the numbers count.
  - `RemoteFilterPicker` — a collection searched on the server (`usePagedSearch`), bound to the reader's perimeter by the caller's `loader`. Counted `buckets` open it ; typing switches to the paged search, back at the top at each new search. The two never show together. `getKey` / `getLabel` read a result.
  - `FilterOption` — the row both use : a tick (`single`) or a box (`multiple`) as a GLYPH — the row is a button, an `<input>` inside it would be invalid —, the label, a count through `useNumberFormat`, and the `muted` « All » look.
- **Labels** : a new `components.filter` bundle ; a criterion's own bundle, passed as `path`, is read over it (`useFilterLabels`), so it names itself and leaves « Apply » or « Retry » to the family.
- Lab : a new « Filters » page — « Colour » (multiple, caption, an option with no name), « Country » (single, accents), « Member » (buckets, server search, « the server fails »), and what each emitted.

**🧭 `AnchoredPanel`, and a `Popover` that picks its own side**

- **Reported from a consuming application**, whose filter criteria were all « a dropdown under the button on a desktop, a full-screen sheet on a phone », written through one shell of its own and a copy of `useDropdownPosition`'s computation.
- **New `themes/helpers/resolveDropdownPosition( rect , { panelWidth , panelHeight , … } )`** → `{ direction , placement }` : the computation `useDropdownPosition` kept inside, now a pure function. `useDropdownPosition` runs on it — 247 104 cases compared, identical.
- **`Popover` takes `autoPosition`, with `panelWidth` / `panelHeight`** : at the opening, before paint, the dropdown resolves its side from the anchor — below when the panel fits, else above, else the roomier side ; aligned against the edge that has room. The judgement runs on an ESTIMATE of the full panel : a list loaded after the opening measures empty, and a panel judged on it would open downward and overflow a moment later. The clamp on screen still measures the real box. Without `autoPosition`, nothing changes.
- **New `components/panels/AnchoredPanel`** : a `Popover` with `autoPosition` on `md`+, a full-screen `Modal` below — the same `<dialog>` as every other modal, a title, a round close button, a sticky footer. `isOpen` stays the caller's. `footer( { surface , size } )` is called with `'dropdown'` and `'btn-sm'`, or `'sheet'` and `null` : the footer is not the same object on the two surfaces. `sheetFooter` replaces the sheet's footer alone. The body is wrapped by the caller.
- **`Popover`'s full-screen close button loses its native `title`** ; its `aria-label` stays.
- Lab, panels page : a filter bar of three criteria and a « More » menu, rendered at the top of the card and again after a tall gap, so the panels open downward, then upward.

**🎯 The choosing family : `PickerTrigger`, `OptionPickerModal`, `PagedPickerModal`, `PickerOption`**

- **Reported from a consuming application**, where these four already ran without a line of domain code : a form shows what is chosen and a « Change » button, the choosing happens in a modal of its own — an inline list makes a form scroll twice and grow as the results arrive.
- **New `components/pickers/`** :
  - `PickerTrigger` — the field : label, the selection on up to three lines with flag chips (or any `content`), a placeholder, `disabled`. The « Change » label hides under `sm` and stays the button's accessible name.
  - `OptionPickerModal` — options held in hand, searched in memory past `searchThreshold` (8) options, accent-folded, matched on an option's own `search` when it has one ; `fold` replaces the folding with a function of the caller's ; `pinned` options sit above the search and are never filtered.
  - `PagedPickerModal` — a collection searched on the server and loaded page by page (`usePagedSearch` + `InfiniteScroll`, and back to the top on a new search). `renderTitle`, `renderSubtitle`, `renderAvatar`, `renderRight` draw the row, `getKey` identifies it, `clearLabel` adds a pinned row answering `null`. The count goes through `useNumberFormat`.
  - `PickerOption` — the radio row of the first, also usable on its own.
- Both modals are portalled and opened by `useModal( { openOnMount : true } )`, the two mechanics a modal over a modal needs, and close on the click : only the host form writes.
- **New `themes/components/choiceCard`** : the look of a choosable row — rest, hover, chosen, disabled — for a radio row, a checkbox row or a plain button row alike. The layout stays with the row. It replaces a `Radio` card variant, which would have fitted radio rows only.
- **New `helpers/strings/foldText`** : for in-memory search — vegas-js-core's `deburr` for the letters with no decomposition (`Ł`, `Ø`, `ß`, `Œ`), then NFD for every remaining mark (`ș`, `ộ`), lower-cased.
- **Labels** in `components.picker` : `trigger.change`, the `option` and `paged` blocks, and `close` at the root ; every label also has its prop.
- Lab : a new « Pickers » page — a city picker, a member picker on a fake server (« the server fails » included), a disabled field, a lone `PickerOption` and the four choice card states. The infinite scroll demo's rows are now generic.

**📜 `usePagedSearch` : a searchable list loaded page by page**

- **Reported from a consuming application**, whose seven pickers and filter lists all ran on a hook of its own.
- **New `hooks/usePagedSearch( { loader , search , limit = 30 , debounceMs = 250 , enabled = true , getKey } )`** → `{ items , total , loading , hasMore , error , loadMore , reload , retry }`. It debounces the search, starts over when the search or the `loader` identity changes (a new data set clears the rows at once), appends the next page on `loadMore`, and on a failed page raises `error` and stops — `retry` asks for the same page again.
- **It solves the double load `useInfiniteScroll` warns about** : a synchronous lock (a second append is skipped, a reset never is), a « latest wins » token, and a de-duplication on append. The end is judged on the page size, never on `total`, so a wrong `total` cannot loop.
- **`getKey`** defaults to `item._key ?? item.id`, the convention of `MapRoute` and `useMapCluster`. A row with no key is kept, not dropped — the application's version silently lost every keyless row after the first page.
- **A new search opens on its first results.** The hook returns a `generation` counter that grows each time the list starts over (a new search, a new `loader`, `reload`), never on an appended page. **`InfiniteScroll` takes a `resetKey`** : when it changes, a `scrollable` container scrolls back to its start before the new rows are painted (the newest row in `reverse` mode ; the first render never scrolls). Before, a search typed after scrolling left the list mid-way through the new results.
- `useInfiniteScroll`'s JSDoc points to it.
- Lab, infinite scroll page : a fake server of 137 rows, a search, counters of rows, duplicates, calls and start overs, and « the server fails » with « Retry ».

## [0.21.0] — 2026-09-21

**📝 `FormModal`, and the `ModalFooter` it is built on**

- **Reported from a consuming application**, which carried both as three files of its own — a form shell, a form footer, a close-only footer — imported by forty-two dialogs.
- **New `components/modals/ModalFooter`**, for `Modal`'s `footerNode` : `start` and a truncated `status` on the left, `disagree` / `agree` on the right, in the vocabulary of `Modal`. **A button is drawn only when its handler is given** : `onAgree` alone is a single « Close ». **`busy`** turns the agree button `loading` (focusable, spinner, `agreeBusyLabel`) and disables the disagree one, as in `Modal`'s standard footer. `agreeColor` (`primary`), `agreeDisabled`, `size` (`sm`).
- **New `components/modals/FormModal`** : a form in a dialog. It opens on mount ; **closing is a request** — the footer's cancel, its own header close button, the backdrop and `Escape` are refused while saving, ask « discard changes? » when the form is dirty, and close straight away otherwise ; **`onSave` closes the dialog by returning truthy**, and stays open on its errors otherwise ; **`onClose` is called once**, whichever path closed it. `extra`, `statusText`, `headerOptions` (before the close button), `exit` (the confirmation's wording), `maxWidth`, `modalBoxClassName`, `fullScreenBreakpoint` (`md`).
- **New labels : `components.modal.form`** (`agree`, `agreeBusy`, `exit.{ title , agree , disagree , description }`), fr and en, beside the `alert`, `confirm` and `input` presets ; cancel and close come from the root of `components.modal`, defined once. Each label can still be passed as a prop.
- Lab, modals page : « FormModal & ModalFooter » — a form to rename, with the exit question, the locked save, a server that refuses, a count of `onClose` ; and a read-only dialog with a single « Close ».

**🗂 `Card` : an icon, the end of the title, pinned actions**

- **Reported from a consuming application**, which wrapped the card shell in a section card of its own, used by thirty-seven screens, for the three things below.
- **`icon`** : a component, drawn left of the title at one size and one ink (`size-4.5 opacity-60 shrink-0`, `aria-hidden`), overridable through `iconClassName`. A component rather than an element, so a page of cards cannot drift into as many sizes as it has call sites. Not drawn without a `title`.
- **`titleEnd`** : a count, a button at the far end of the title row, which wraps rather than squeezes the title. Without it, the title is rendered exactly as before.
- **`pinActions`** : the actions row sits at the bottom of the card, above a separator. Cards side by side in a grid row stretch to the same height, so their buttons line up whatever the length of each body.
- **`Card` no longer carries `'use client'`** : it has no state and no hook. A Server Component can render it and hand it an `icon` component, which could not cross into a client component. Nothing changes for a client caller.
- Lab, card page : « Icône, fin de titre, pied épinglé » — three cards of different lengths in one grid row, with `pinActions` toggled live.

**🕰 Dates written in a named time zone**

- **Reported from a consuming application**, whose server runs UTC while its readers sit in Paris : a date written without a zone read « 08:32 » in the server render and « 10:32 » after hydration, and React threw the render away. It kept five date helpers of its own, three of them the same dayjs call with a zone.
- **New `helpers/date/formatDate( value , lang , { pattern = 'LL' , timeZone } )`** : the instant written in the zone given, in the dayjs locale given. `null` on anything empty or unreadable. Without a `timeZone`, the machine's own — as before.
- **dayjs rather than `Intl.DateTimeFormat`, on purpose** : dayjs patterns are code, identical on the server and in every browser ; `Intl` reads its patterns from each engine's data, which differ between versions.
- **`configureDayjs` registers `utc` and `timezone`.** Nothing else changes : the calendar and scheduler operations were compared with and without them, under UTC, Paris and New York, and give the same results.
- **New `hooks/useDateFormat()`** : `{ formatDate , lang , timeZone }`, bound to the language on screen and to the application's zone, read in its config at `intl.timeZone`. Outside a provider it falls back rather than throws.
- **⚠️ Not covered yet : the scheduler** writes its hours (`HH:mm`) and places its blocks in the machine's zone. A named zone there touches every date it reads, not only what it prints ; it is a separate piece of work.
- Lab : `intl.timeZone` in its config ; dates page, « useDateFormat » — four instants in the application's zone, in UTC and in the machine's zone (two of them either side of midnight in Paris), five patterns in both languages, and the empty values.

**🔢 Shared number formatters, with the locale named by the application**

- **Reported from a consuming application**, which built its number formatters by hand : twenty-seven copies of the same language → locale table, thirteen percentage formatters, a compact-amount helper. One of the percentage formatters tested `ratio < 0.1` for its two-decimal case, so every NEGATIVE ratio took two decimals — « -12,34 % » beside « 25 % ».
- **New `helpers/numbers/`** : `formatNumber( value , locale , options )`, `formatPercent( ratio , locale , { maximumFractionDigits = 1 , signDisplay , smallBelow } )` and `formatCompact( value , locale , { currency , maximumFractionDigits = 1 } )`. Anything that is not a finite number gives `''`. The formatters are cached by locale and options.
- **The locale is always named.** A missing one falls back to `DEFAULT_LOCALE` (`en`), never to the runtime's own, which is the server's on the first render and the browser's on the next.
- **`smallBelow` is judged on the absolute value** : below it, a share takes two decimals, whatever its sign.
- **`formatPercent` and `formatCompact` set both fraction bounds** : given only a maximum, an engine infers the minimum, and Node and the browsers infer it differently under compact notation (« 168,0 k € » against « 168 k € »).
- **New `resolveLocale( lang , locales )`** : an application names its number conventions once, in its config at `intl.locales` (`{ fr : 'fr-FR' , en : 'en-GB' }`) ; a language missing from the table is used as it is. Pure, for a Server Component.
- **New `hooks/useNumberFormat()`** : `{ locale , formatNumber , formatPercent , formatCompact }` bound to the language on screen, through that table. Outside a `LangProvider` or a `ConfigProvider` it falls back rather than throws.
- **⚠️ Compact abbreviations are engine data.** In `en-GB`, Node 22 writes « €168K » where Chrome writes « €168k » ; no option reaches that. A compact number rendered on the server and hydrated in the browser can mismatch in such a locale : draw it where one engine does all the work. The JSDoc of `formatCompact` says so.
- Lab : `intl.locales` in its config ; metrics page, « useNumberFormat » — the language on screen, the old `ratio < 0.1` beside `formatPercent`, and four locales side by side.

**🍪 Cookies are written encoded, and a storage key family is one line**

- **Reported from a consuming application**, which kept twelve key files of the same shape (a prefix, a one-line getter, a one-year max-age, often a decoder), wrote cookies by hand in five places, and lost a remembered search holding a `%` on every reload : Next's `cookies().get( key ).value` is ALREADY decoded, and decoding it a second time throws on a bare `%` — swallowed, the value came back empty.
- **`setCookie` now encodes the value** (`encodeURIComponent( String( value ) )`), the mirror of what the server does on the way back. A raw space, `;` or `%` used to write a malformed pair, which the server's parser drops without a word. **Behaviour change for a caller that encoded its value itself** : it should stop, or the value is encoded twice. The values this package writes (a language code, a display mode) are unaffected.
- `setCookie` takes `{ maxAge }` as its third argument ; a number there — the previous form — still works.
- **`writeStorage` writes its cookie through `setCookie`**, and inherits the encoding.
- **New `removeCookie( key )`**, which `removeStorage` now uses ; **new `COOKIE_MAX_AGE`** (`helpers/storage/cookieMaxAge`, one year), the default of the three.
- **New `createStorageKey( prefix )`**, returning `( pageKey ) => prefix + pageKey` ; `getDisplayStorageKey` is built with it.
- The JSDoc of each says it : server side, read `cookies().get( key ).value` as it is — never decode it again.
- Lab, layout page : « Cookies », five values a raw write would have broken, each read back identical.

**⏱ Shallow URL parameters, and one busy state per screen**

- **Reported from a consuming application**, which carried both as five files of its own and used them across a dozen screens.
- **New `hooks/useShallowParam( name , initial )`** : a URL parameter the server does not read — a sort, a client-side page, a view toggle. It writes through `history.replaceState`, so the address bar changes and the link stays shareable, but the router is not touched and **nothing is fetched again** (a `router.push` re-runs the whole Server Component tree). The value is replaced, not pushed : the history does not fill with every sort tried. A parameter back at its default leaves the URL, and the `#fragment` is written back rather than dropped.
- **New `contexts/busyNavigation`** (`context`, `provider`, `useBusyNavigation`) : **one transition per screen**. Every control navigates through `navigate( href )` — a `router.push` with `scroll : false` inside a shared `useTransition` — so the data they reload can know it is being replaced, instead of each control greying out alone while stale figures stay on screen. `busy` is held for a floor (`minimumVisible`, 400 ms by default) : a fast answer otherwise flickers too briefly to be seen. Outside a provider, `navigate` is `null` and `busy` is `false`.
- **New `components/BusySurface`** : its content fades back, is `inert` and `pointer-events-none` while `busy`. Controls are meant to stay outside it.
- **An address written in place no longer scrolls the page to the top.** Next syncs `useSearchParams` on a `history.replaceState`, so the shell's `useResetScroll` read every shallow write — and every in-place `navigate` — as a new page and jumped to the top : a sort button sent the reader away from the list they were sorting. The only cure was to name each such parameter in `ignore`, a hand-kept list that fails silently when one is forgotten, and that ignores a generic name (`page`, `year`) on every screen once it is ignored on one. Now the WRITE is marked instead of the name : new `helpers/routes/inPlaceNavigation` (`markInPlace`, `consumeInPlace`) remembers the exact address `useShallowParam` and `navigate` are about to write, and `useResetScroll` skips that move and that move only — any other navigation, even to the same parameters, still goes back to the top. The mark is spent by the next move, matched or not. `ignore` stays, for parameters written by other means.
- Lab, pagination page : a shallow sort beside a navigation greying its surface.

**🎛 `Dropdown` can be driven from outside**

- **Reported from a consuming application**, whose profile menu re-implemented the whole dropdown — outside click, Escape, the panel — for three reasons : one open state had to drive two presentations (a dropdown on a wide screen, a bottom sheet on a hand-held one, swapped live when the window is resized), its links had to close the menu, and « Sign out » had to be a plain `<a>` : a `next/link` would prefetch the sign-out route and sign the user out on its own.
- **`open`** : given, the caller owns the open state — the way `value` works on an input — and the trigger, an outside click, Escape and an item select only ASK, through `onOpenChange`. Omitted, the menu keeps its own state, as before. A controlled menu opened from outside works its `autoPosition` out on opening.
- **`children` can be a function** receiving `{ open , toggle , close }`, as `trigger` already could : free content can close the menu.
- **Item `native : true`** : with `href`, the row is a native `<a>` rather than a `next/link` — no prefetch, a full page load. For a route that acts rather than shows.
- Lab, menus page : a menu driven by an outside button with its state shown, free content that closes itself, and a `next/link` row beside a `native` one.

**🔗 A link can be lit for a whole section**

- **Reported from a consuming application**, whose tab bar re-implemented the active test by hand, and the other way round : a tab lights up for its whole section by default (`/customers/12/quotes` lights « Quotes »), `exact` being the exception. `useActiveLink` only knew the exact page.
- **New pure helper `helpers/routes/isPathActive( pathname , href , { exact = true } )`**, callable where a hook cannot be — a tab bar resolving every tab in one pass. With `exact : false` it matches the page and everything below it, stopping at a path segment (`/customers` never lights on `/customersX`), and `/` is always judged exactly.
- **`useActiveLink( href , { exact } )`** is built on it and now returns two answers, kept apart : `isActive` (lit, per `exact`) and **`isCurrent`** (the very page). **Only `isCurrent` blocks the click** — widening `isActive` alone would have made a section link dead from every sub-page. It also returns **`ariaCurrent`** : `'page'` on the page itself, `'true'` on a section link lit from below.
- **`Link`, `LinkButton` and `DockItem` take `exact`** (default `true`), and use `ariaCurrent`. With the defaults, no existing call changes behaviour.
- Lab : « Liens actifs : exact ou section » on the buttons page, judged against the page itself.

**⏳ `Button` can say that its action is running, and `Alert` can sit on its first line**

- **Reported from a consuming application**, which drew a spinner inside twelve buttons by hand — two conditional children and a `loading loading-spinner` class, on native `<button>`s that also lost the keyboard focus while disabled — and forced `items-start!` plus an `mt-0.5` on the icon of nineteen alerts whose message wraps.
- **`Button` takes `loading`** (default `false`) : everything `busy` does — focusable, `aria-busy`, clicks and Enter / Space ignored, tooltip hidden — plus a spinner in place of the icon, one size below the button, as the icon it replaces is. **`loadingLabel`** replaces the content while it runs ; omitted, the content does not change.
- **`loading` is kept apart from `busy` on purpose** : a round icon button that is only busy keeps its icon, where a spinner would change what it looks like.
- **`Modal`'s standard footer uses it** : the agree button's hand-drawn spinner goes, nothing changes on screen.
- **`Alert` takes `align`** : `'center'` (the default, as before) or `'start'`, which puts the icon and the close button on the first line of a message that wraps instead of halfway down the block. New constants `ALIGN_CENTER`, `ALIGN_START` and `alignments` in `themes/components/alert`.
- Lab : « Bouton en chargement : loading » on the buttons page (every size), « Alignement » on the alerts page.

## [0.20.0] — 2026-09-20

**🧭 The navbar's end section can be composed**

- **Reported from a consuming application**, which kept two forks for it : one of `Navbar`, because the three end controls — fullscreen, language, theme — are written in place and no prop removes one, and `children` replaces the whole layout ; and one of `Dashboard`, only to hand the navbar a `right` slot for its own cart and profile controls. Its reason : on a hand-held screen, the two controls that are *preferences* leave the bar for a profile sheet, since the top-right corner is the hardest place to reach with a thumb — while fullscreen, reached for in the moment, stays.
- **`Navbar` takes `controls`** : `{ fullscreen , lang , theme }`, each `true` (shown, the default), `false` (not rendered) or a class name applied to a wrapper — `'hidden lg:inline-flex'` keeps a control off a narrow screen without this package knowing the application's breakpoint. Omitted, the bar renders exactly as before.
- **`Dashboard` takes `navbarProps`**, handed to the navbar as-is, after `left` and `titleClassName` so an existing call is untouched.
- **A long title is now cut instead of pushing the controls off the bar** : the start section gets `min-w-0` — a flex item refuses to shrink below its content until it is told it may — and the title `truncate`.
- Lab : « Navbar — end section » on the layout page, with a control dropped, two kept for a wide screen, and a bar narrow enough to cut its title.

**🎨 The base layer and the themes are files of their own**

- **Reported from a consuming application**, whose `globals.css` carried a byte-for-byte copy of this package's base layer — and had to, since three pieces of the library take it for granted : `ThemesProvider` warns at startup when the `theme-dark` variant is missing, `Arrow` draws its tip with `rotate-225` and `InputAddressSearch` raises its suggestion list with `z-1000`, two scales Tailwind 4 does not have (and the rotations write `transform` where Tailwind writes `rotate`).
- **New `themes/base.css`** : that layer, and only it — the `theme-dark` variant, the base layer (body and heading fonts, heading scale, no spinners on a number input), the transparent fullscreen backdrop, the thin scrollbar, the `.z-*` / `.rotate-*` scales and `text-glow`. **No colour, no font, no plugin** : a palette is a choice, and a Next application's font variables are its own.
- **New `themes/daisyui/oihana.css`** : `oihana-ui-light` and `oihana-ui-dark`, as daisyUI theme plugins — the shape `catppuccin.css` already had. The `@plugin "daisyui"` block stays with the host, which decides what it enables and on which root.
- **The light theme's four semantic tokens are now legible.** They carried Nord Aurora hues, which are FILL colours : daisyUI paints a `soft` surface with the token itself for the text, so a `badge-soft badge-success` sat at 1.82:1 on its own background and every `text-success` at 1.90:1, against 4.5:1 for AA. Measured on `base-100`, on a soft badge and on `base-200`, nothing is below 4.60:1 now. The dark theme keeps the Aurora values, where they measure 5.33:1 and up.
- **README** : a « CSS » section for the base layer, and « DaisyUI themes » for the palettes.

**🧩 The provider stack can be mounted without the chrome**

- **Reported from a consuming application**, which had copied the whole stack — ten providers, the splash overlay and the version check — into a file of its own, because `Application` mounts its `Dashboard` too and reads this package's own settings. Its root layout needs the contracts without a sidebar : its public pages (a login, an activation, an invitation) must not pay for a chrome they do not show, and the authenticated layout adds its own contexts above them.
- **New `display/ApplicationProviders`** : the same stack in the same order, every setting a prop — `config` (whose `defaultLang`, `version` and `versionCheck` are read here), `languages`, `locale`, `navigation`, `navigationMode`, `navigationStorageKey`, `splashScreen`, `initialLang`. Nothing falls back on this package's own configuration : a host that forgets a prop gets the provider's own defaults, never the lab's navigation or labels. Without `splashScreen`, no overlay is rendered.
- **`display/Application` is now written on top of it** : it feeds it the settings shipped here and wraps the children in `Dashboard`. It renders exactly as before, with one fix — the splash overlay is `pointer-events-none`, as it already was, and now says why : a veil fading out must not swallow a click.

**🧰 The build scripts are published as commands**

- **Reported from a consuming application**, which carried a byte-for-byte copy of `generate-splash.js` and `cache-size.js`, a copy of the two service-worker templates, and a copy of `inject-version.js` that had moved ahead — it also stamped the deployed commit into `version.json`, which a deploy healthcheck reads to tell which release is actually being served.
- **`files` now ships the three host-facing scripts and the two templates**, and `bin` exposes them as `oihana-inject-version`, `oihana-cache-size` and `oihana-generate-splash` — prefixed, since `node_modules/.bin` is shared by every dependency. The scripts that drive this package's own release stay unpublished.
- **`inject-version` gained the commit** (`SOURCE_COMMIT`, then `git rev-parse`, then `'unknown'`) and **reads its service-worker templates beside itself** rather than in the host's `scripts/` : run from `node_modules/.bin`, it would otherwise have looked for templates the host no longer has to keep.
- **README** : a « Scripts » section with what each command writes and the `package.json` it expects.

**🌐 The default label bundles can be imported**

- **Reported from a consuming application**, which copied nine of the bundles under `src/@locale/components` into its own i18n source — the only way to give the components their French labels — and had drifted from them : `pagination` without `perPage` / `pageNumber` (so a French list read « Per page »), `modal` without `agreeBusy`, `picker` without the `disabled` names, `buttons/fullscreen` and `buttons/theme` missing altogether (two icon buttons with no accessible name and no tooltip), and a `buttons/inputClear` removed here long ago.
- **The bundles were shipped but not exported.** `src/@locale` is in the package, but not in the `exports` map, so a host could not import it.
- **`exports` now maps `./locale/*`** to `src/@locale/*` : `import components from 'oihana-next-ui/locale/components/index'`, spread into the host's own `components` entry, and every family — present and future — arrives with the library. Resolved like the other entries (`./components/*`…) : by the host's bundler.
- **README** : a « Default labels » section with the merge.
- **`scripts/generate-exports.js`**, which rewrites `exports` on every release, knows the entry : a new `ALIASED_DIRS` table publishes `src/@locale` as `./locale/*`, sorted with the others. Without it the release would have dropped the mapping.
- **`sortable.toggle`** reads « Expand or collapse » in English, rather than « Toggle » — the accessible name of a tree node's disclosure button should say what it toggles. Same wording for `SortableTreeItem`'s own fallback.

## [0.19.0] — 2026-09-18

**⏳ `Modal` can stay open while its agree action runs**

- **Reported from a consuming application**, where three password dialogs rebuilt a whole footer through `footerNode` — two buttons, a spinner, a « busy » label, `Escape` and backdrop locked — only because the standard one could not wait, and two confirmations documented the behaviour as « the known trap ».
- **The agree button closed the dialog, then called `onAgree`.** By the time an API call started, the modal was gone : no progress to show, nothing to lock, no way to stay open on a failure.
- **Three new props, all off by default** — without them, `Modal`, `ConfirmModal`, `AlertModal` and `InputModal` behave exactly as before :
  - **`closeOnAgree`** (default `true`). At `false`, the agree button only calls `onAgree` ; the caller closes the modal when its action is done (`close()` from `useModal`, or unmounting it).
  - **`busy`** (default `false`). The agree button turns `busy` — the focusable state of `Button` —, shows a spinner and `agreeBusyLabel` ; disagree and the header close button are disabled ; neither `Escape` (popover mode included) nor a backdrop click closes the modal.
  - **`agreeBusyLabel`**. Defaults to the new i18n key `components.modal.agreeBusy` (« En cours… » / « Working… »), then to the agree label.
- They belong to the standard footer : with a `footerNode` they are ignored, and the development warning lists them with the other standard-footer props.
- Lab : « Confirmation asynchrone » on the modals page — a success that closes, a failure that stays open with an error.

**📅 A click inside a portalled descendant closed its `Popover`**

- **Reported from a consuming application**, which had to host two date pickers in a `Modal` at every width instead of a `Popover` : picking a day closed the panel, and the picker with it.
- **The outside click was decided from the DOM alone.** The document listener spared a click when the panel or the trigger `contains` its target. A date picker's calendar is itself a `Popover`, portalled to `document.body` : in the DOM it is the panel's sibling, so its clicks read as « outside ». So would a `Dropdown` or a floating tooltip's content rendered in the panel.
- **Now the React tree decides too.** React bubbles events along the component tree, portals included, and runs before a listener on `document` : the panel's `onMouseDown` marks the click as coming from inside, and the document listener spares it. Anything the panel renders — however it is portalled — keeps it open ; any other click still closes it. The mark is reset on each opening, so a leftover can never spare the first outside click.
- **Known limit, stated in the JSDoc** : a portalled descendant with its own scrolling area still closes the popover when it scrolls — scroll events do not travel the React tree the same way. The date picker's calendar does not scroll.
- Lab : « Pickers inside a Popover » on the dates page, two date pickers in a `PopoverButton`.

**🧼 `useSanitize` never applied the project configuration**

- **The hook read its allow-lists at the root of the configuration** — `config.sanitizeAll`, `config.sanitizeOptions` — while `@configs` files them under `html`. Both reads came back `undefined`, and the hook's own defaults always won : whatever a project set in `config.html` was ignored. The `AppConfig` typedef of `useConfig` documented the same wrong shape.
- **Now it reads `config.html.sanitizeAll` and `config.html.sanitizeOptions`**, and falls back on its own lists when the configuration has no `html` key. The typedef is corrected.
- **What it changes in `html` mode, with the library's configuration** : `h4`–`h6`, `i`, `u`, `s`, `sup`, `sub`, `blockquote`, `code` and `pre` are kept ; a `style` attribute is kept on an allowed tag, reduced to the properties and values `allowedStyles` accepts ; links are limited to `http`, `https`, `mailto` and `tel`. The default mode, which strips every tag, is unchanged.
- Found by an audit of a consuming application ; no component of the library called the hook.
- Lab : a « useSanitize » card on the typography page, the same HTML raw and cleaned in both modes, printed as text.

**🧹 Small fixes : the navigation link spacing, and a label family that could not load**

- **A badged navigation item had a wider icon → label gap.** The navigation `Link` carried `space-x-4`. The label is a text node, so while the icon was the only element child the margin touched nothing ; the day a badge appeared, the icon was no longer the last element child and took 16 px — on that item alone. **Removed** : the daisyUI menu item already spaces its children, and every item now reads the same. Reported from a consuming application that had been cancelling it with `space-x-0`. Lab : the « Badges » entry of the lab menu carries a badge.
- **`HelperLabel` was a copy of `ErrorLabel`** — same name inside, red text, « Error label » JSDoc — since it was created. It is now a helper label : `label text-base-content/70 text-xs`, the ink `Input` gives its `helper`.
- **`DescriptionLabel`'s JSDoc** called it an error label and documented a red default ; it now describes the muted line it renders (`text-base-content/60`).
- **None of the three labels could be imported at all.** `getParsedElement`, which `InitLabel` uses, imported `parseHtml` one directory short (`themes/helpers` instead of `helpers`) : the module was not found and any page importing a label failed to build. Nothing in the library imported them, which is why it went unseen. **Fixed.** Lab : a « Labels » card on the typography page, the three side by side.

**🔎 `InputSearch`'s debounced search skipped a return to the default value, and repeated Enter**

- **Reported from a consuming application**, whose two debounced lists each intercepted `onChange` to reset themselves : a field emptied from the keyboard left the list filtered on the last word, because nothing was searched.
- **The debounced search compared against `defaultValue`.** The test was meant to keep it quiet on mount ; it also silenced every later return to that value — typing « oak », then erasing it, never searched `''`. And it had no idea what Enter or the search button had just searched, so a value validated with Enter was searched a second time when the debounce elapsed.
- **Now it compares against the last value actually searched.** A ref, seeded with `defaultValue` so nothing fires on mount, is updated by every path that calls `onSearch` — the debounce, Enter, the search button. The debounced search fires for every new value, a return to the default included, and never twice for the same one.
- **One more repeat goes with it** : `onSearch` sits in the effect's dependencies, so a handler written inline — a new function on every render — re-ran the effect on every parent render and searched the current value again. It is the same value as the last one searched now, and nothing fires.
- **The clear button** : with an `onClear`, the caller is trusted to reset the search itself and the debounce does not hand it `''` again ; without one, the debounce does. The JSDoc of `debounceDelay` and `onClear` states these rules.
- **To know, for a controlled field with a debounce** : a value set by the parent is now searched when it differs from the last one searched, where it used to be skipped if it equalled `defaultValue`.
- Lab : a « debounced search » card on the search demo, logging every call to `onSearch`.

**📏 The action buttons of eight inputs ignored `size`**

- **Reported from a consuming application** : a search field set to `size="sm"` shrank, and its clear button did not — it kept the default height and stood out of the field by a quarter.
- **Eight inputs never read `size`.** `InputSearch`, `InputCounter`, `InputCurrency`, `InputClear`, `InputUrl`, `InputPassword`, `InputAction` and `InputTime` let it through to `Input`, which sizes the field only, and wrote their buttons as `btn btn-square` with no size. The date and time pickers and `InputColor` already did it right : they build their buttons with `getButtonClassNames({ shape , size })`.
- **Now the eight do the same.** Each reads `size`, hands it to `Input`, and builds its buttons with `getButtonClassNames({ shape : SQUARE , size })` — `InputTime` passes it to its AM/PM `SwapButton`. At every size the buttons share the field's height (24, 32, 40, 48 px from `xs` to `lg`). Without `size`, or with `md`, nothing changes. The `size` JSDoc of each says so.
- Lab : a « Sizes » demo on the inputs page, four inputs with buttons at four sizes.

**⏳ A busy `Button` lost the keyboard focus — twice over**

- **Reported from a consuming application** : icon buttons with a tooltip, disabled while their action runs (invite, resend, star a favourite, refresh), threw the keyboard user back onto the page every time they were pressed, and a confirmation opened from one of them had nowhere to return the focus to on close.
- **First cause, in the library : the button was destroyed and recreated.** `Button` hid its tooltip on a disabled button by passing `show={ false }` to `Tooltip`, which then renders the bare child. The element went from `div.tooltip > button` to `button` on every toggle, and React cannot reuse a node whose parent changed : it built a new one. **Fixed** — the wrapper now stays whenever the button has a tooltip, and a disabled button only loses its `data-tip` : without it DaisyUI draws no bubble, so nothing shows, and nothing is rebuilt.
- **Second cause, in the browser : a focused button that becomes `disabled` drops the focus.** That one no prop can undo on a native `disabled`. **New `busy` prop**, off by default, for a button that is only unavailable while something runs : it renders `aria-disabled="true"` and `aria-busy="true"` instead of `disabled` — DaisyUI already styles `[aria-disabled=true]` like a disabled button and removes pointer events —, ignores the Enter / Space activation, hides the tooltip, and **stays focusable**. Pressed from the keyboard, it keeps the focus through the action and after it, and a screen reader hears that it is unavailable. `disabled` keeps its meaning.
- Lab : a « busy button » card on the buttons page, `busy` and `disabled` side by side, with a counter proving the button is never recreated.

**🧱 `I18nText` took the whole page down when its key pointed at a sub-object**

- **Reported from a consuming application**, where a detail page died on « Objects are not valid as a React child » : its error branch asked the bundle for `error` while the bundle holds `error : { description }`. `I18nText` handed the object to React, and React refuses an object as a child — for the whole tree, not the one line.
- **Now only a printable value is rendered.** A string or a number goes through ; anything else — a sub-branch of the bundle, an array, a boolean — renders the `fallback`, then nothing. A bundle whose shape drifted costs a default text, never a page. Nothing changes for a key that resolves to a string or a number, and there is no new prop.
- **The consuming application had forked the component to add this guard** ; the fork can go.
- Lab : a fourth card on the `I18nText` demo, a key holding an object, with its fallback shown ; the demo's introduction now follows the language too, and the card titles are set at body size so four fit on a row.

**📈 A line or bar tooltip showed the raw number when no format was given**

- **Reported from a consuming application** : on revenue curves, hovering a point read `1234567.89` — no thousands separator, a dot for a French reader. The four curves concerned passed no `yFormat`, which the documentation presented as optional.
- **The fallback could never fire.** `LineChart` showed `yFormatted ?? y` and `BarChart` `formattedValue ?? value`, meaning *the formatted value if there is a format, the value otherwise*. But nivo **always** fills the formatted value : without a format, its formatter is `v => '' + v`. The fallback never ran, and the tooltip received a stringified number.
- **Now a missing format means a number of the active locale.** Without `yFormat` (`LineChart`) or `valueFormat` (`BarChart`), the tooltip formats a numeric value with `Intl.NumberFormat` in the language dayjs holds — the one the `LangProvider` keeps in sync, and that the time axes already follow : `1 234 567,89` in French, `1,234,567.89` in English. A non-numeric value is shown as it is. With a format, nothing changes : the formatted value is shown. The tooltip only exists on hover, so no server render has to agree with it.
- **The format can be a function — it always could.** nivo accepts `( value ) => string` as well as a d3-format string ; the JSDoc of `xFormat`, `yFormat` and `valueFormat` now says so, with an example giving the exact amount in the tooltip while the axis keeps a compact one.
- **And inside the bars.** A bar's label reads the same `formattedValue`, so a bar chart without `valueFormat` wrote `3412587.42` in each bar. Without `valueFormat` the label now goes through the same locale formatter ; with one, nivo's default label is kept, and a `label` passed by the caller still wins.
- **The same trap hid on the x axis.** The line tooltip's title read `xFormatted ?? x` : on a time scale, `xFormatted` is the stringified `Date`, so the existing time formatter (`formatTimeTick`, the one the axis uses) never received a `Date` and the title showed the full date string. Without `xFormat`, the title now goes through that formatter again — « 3 févr. » on the time-axis demo.
- New helper `formatTooltipValue` in `themes/charts/tooltip`. Lab : a « formatted tooltip » section on the cartesian charts page, each chart with and without a format.

## [0.18.3] — 2026-09-15

**🚨 A modal mounted on demand stopped opening, and said nothing about it**

- **Reported from a consuming application** upgrading past 0.18.0 : about a dozen modals no longer opened at all. A click, and *nothing* — no exception, no log, no network trace. The modals mounted with the page and opened by a click went on working ; the ones that fell are those **mounted on demand** and opening themselves, which is the main recipe an application reaches for when a row opens its own editor or a route mounts a confirmation.
- **The cause is the mount gate `Portal` acquired in 0.18.0**, and the order React flushes effects in. On the commit that mounts the consumer, `<Portal>` renders `null` — so no `<dialog>`, and a ref still empty. React then flushes passive effects **children before parents** : the portal raises its own `mounted` flag, and only then does the parent's effect run `modalRef.current?.showModal()` on a ref that is still null. The re-render that finally mounts the dialog arrives after everyone who meant to open it, and a mount effect has `[]` for dependencies — nobody asks twice.
- **The optional call is what made it silent.** `?.` on a null ref is not an error, it is a no-op, so the failure produced not one line anywhere. That is also why it survived an upgrade unnoticed.
- **It had already claimed a victim nobody connected to it.** The popover fix shipped in the same 0.18.0 — every anchored dropdown invisible, its positioning effect reading a panel that did not exist yet — is this regression, one day earlier and on another ref. Two defects, one cause.
- **🚨 The hydration guarantee is kept, not revoked.** The 0.18.0 gate repairs a real inconsistency : a portal has no server-side form, and the hydration render has to say what the server said, or the client mounts an element where the server had sent none. What it should never have done is bill that to **every** portal on the page, when only the hydrating ones owe it.
- **`useSyncExternalStore` already knows the difference, and an effect cannot.** A flag raised from an effect answers `false` on the first render of *every* mount — it has no way to tell a hydration pass from a plain client mount. React does : it reads the *server* snapshot only while the fiber it is rendering is being hydrated, and the client snapshot otherwise. The new `hooks/useIsHydrated` is that, three lines, and `Portal` now asks it instead of an effect. So : `false` on the server and `false` again through hydration, the two renders that must agree ; **`true` on the first render of everything mounted afterwards**, with no commit spent and no frame lost.
- **A module-level flag was designed first and rejected**, and it is worth saying why. Set once from the first portal's effect, it is **global to the page**, while hydration is per root and per `<Suspense>` boundary — and under the App Router hydration is chunked. A boundary hydrating after some earlier portal has raised the flag would read `true` during its own hydration render, reintroducing the exact inconsistency 0.18.0 repaired. It also reads mutable module state during render, which concurrent rendering does not promise anything about. `useSyncExternalStore` draws the line where React draws it.
- **🚨 `useModal` carried the same silent failure, and no longer does.** `open()` returned on a missing node : an opening asked for before the modal had reached the DOM was dropped without a word. The intention is now **held and replayed** — the hook's ref setter, already the smart accessor that re-attaches its listeners on a node swap, opens the node the moment it is handed one. An opening is late at worst, never lost. `close()` called in the meantime calls it off, and `lock` is honoured at replay time rather than at request time.
- **`openOnMount` is that same intention, pre-loaded.** `useModal({ openOnMount : true })` opens whatever node it is eventually given, whenever that is, and the component holding it needs no effect and makes no call. It is `false` by default, read once on mount, and it is the right spelling for a modal whose *mounting is* the request to open it. Where a portal cannot exist at all — a modal present in the server render — it is the only spelling that works, the memorisation being what bridges the gap.
- **🚨 `Modal` was remounting its own `<dialog>`**, a variant of the same defect hiding behind a gate of its own : `portal && mounted` put a bare `<dialog>` at a position on the first commit and a `<Portal>` at that same position on the second. Two element types, one position — React unmounts the node and mounts a new one, the ref detaching and re-attaching with it, and an opening played on the first node dies with it. This one failed *with the ref attached*, which is the more deceiving of the two symptoms. `Portal` holding the gate for everyone, `Modal`'s own is gone : one element type, one mount, one ref.
- **A portalled `<Modal>` now renders nothing server-side**, where it used to emit its `<dialog>` in place, closed and invisible, before moving it. Nothing changes visually — a portal cannot run on the server, and this is the consistent form of saying so. Consumers opening such a modal imperatively from a mount effect should go through `useModal`, which waits for a node ; a raw `showModal()` on the DOM node cannot.
- **`Popover` keeps its callback ref**, and only its comment changed. It reads as a workaround for a portal that mounts late, and it is no longer only that : measuring on `isOpen` is measuring on the wrong signal in the first place — the two coincide only when the panel mounts in the commit that opens it, which hydration still breaks — and detaching the ref is what drops the stale measurement so the next opening cannot paint at the previous trigger's position.
- **🚨 The lab did not exercise the recipe anywhere**, which is the whole reason this reached a release. `showModal` appeared in no demo : every modal on the page was mounted with it and opened by a click, and the on-demand mount that opens itself — the shape consuming applications actually write — was demonstrated nowhere. `/lab/modals` now closes on **Mounted on demand, opened on mount** : four cards, each isolating one mechanism (a hand-written `Portal`, the `portal` prop, `open()` from the hook, `openOnMount`), each reporting whether the node existed when the effect ran. Written before the fix and verified failing on all four, so it is a test and not a decoration.

## [0.18.2] — 2026-09-14

**🚨 A chart tooltip could run off the page and be cut in half**

- **Reported from a consuming application**, on the point a reader looks at most : the last one of a series, the current month. Hovering it opened a bubble that crossed the right edge of the window and was truncated there.
- **The placement was never ours to begin with.** `LineChart` and its twelve neighbours build the *content* of the tooltip — `ChartTooltip`, plain HTML on DaisyUI classes — and hand it to nivo, which positions it. `@nivo/tooltip` translates its wrapper from the cursor, offsets it by the anchor (`top`, the default everywhere here : centred, fourteen pixels above the pointer) and stops there. **No clamp, no flip, no notion of an edge**, neither the window's nor the container's. Half the bubble therefore hangs to the right of the last point, and that half is outside the page.
- **Nothing in nivo's API fixes it.** The anchor is not a prop — `tooltipAnchor` exists in `@nivo/voronoi` alone and is unreachable from `<Line>` — and the one fallback the package has swaps sides according to which half of the *container* the cursor is in, which says nothing about the room the window leaves. The bubble being our own HTML is what leaves a way out : it can place itself.
- **`ChartTooltip` now goes into a `Portal` and is placed by `placeFloating`** — the same pure function `FloatingTip` already uses : the side asked for, turned round only when it has no room, then pulled back inside the window on both axes. So the bubble sits above the pointer, moves under it near the top of the screen, and never crosses an edge again. On the thirteen charts at once, `BarChart` included, and without one line changed in any of them.
- **A portal rather than a correcting transform**, because a card with `overflow-hidden` cuts a bubble just as surely as the window does, and only a portal escapes that. It is the reasoning `FloatingTip` was built on — nivo's own container clips nothing, but the card a chart is dropped into often does.
- **The placement needs the cursor, and `ChartFrame` is what knows it.** It is the one element that wraps every chart and sees the pointer travel over it, so it records the position in a **ref** — following a pointer must re-render nothing — and passes it down through a new `contexts/chartPointer`. The order is not luck : `pointermove` is dispatched before `mousemove`, and nivo listens to `mousemove`, so the position is written before nivo asks for a tooltip.
- **`float` is the way back**, `true` by default : it is a defect being repaired, and it does nothing at all while there is room. `float={false}` leaves the bubble in the flow for a `ChartTooltip` rendered outside a chart. **Without a pointer — outside a chart, or before one has been seen — the bubble stays exactly where it was rendered**, which is what it did before it could float : the fix cannot be worse than what it replaces.
- **What it costs is nivo's spring.** The bubble no longer glides from point to point ; it is simply where it belongs at every move. On a figure being read rather than watched, that is the better of the two.
- **One limit, stated rather than hidden** : a caller who passes their own `tooltip` prop bypasses `ChartTooltip` and gets nivo's placement back, untouched.

## [0.18.1] — 2026-09-14

**The three development dependencies left behind, and the one that was costing a duplicate**

- **🚨 `sharp` was installed twice** — `^0.34.5` here against the `^0.35.4` Next declares as its own optional dependency, so the tree carried 0.34.5 hoisted and 0.35.4 nested under `next`, **20 MB for two copies of the same native binary**. It only ever cost local disk, `sharp` being a development dependency a consumer never sees, but it is one build of a native module for nothing. Now `^0.35.4`, which is what Next was asking for all along, and the lockfile resolves a single `sharp@0.35.4`. The old nested directory survives on disk regardless — bun does not prune what a manifest stops naming — and goes on the next clean install.
- **`@biomejs/biome` 2.2.0 → 2.5.13, measured before being taken.** Run against this codebase, the new version reports 1994 errors and 135 warnings where the old one reported 1990 and 132, over three more files, and asks for no configuration migration. The figures are large in both columns because the formatter disagrees with this repository's spacing by design and is never applied — what matters is that the **difference** is four diagnostics, not a sweep. The pin stays exact : a linter that moves on its own turns a clean tree into a red one with no commit to blame.
- **`@types/node` 25 → 26.** Types only, and the repository is JavaScript with JSDoc — nothing is compiled from them.

**`html-react-parser` 6 — three breaking changes, none of them an API**

- **Nothing we call has moved.** The 6.0 major is `html-dom-parser` 5.1.8 → 7.0.0, `domhandler` 5.0.3 → 6.0.1, and a build target going from ES5 to ES2016. Not a function renamed, not an option dropped. The rest of the 6.x line is dependency bumps and one optional addition, `trustedTypePolicy` for CSP.
- **The surface is a single call.** `helpers/parseHtml` invokes `parse( html , options )` and nothing else, and its four callers — `Alert`, `Blockquote`, `Typography` and `getParsedElement` — pass no options at all. The `...parseOptions` passthrough stays a public affordance nobody here uses.
- **The ES2016 target is the only thing a consumer could feel**, and only one aiming at browsers older than Next's own defaults.
- **🚨 The audit predicted a deduplication and was wrong, so it is corrected here rather than left standing.** `sanitize-html` asks for `htmlparser2` `^12`, and `html-dom-parser` 8 pins `12.0.0` — the two parser stacks looked certain to merge. They did not. The hoisted `domhandler` flipped from 5.0.3 to 6.0.1, which pushed `domutils`, `dom-serializer` and the remaining `htmlparser2` 10 into nested 5.0.3 copies of their own : **`domhandler` went from two copies to five**, not to one. The whole family weighs 5 MB and holds no React context — pure parsing, no state — so nothing about it is a defect. But it was published as a reason to move, and it was not one.

**Motion 13 — a major release this library does not feel**

- **The only breaking change in 13.0 is the removal of `@emotion/is-prop-valid`**, and it bites CSS-in-JS alone : a styled `motion` component now forwards to the DOM what that validator used to filter out. There is no styled-components and no Emotion here, and the package was an *optional* peer of Motion 12 that was never installed in the first place.
- **Four symbols is the whole surface** — `motion.div`, `motion.span`, `motion.create()` and `AnimatePresence`, across thirteen files. They behave identically either side of the major. Two near-misses were checked rather than assumed : `useInView` is this repository's own hook, and every `Reorder` in the tree is an `onReorder` prop on the dnd-kit components, neither of them Motion's.
- **🚨 Two `AnimatePresence` fixes land in our favour, and one of them is the reason to move.** 13.1.1 improves compatibility with **React 19 strict mode** — this library is on React 19.3 and the dev server runs strict — and 13.0 makes nodes mark themselves safe to remove when the render propagates. Both are defects we were carrying without naming them.
- **One residue for consumers.** `Tilt`, `ScrollReveal`, `LetterReveal` and `WordReveal` take an `as` prop and hand it to `motion.create()` ; it defaults to `'div'` or `'span'`, but anyone passing a *styled* component there meets the 13.0 behaviour. The way back is `<MotionConfig isValidProp={ isPropValid }>` around the tree, or `motion.create( StyledThing )` so the styling library keeps control of forwarding.

**🚨 The library was installing a second Next and a second React into every consumer**

- **293 MB of nested tree, measured in a consuming application** (Next 16.2.11, React 19.2.4, oihana-next-ui 0.18.0) : `next` 285 MB, `react-dom` 7.9 MB, `react` 260 kB and `react-is` 32 kB, all under `node_modules/oihana-next-ui/node_modules` — for a library that must install none of them.
- **🚨 The cause is a range conflict, not a precedence between blocks.** `next`, `react` and `react-dom` were declared in **both** `dependencies` and `peerDependencies`, but the duplicate alone produces nothing : what nests a second copy is the two blocks disagreeing with what the host installed. `react` was asked as `^19.3.0` against an app on 19.2.4, and `next` was **pinned exact** (`"16.2.3"`) against an app on 16.2.11. An application that happened to sit on react 19.3.0 and next 16.2.3 would have had no nested copy at all, duplicate declarations or not. **The 293 MB is therefore not a constant** : it is the bill for version drift, and nothing was keeping it from growing.
- **The real defect was never the disk.** It is a second copy of the framework in the consumer's tree — the same class of bug as the duplicated `@nivo/core` already told here, where two copies mean two sets of React contexts that break in silence. It was harmless by the single grace of Next's aliasing : under the App Router *the React that runs is the one Next bundles*, which the 0.18.0 entry already states.
- **Except that nothing aliases `react-is`** — and the honest version of that exception is narrower than it looks. `react-is` is imported by exactly one file, `helpers/react/isElementType`, which **nothing in the library imports** : it is a public entry point and only that, like `helpers/date/parseISO` one entry below. Since the library publishes raw source, a consumer's bundler resolves it only if the application imports that helper itself. So the nested 19.3.0 was always *installed*, and *bundled* only in that one case — where it would have been a table of pure functions, without consequence.
- **🚨 Loosening the `next` peer is the load-bearing half of the fix, not a tidy-up.** Removing the three from `dependencies` while leaving `"next": "16.2.3"` exact in `peerDependencies` would have left the 285 MB exactly where they were : npm ≥ 7, pnpm and bun all auto-install peers, as this changelog notes about the nivo peers, and an app on 16.2.11 does not satisfy an exact 16.2.3. It is now **`^16.0.0`**, which is what the README already claimed and what the imported API actually needs — `Image`, `Link`, `usePathname` / `useRouter` / `useSearchParams`, `cookies()`, `revalidatePath`, `next/font/google`, nothing newer.
- **A peer floor is a minimum, not a current version.** Setting it to the latest Next would be this same bug turned round : `^16.3.5` would leave an application on 16.2.11 unsatisfied and reinstall the 285 MB through the other door. `react` and `react-dom` stay at `^19.0.0` for the reason documented in 0.18.0 — `ViewTransition` is reached through the namespace, so an earlier React degrades instead of crashing.
- **`react-is` is the odd one out and stays in `dependencies`**, loosened from `^19.3.0` to `>=19.0.0` so it deduplicates against the application's own copy (19.2.4 in the tree measured above) instead of installing a second one. It is genuinely imported and it is not a peer. The `>=` spelling is deliberate twice over : `react-is` tracks React's major, so a consumer on a later React should be met there too — and `bun update` rewrites a caret range onto the resolved version while leaving this one alone, which is what keeps a floor a floor.
- **The three go back into `devDependencies`** — peer **and** dev for a non-optional peer, which is this repository's rule and the one the charts entry caught itself breaking on `@nivo/arcs`. `daisyui`, `tailwindcss` and the `@nivo/*` were already treated that way. Without it, this repository being itself a Next application, `bun dev` and `bun build` stop working here.
- **🚨 It survived eighteen minor releases because it costs nothing here.** A library's dependency blocks only misbehave inside a *consumer's* `node_modules` — the one tree this repository never looks at, its own being correct whatever the manifest says. So `scripts/check-deps.js` now refuses two things : a package declared in both `dependencies` and `peerDependencies`, and a non-optional peer absent from `devDependencies`. It runs as `preversion` and **exits non-zero**, unlike `cache-size` : this is a contract, not housekeeping. Pointed at the manifest as it stood, it reports the six failures above.
- **`ky` was in `dependencies` and imported nowhere**, so every consumer installed it for nothing. Removed. The only `ky` left in `src` is the string `'ky-KG'` in a list of locales.
- **The README said what to depend on without saying who provides it.** A line under `bun add` now does, and the requirements block says out loud that the application must already carry them.
- **A patch is enough.** No consumer can be missing what is already its peer, and every package manager installs missing peers by itself. The nested tree only disappears after a published release and a bump on the consumer's side, most likely with `node_modules` wiped since `bun.lock` holds the resolution — **so nothing here proves this fixed**, and the lab starting is necessary, not sufficient.

**The lab moves to Next 16.3, and `cache-size` grew a blind spot the same day**

- **16.2.3 dated from April and was not even the last of its own minor line**, which ended at 16.2.12. `devDependencies` takes `^16.3.5`. **Nothing changes for consumers** : the peer is `^16.0.0` and already welcomed it.
- **16.3 enables Turbopack's filesystem cache for `next build` by default** — `next dev` has had it since 16.1. So there are two caches from now on, `.next/dev/cache/turbopack` and `.next/cache/turbopack`, and `cache-size` named neither the second nor anything outside `dev/`. It would have gone on weighing `.next` whole, reporting a total its own breakdown no longer explained, warning on nothing — and **recommending a `clean:cache` that deleted only the other folder**.
- **Measured here the day it was written : the dev cache is at 8.1 GB against a 5 GB limit.** The alarm is already ringing, and a second tree of the same nature was about to appear where nothing was looking.
- **🚨 One limit per folder, not one limit over their sum.** The two do not mean the same thing : the dev cache accumulates across weeks of sessions — that drift is what this script was written to catch — while the build cache is rewritten by every build, so an identical figure can be perfectly ordinary there. Summing them would sound the alarm on a healthy build cache and drown a dev cache going wrong, and the report has to say *which* folder to empty, since they are emptied separately. **The build limit is provisional**, borrowed from its neighbour rather than measured : that folder does not exist here yet.
- **A cache that does not exist is left out of the report entirely**, rather than printed at zero. Until Next writes the second one, the output is what it always was, to the byte.
- **`clean:cache` empties both**, and the warning prints the exact `rm -rf` for the folder at fault.

**🚨 `yyyy/mm/dd` was the one date mode that bypassed Maskito, and it showed**

- **A hand-written mask that constrained only the first digit of each segment.** `/[1-2]/` for the year, `/[0-1]/` for the month, `/[0-3]/` for the day — so **`2026/19/39` was typable**, and `parseISO` turned it into a `Date` with `new Date( year , month , day )`, which does not fail on a month 18 : it **rolls over silently to August 2027**. The `isNaN` guard saw nothing and `onDate` emitted that date as though it had been typed.
- **🚨 And the mode carried no bounds at all.** The custom branch returned `{ mask }` alone, so `min` / `max` never reached the mask's postprocessor, and `parseISO` never clamped — `yyyy/mm/dd` was the only mode where the bounds neither constrained typing nor rewrote the value. In `InputDateRange`, `minLength` / `maxLength` were lost the same way.
- **The branch was in three components** — `InputDate`, `InputDateRange` and `InputDateTimePicker` — and dates from the repository's first commit, when Maskito's own `yyyy/mm/dd` was presumably not yet there. It is now, and it was verified in the installed package's `MaskitoDateMode` before a line was deleted. `InputDateTimePicker` was the least hurt : its mask is home-made for *every* mode and clamps per segment, so only its parsing took the detour.
- **It had just become visible.** `yyyy/mm` shipped one release earlier through Maskito, leaving two ISO modes in the same field with two different answers on bounds and on validation.
- **What changes on `yyyy/mm/dd` only, all of it alignment**: the bounds constrain typing and rewrite the field ; an impossible date is refused as it is typed instead of rolling over ; segments are zero-padded ; and `InputDateRange` honours `minLength` / `maxLength` there at last.
- **The ISO demo declares bounds at last.** `/lab/inputs` had four `yyyy/mm/dd` fields and not one of them named a `min` or a `max`, so the very thing this fixes was unobservable ; « Date ISO » is now bounded 2020 → 2030.
- **`helpers/date/parseISO` stays.** Nothing in the library calls it any more, but `package.json` exports `./helpers/*`, so it is a public entry point — removing it would break an importer for no gain. 111 lines deleted, 48 written.

**`yyyy/mm` — the ISO 8601 year-month, which Maskito knew and we did not expose**

- **`2026-09` is the order the back end speaks**, and `mm/yyyy` meant turning the segments round on every round trip. `helpers/date/dateModes` gains `YYYY_MM`, and `InputMonthYearPicker` accepts it beside `mm/yyyy` and `mm/yy`.
- **Not a line of code anywhere.** The mode is not `YYYY_MM_DD`, so it takes `InputDate`'s ordinary generator path : `maskitoDate` builds the template from the mode and the separator, `parseDateString` filters out a `day` segment the mode does not have, and `segmentsToDate` defaults the day to `1` — the same first-of-the-month `mm/yyyy` produces. `formatDateForMode` and the placeholder builder follow on their own. `InputMonthYearPicker` reads no order either : it normalises with `startOf('month')` whichever side the value came from.
- **The `yyyy` mode is shown at last.** It shipped in 0.18.0 without ever reaching `/lab/inputs` ; « Short Formats » now carries it, next to the new `yyyy/mm`. The demo also drops an `InputTime` it imported and never rendered — the same defect swept out of the `@example` blocks in 0.18.0, this time in a demo.

## [0.18.0] — 2026-09-13

**`Pagination` — its page-jump panel used to cover the button that opened it**

- **🚨 The jump was the one anchored panel in the library with no `useDropdownPosition`** — a bare `useRef` and the popover's default direction. Not "it went off-screen" : `Popover` computes `top = rect.bottom + GAP` and then clamps that into the viewport, so near the bottom of a page the panel was pushed back up **over its own trigger** instead of opening above it. On `PopoverButton` the direction is computed, and it opens upward where there is no room below.
- **`aria-expanded` on the trigger.** `Pagination` was the only component already declaring `aria-haspopup="dialog"` ; the state that goes with it was missing, here as everywhere. The primitive posts both, and `type="button"`.
- **🚨 Three classes were being built at runtime** — `` `btn-${size}` ``, `` `select-${size}` `` and `` `input-${size}` ``. The scanner never sees a class assembled from a value, so these only resolved because `themes/components/{button,select,input}.js` emit the same literals elsewhere : the defect was masked, not absent. The three now go through the generators, which is where the literal maps live.
- **The open state stays in `Pagination`**, deliberately : the field's `key` resets its value on every reopening, and `applyJump` is reached from the field's Enter as well — outside the panel's own render, where the `close` handed to `panel` cannot reach. `PopoverButton` takes the anchoring and the positioning, not a panel's own logic.
- **One behaviour changes**: clicking the trigger while the panel is open now closes it. It used to do nothing, the handler only ever opening.
- The icon stays a child rather than the `icon` prop — `Button` paints that one before the content, and this one follows the label.

**`PopoverButton` — the montage every anchored panel was rewriting**

- **The position hook, the `recalculate()` before opening, the open state and the five props that carry the computed direction and placement — written once.** What is left at the call site is the button and the panel. A filter-bar trigger that took twenty lines takes four.
- **`children` is the button's content and the panel goes to `panel`**, not the other way round : it is a *button*, and `children` must mean here what it means everywhere else in the library. `panel` takes a node **or a function receiving `{ close }`** — a grid cannot dismiss what it does not know about, so closing on pick stays the caller's decision, and `close` is what makes it one line. The function runs only while the panel is open.
- **🚨 It carries the three attributes the hand-written triggers forget** : `type="button"`, so one placed in a form submits nothing ; `aria-haspopup="dialog"`, which only `Pagination` was setting ; and `aria-expanded`, which **nothing in the library was setting at all**.
- **The trigger is its own anchor**, not a wrapper around it — a button knows its own bounds. The four field pickers keep their wrapper on purpose : their anchor is the whole field, with the trigger a `join-item` inside it, so this is not theirs to use. `Pagination`'s jump button and `SchedulerMonth`'s moving anchor were left alone.
- **Not a `PeriodPickerButton`.** A `precision` prop would have brought back exactly what got a single `PeriodPicker` rejected in the first place — the type of `value` changing with a prop — and three named period buttons would have been three shells whose whole work is a format string. What was actually costly to write was never specific to periods. `/lab/dates` shows both cases, one responsive and one forced to a modal.

**`/lab/dates` — the modal regression demo was reading as an orphan**

- **It opened on a `<span className="font-semibold">`**, which is the markup this page uses for a sub-heading *inside* a section, while the other two demos open on an `<h2>`. It announced itself as a sub-block of whatever came before rather than as a section of its own — invisible while it sat second, plain once the period pickers pushed it to the bottom.
- **It was also the only demo the page had to wrap by hand**, the other two bringing their own `Container`. That exception is gone : it now carries its own, like everything else here.
- **Moved back beside what it guards.** It exercises `InputDatePicker`, `InputTimePicker` and `InputDateTimePicker` inside a `Modal` — all three shown in `DateDemo`, from which seven unrelated sections had come to separate it. The page intro says what the page holds now, too.

**`InputYearPicker` — four digits and nothing to separate**

- **The third field picker, and the one that does not speak `Date`.** `onYear` hands back a plain `number`, as the `YearPicker` it wraps does ; `onDate` sits beside it on the 1st of January for symmetry with the rest of the family, and `onDisabledYear` is the refusal `strict` raises. A year is more often an integer than a point in time, and a field that wraps a grid should speak the grid's language.
- **`helpers/date/dateModes` gained `YYYY`**, the mode Maskito already knew and we did not expose. Additive : `InputDate` accepts one mode more and nothing else changes. `maskitoDate` splits the template on `/`, finds none, and emits a clean four-digit mask ; `maskitoParseDate` defaults the month and the day to `1`, so the 1st of January falls out on its own.
- **No `mode`, no `separator`.** There is one shape a year can take, and nothing inside it to separate.
- **Only `disabledYears`.** Neither a day nor a month exists at this granularity — `disabledMonths` would only reach a year through the twelve-blocked-months derivation, which is not how someone picking a year thinks. `strict` asks `getYearReason`.
- **`components.picker.year`** carries the `clear` / `disabled` / `open` labels, fr and en. `/lab/dates` shows the field bounded to 1950 → this year, with every decade's first year greyed out.

**🚨 `StaggerList` adds no element of its own any more — and its delays are milliseconds**

- **It used to wrap every child in a `motion.div`, which is what made it unusable where it was most wanted.** In a grid the wrapper became the grid item and the real content was shut inside it ; under `subgrid` it cut the column inheritance ; and inside a `<ul>` it was simply invalid markup — the component's own example did exactly that. The `metrics` sprint had written the verdict down at the time and reimplemented the effect rather than use it.
- **Each child is cloned and carries its own delay**, instead of being wrapped in a box that carries it. The rendered DOM is the one that was written, so the `<li>` stay the list's items and the cards stay the grid's cells.
- **🚨 A child must now be an element able to take a `style`.** Text and fragments are rendered untouched, with no animation, where they used to be wrapped and animated. Half of a compromise is worse than none, and a bare string is not what a staggered list is for.
- **🚨 `delay`, `stagger` and `duration` are milliseconds** — `stagger={ 150 }` where it was `0.15`. The seconds were `motion/react`'s convention ; the rest of this library counts in milliseconds, `BarList`'s `revealStagger` included. Nothing outside the demo used this component, so the break costs nobody anything and the inconsistency ends here. Values are otherwise unchanged : 100 ms between children, 400 ms each, a 20 px rise.
- **No `motion/react` in this component any more.** The effect is two CSS transitions and an inline `transitionDelay`, which is what `metrics` has been doing since it was written — one implementation of the idea instead of two.
- **`prefers-reduced-motion` shows everything at once**, read through the same `useMedia` call `BarList` uses.

**`InputMonthYearPicker` — the field picker one granularity up**

- **The twin of `InputDatePicker`, and deliberately nothing more.** Same prop names, same handlers (`onDate`, `onDisabledDate`, `strict`, `display`, `pickerProps`), the masked `InputDate` in its `mm/yyyy` mode paired with a `MonthYearPicker` in the responsive popover. Nothing to relearn when moving from one to the other, which is the whole point of not renaming anything.
- **The value is a `Date` on the first day of the month whichever side it came from.** The mask has no day segment, so `maskitoParseDate` already returns the 1st — but it also **clamps to the bounds during the parse**, which can move the day. Snapping to the start of the month is what keeps the promise.
- **🚨 `strict` asks `getMonthReason`, never `isDayDisabled`.** A month partly inside the bounds is not blocked — its days are. Asking the day rules would refuse March because its first day falls before a `min` set mid-month, which is not what was picked.
- **`disabledDates` and `disabledWeekdays` are not accepted.** A day does not exist at this granularity, and a rule that can never block anything is worse than a missing one. `disabledMonths` and `disabledYears` are the two that remain.
- **`min` / `max` take a `Date` or a year**, normalised once for the three consumers — the mask, the rules and the grid.
- **The bounds keep `InputDatePicker`'s parsing contract, knowingly.** Maskito clamps a typed value to the nearest bound, so `strict` never sees an overflow — it only ever fires for `disabledMonths` / `disabledYears`. Reading `createMinMaxDatePostprocessor` afterwards showed the clamp is **written back into the field**, not only into the parsed value : the two agree, and the only way to hold text and value apart is to set an out-of-bounds string from outside the field (`defaultValue`, or a controlled `value`), which the mask never revisits.
- **`components.picker.monthYear`** carries the `clear` / `disabled` / `open` labels, fr and en, beside `date` and `dateRange`. `/lab/dates` shows the field, then the same field in `strict`.

**🚨 `Popover` — every dropdown had been invisible since `Portal` stopped rendering on the server**

- **The panel is portaled, and a portal renders nothing until it has mounted.** `Portal` gained a `mounted` gate so it would say on the client's first render what the server said — nothing. The consequence went unnoticed : on the commit that opens a popover the panel does not exist yet, so `Popover`'s positioning `useLayoutEffect` — keyed on `[ isOpen , asModal , anchorRef , direction , placement ]` — read an empty `panelRef`, gave up, and was never asked again. `coords` stayed `null`, and the panel's fallback style is `visibility: hidden`. The dropdown opened, held focus, closed on Escape, and could not be seen.
- **Only the dropdown.** The modal is centred by flexbox and measures nothing, which is exactly why the same trigger worked on a phone and did nothing on a desktop — the responsive display picks the modal below `md`.
- **A callback ref is what says when the node arrives**, one commit later, and it is now a dependency of the positioning effect. Detaching it also drops the measurement, so the next opening cannot paint at the previous position for a frame.
- **It reached `InputDatePicker`, `InputDateRangePicker`, `InputDateTimePicker`, `InputTimePicker`, `Pagination` and `SchedulerMonth`** — every consumer of the anchored display.

**Three pickers that select a period without ever showing a day — `YearPicker`, `MonthPicker`, `MonthYearPicker`**

- **The two grids were already written, they simply did not own anything.** `MonthsGrid` and `YearsGrid` have been the calendar's quick navigation since the start — twelve localised months, twelve years paged ±12 — but their `onPick` moved the view rather than producing a value, and neither was reachable from outside `Calendar`. The new components are those same grids given a value, so a month or a year is picked with exactly the cells the calendar already taught.
- **One component per granularity, each with a value type that cannot be misread.** `YearPicker` hands back a `number`, `MonthPicker` a month index `0`–`11` with **no year attached** (a recurring month, an anniversary, a season), and `MonthYearPicker` a `Date` on the first day of the month. A single component behind a `precision` prop was the other candidate and was dropped for the reason that would have been paid at every call site : the type of `value` would have changed with the prop.
- **🚨 In `MonthYearPicker`, only the month commits.** Clicking the year in the header opens the 12-year grid and picking one carries the picker to that year's months — the same chain `Calendar` walks, one step shorter (years → month, where the calendar goes years → month → day). A year alone is an incomplete answer to *which month*; when the year **is** the answer, `YearPicker` is the component.
- **`min` / `max` take a `Date` or a year, and a year bound covers the whole year** (`helpers/date/periodBounds`) : `max={ 2030 }` leaves December 2030 selectable rather than blocking everything after the 1st of January. As in the calendar, **only the bounds stop navigation** — a year greyed out by `disabledYears` stays reachable, otherwise the year behind it would not be.
- **The grids gained `showHeader`, `columns` and `labelFormat`, all additive.** Without a header the months grid is a bare month selector ; without `onYearClick` its year is a plain label instead of a button ; `columns={ 3 }` and `labelFormat="MMMM"` are what whole month names ask for. `Calendar` passes none of them and renders exactly as before.
- **The column count goes through `getCalendarGridClasses`**, whose map holds `grid-cols-2` / `-3` / `-4` / `-6` as whole literals — a count that is not one of those falls back to four rather than inventing a class the scanner never saw.
- **They are plain blocks, and closing on pick is the caller's decision.** A picker that dismissed itself could not be used inline, so the three have no opinion about where they live : a page, a card, or a `Popover` — dropdown on `md`+, bottom sheet below — where the caller's `onChange` is what closes it. `role="group"` with an `ariaLabel` names the grid ; a `<fieldset>` was refused on purpose, being a form control with a layout of its own.
- **`/lab/dates` shows the three inline**, with bounds, blocked periods and full month names, then the same two in a popover and in a forced modal.

**Documentation — `MenuNavigation`'s example imported four things it never used**

- **One of them was the `@assets/Logo` path left open last time**, and reading the example answered the question it had raised : there was no intent to recover. `Logo` is imported and never rendered — as are `Container`, `Jump` and `LetterReveal`. The block is a page pasted into a JSDoc without pruning its imports, and `@assets` was only the most visible symptom : there is no such folder, it is not in the published `files`, and `exports` has no entry for it.
- **Every `@example` in the repository was swept for the same defect** — 36 documentation blocks carry imports, and this was the only one. The four that a first pass flagged are deliberate : an import line that enumerates what a module exports while the body illustrates one or two of them, as `themes/enums/alignments` does with `START`. Removing those would make the examples say less, not more.

**`Calendar` — the month can slide the way the arrows point (`animate`)**

- **React 19.3's `<ViewTransition>` and `addTransitionType`, on the one navigation that has a direction.** The arrows wrap their update in `startTransition` and name the way the reader is going ; the stylesheet does the rest. Forward pushes the month out to the left and brings the next one in from the right, which is what makes a calendar read as advancing rather than blinking.
- **🚨 Off by default.** `animate` is a change of behaviour and the arrows work the same without it, so it is opted into rather than out of. Turned off, no `startTransition` is issued at all : nothing is marked as a Transition, so nothing can animate — the wrapper is a plain `Fragment`.
- **🚨 One stable region with `update`, not a wrapper per month.** The obvious shape — `<ViewTransition enter exit>` around each keyed `MonthGrid`, since a month change already unmounts one and mounts the next — **animates nothing at all**. Instrumenting `document.startViewTransition` in the browser showed the transition starting with the right type and **no element tagged** : React does not name a `<ViewTransition>` that comes and goes at a list position. What it animates is a region that *stays* while its content changes, which is what `update` is for. Everything downstream of that mistake looked like a CSS problem and was not.
- **🚨 The two months must not share the screen.** Both snapshots are stacked in the same box, so a short travel makes them read as one double-exposed month rather than as a movement. The old one leaves first (130 ms) and the new one waits for it — `both` holds the opening keyframe through the delay, so nothing is ever painted twice — and the travel is 40% of the width rather than a couple of rem. The group clips, so the journey stays inside the calendar.
- **The quick month and year pickers stay out of it**, deliberately. Jumping to March 2031 from a grid of years is not a step forward or back, and sliding it one way or the other would say something untrue.
- **🚨 Reached through the namespace, so an older React degrades instead of throwing.** `ViewTransition` landed in 19.3 and this library's peer range is `^19.0.0` — a *named* import of what a module does not export is `undefined`, and rendering `<undefined>` throws. `helpers/react/viewTransition` hands back a pass-through component instead, which is also what receives and ignores the props a `Fragment` would have warned about. No peer bump : in a Next App Router application the React that runs is the one Next bundles, and Next 16.2 ships a 19.3 canary whatever `package.json` declares.
- **`prefers-reduced-motion` fades rather than travels** — the change is still seen, the journey is not. The rule is scoped to this component's two classes : a page's own view transitions are none of our business.
- **The CSS ships with the component** (`dates/styles/calendar-transition.css`), as the spinners' does. React writes the name from `update` into the element's `view-transition-class`, so each side is selected through `*.<name>` on the pseudo-elements.
- **`/lab/dates` shows the two side by side** — same calendar, one prop apart.

**`contexts/themes` — the theme is read from a store, not held beside one**

- **🚨 `resolvedIsDark` had two ways of contradicting the server, and only one of them was the obvious one.** `react-use`'s `useLocalStorage` initialises with `useState( () => localStorage.getItem( key ) )`, so the stored theme was read **during the first client render** ; and `usePrefersDark` did the same with `window.matchMedia`. The server rendered `null` and `false`, the browser rendered the truth, and anything a consumer rendered from `isDark` was a hydration mismatch. Fixing the storage half alone would have left the whole defect standing for anyone whose system is in dark mode.
- **Both are `useSyncExternalStore` now, which is the API built for exactly this** : `getServerSnapshot` answers the hydration render, React reads the browser once hydration is over and re-renders if it disagrees. No mismatch, no correcting Effect, no state duplicated beside the source of truth.
- **The pattern was already in the house** — `hooks/useDisplayPreference` has worked this way since it was written, over the same `readStorage` / `writeStorage` / `subscribeStorage` helpers. The theme provider was the last place still reading storage at first render.
- **Nothing stored changes, which is what makes this safe to ship.** `readStorage` parses JSON and `writeStorage` serialises it, exactly as `react-use` did — an existing `theme` value keeps being read, and the inline blocking script's own `JSON.parse` is untouched. Nor is there anything to migrate for a visitor who never toggled : `react-use` wrote its initial value only when that value was truthy, and here it was `null`.
- **🚨 `toggleIsDark` writes with `{ cookie : false }`.** `writeStorage` sets a cookie by default and `useLocalStorage` never did — turning it on would have sent a theme cookie with every request to the domain, to be read by nobody. The day a consumer needs an `isDark` the server can get right, the cookie plus a `defaultIsDark` prop is the way in, and it is a piece of work of its own.
- **`usePrefersColorScheme` was fixed with its twin.** Same defect to the line, no consumer in this repository — but it is exported, so leaving the bug in one of two identical hooks was not an option. Its guard for browsers without `MediaQueryList.addEventListener` went with the rewrite : that is Safari 13 and older.
- One `react-use` import fewer. The dependency stays — `useMedia` alone is in twelve charts.

**`contexts/fullscreen` — the provider asks the browser in the click, and reads the answer off the document**

- **`react-use`'s `useFullscreen` is gone, replaced by React 19.3's `onFullscreenChange`.** The dependency drove the request from a *layout effect* : a state flipped, a render happened, and only then did `screenfull.request()` go out. The Fullscreen API grants a request while the user gesture is still active — so that worked by arriving just early enough, not by right. `requestFullscreen()` now leaves from the click handler itself.
- **🚨 One source of truth instead of two.** The provider used to hold a `show` flag beside `document.fullscreenElement` and glue them back together through an `onClose` callback. `isFullscreen` is now derived from the document on every change event, so leaving fullscreen by any route reports itself — the Escape key included, which needed no code at all.
- **A refused request no longer throws into the void.** `screenfull.request()` returns a promise and `react-use` wrapped it in a `try/catch`, which cannot catch a rejection : a browser saying no produced an unhandled rejection in the console. The rejection is caught, and the state is left alone — nothing was set, so nothing has to be undone.
- **🚨 Safari below 16.4 loses fullscreen, deliberately.** `screenfull` normalised the `webkit`-prefixed names ; React registers `fullscreenchange` unprefixed and nothing else — unlike `animationend` and `transitionend`, which it does vendor-prefix. Safari has shipped the standard API since March 2023, and this repository already requires MapLibre 5, Tailwind 4 and DaisyUI 5. iOS Safari, which has no element fullscreen at any version, is guarded rather than left to throw : the toggle returns instead of calling a method that is not there, exactly as it behaved before.
- **The context value is untouched** — `{ isFullscreen , toggleFullscreen }`, same names, same meaning. `FullscreenButton` and `Navbar`, its two consumers, did not change a line.
- `react-use` stays installed : `useMedia` alone is in twelve charts.

**🚨 `reactCompiler` compiles the client only, and the two JSX transforms disagree about whitespace**

- **`/lab/tooltips` hydrated with a mismatch on a sentence of static prose** — the kind of thing that cannot come from application logic. Both compiled artefacts, pulled from the running dev server and both rebuilt that morning, say why : the client chunk carries the React Compiler's temporaries and the string `" lines the bubble up with…"`, the server chunk carries neither and the string `"lines the bubble up with…"`. `reactCompiler: true` applies to the client bundle ; the server bundle goes through SWC alone. Where a text child begins on the same line as an element that opened its own line, the two do not agree on its leading space.
- **One string in the whole page, not a systemic defect.** Every literal in both chunks was extracted and compared : 164 client-side, 137 server-side, exactly one differing. `{' '}` on both sides of the element settles it — an explicit child is a child neither transform can trim.
- **The same edit fixes a defect that was on screen the whole time** : a line break before an inline element eats the space in front of it, so `whose right edge<code>align="end"</code>` had been rendering glued, identically on both sides, since August.
- **It surfaced only once `Portal` stopped crashing.** The page had never hydrated, so its mismatch had never been reached — one defect was standing in front of the other.

**`Portal` — it meant to guard against the server and did not**

- **🚨 Rendering a `<Portal>` server-side threw `document is not defined`.** The line read `containerRef?.current ?? document?.body`, and optional chaining guards a *null value*, never an **undeclared global** : with no `document` in scope the reference throws before the operator is reached. The intent was already right — the `if ( !container ) return children` underneath renders in place when there is no target — it simply never ran.
- **Found from a crash on `/lab/tooltips`.** The library's four portal call sites are all gated behind client state — `isOpen`, `mounted`, `shown`, `open && coords` — except one path : `<Tooltip float open>` makes `FloatingTip`'s `shown` true from the first server render, so the portal went out under Node. A failed SSR then falls back to rendering the page on the client, which is what put React face to face with the root layout's `<script>` tag and produced the second error of the pair.
- **🚨 A portal has no server-side form, and saying so on the server alone is not enough.** The `if ( !container ) return children` sitting underneath looked like the right fallback and is not : rendering the children *in place* puts them where the client is about to move them away from. But returning nothing server-side still leaves the **hydration** render free to portal immediately, which is the same disagreement one step later — the client mounting a `role="tooltip"` element where the server sent none.
- **So the target is only reached once mounted**, which is the pattern `Modal` has carried from the start and which is now where it belongs — in `Portal` itself, for everything that portals. Server, hydration render : nothing. Then the Effect runs and the content goes where it goes. It costs one frame for the only case that renders a portal from the first paint — a tooltip held open — and nothing at all for the four that wait on a click.
- **The in-place branch stays for the one case it does answer** : a `containerRef` whose node is not attached yet.

**`contexts` — the ten context modules say they are client modules, which React 19.3 now asks of them**

- **The ten providers and twenty-three of the twenty-four hooks already carried `'use client'` ; the `context.js` files did not.** `createContext` cannot run in a Server Component, so importing one of them from a server file has always failed — the directive is what turns that runtime failure into a proper client boundary. `components/maps/context.js` had it from its first commit ; the other ten are now aligned with it.
- **This is what React 19.3's direct Context rendering asks for.** A Server Component may now render `<SomeContext value={…}>` itself, with no Provider component in between — but only if the module calling `createContext` is a client module. Without the directive the pattern is simply unavailable to an application built on this library.
- **🚨 The prerequisite is in place ; the value shapes are not.** Every one of the ten contexts carries at least one function in its value — `setConfig`, `setLang`, `getLocale`, `toggleFullscreen`, `toggleSelected` — and a value rendered from a Server Component crosses the RSC boundary, where functions cannot be serialized. So nothing can be fed from a server layout *today*, whatever the directive says. Splitting the data half from the actions half is a piece of work of its own, and it is not this one.
- **`contexts/themes/useThemeColor.js` gained the same directive**, unrelated to any of the above : it calls `useEffect` and was the only hook under `contexts/` without it.

**Dependencies — React 19.3 and DaisyUI 5.7.37, and what they hand over for nothing**

- **React, React DOM and `react-is` 19.2.8 → 19.3.0** ; **DaisyUI 5.7.4 → 5.7.37** ; `@vis.gl/react-maplibre` 8.1.3, `terra-draw` 1.33.0, `supercluster` 9.1.0, `@maskito/*` 5.4.0, `dayjs` 1.11.23, `sanitize-html` 2.17.7, `@types/node` 25.9.6. Thirty-three DaisyUI patch releases in one step, and nothing in the library had to move for them.
- **`resize` updates are batched until the next frame now**, which two components get for free : `FloatingTip` and `InputAddressSearch` both *follow* an anchor, recomputing a position on every event of a drag-resize, and now recompute once per frame instead. `Popover` and `useHoverIntent` also listen for `resize`, and gain nothing — they *dismiss*, which is one state change after which the listener is gone. Worth knowing before anyone reaches for a hand-rolled `requestAnimationFrame` in those effects : React does it.
- **This reaches plain `window` listeners, not only React's synthetic events** — the priority of an update is taken from the native event being dispatched when `setState` is called, whatever path the handler came through.
- **Strict Mode now double-invokes Effects during hydration**, which was the one change in this release able to surface a defect rather than fix one. Checked, and there is nothing : `maps/Map.jsx` holds no Effect at all — the engine's mount and unmount belong to `@vis.gl/react-maplibre` — and the five `maps` components that do have Effects are gated behind the map instance, published on `load`, or behind a click. None of them runs in the hydration mount, which is the only window the change touches.

**Documentation — eight `@example` imports that could not resolve**

- **Three of them named a folder, and there are no `index.js` files under `contexts/`.** `oihana-next-ui/contexts/fullscreen` and `oihana-next-ui/contexts/application` are directories ; the paths now name the file, as the README and every wiki page already do. Two of the three also destructured a default export.
- **One named a file that does not exist** — `contexts/themes/script`, in the `ThemesProvider` prerequisites, twelve lines under a correct mention of the same module. It is `getThemeScript`.
- **🚨 One was a casing mistake, which is the kind that only breaks on someone else's machine.** `DisplayDropDown` documented itself as `components/dropdowns/DisplayDropDown` where the folder is `dropDowns` : silently fine on a case-insensitive macOS volume, a `Module not found` on a Linux CI.
- **Three under `themes/` named a folder they had been moved out of** — `themes/opacities` for `themes/colors/opacities`, and `themes/enums/…` for `modifiers` and `pseudoClasses`, which live under `themes/helpers/`.
- **All of them were found by sweeping every `oihana-next-ui/…` string in `src/`, `wiki/` and the README against the disk, case included** — which is the only way this class of mistake surfaces, none of it being reachable by a linter. One is knowingly left : `MenuNavigation`'s example imports a logo from `oihana-next-ui/@assets/Logo`, and there is no `@assets` in the package — what it should name depends on what the example meant to show.

## [0.17.0] — 2026-09-01

**`maps` — a collection of places, and the grouping that makes it readable**

- **`MapMarkers` takes the payloads, not the points.** It calls `fromSchema` itself, so a page hands over what its API returned and nothing in between converts anything. What cannot be placed is dropped, silently and deliberately : one address a geocoder never resolved should not cost the other two hundred their map.
- **`markerProps` is how a marker learns what it is** — it receives the source object and returns props merged into the `MapMarker`. The component stays `items`-driven, as everywhere else in this library, while the mapping from a business type to a colour stays in the application, which is the only place that knows it.
- **Clustering is off by default.** It changes *where the points appear*, and that is not a decision a component should take on a caller's behalf. The demo's own toggle is the argument : the same two hundred sites read completely differently with it on.
- **🚨 `supercluster` rather than the engine's own clustering, and the reason is testability.** MapLibre can cluster a GeoJSON source — it embeds this very algorithm — but reading the result back means `querySourceFeatures`, which only returns what is already in rendered tiles : the answer depends on the state of the renderer, needs a layer (even an invisible one) for the tiles to load at all, and cannot be exercised outside a browser. Called directly, in plain JavaScript, the same algorithm is deterministic and answers before anything is drawn. That is what keeps the bubbles DOM elements styled from the theme instead of a paint spec. A third optional peer, at 3 kB gzipped.
- **`Map` now publishes its instance through a context of our own.** The engine has one and does not export it, and its public `useMap` only answers under a `MapProvider` the consumer would have to mount — which would be a leak : `<Map><MapMarkers/></Map>` has to be enough. Everything that needs to *move* the map reads it from one place, and the geolocation control and the picker will read the same one. **The hook does not reach for it** : `MapMarkers` reads the context and passes the instance in, because a hook depending on a component is a direction nothing else in `hooks/` takes, and because grouping should not require being inside a map to happen.
- **The viewport is read, never driven.** The map stays uncontrolled ; the cluster hook subscribes to `moveend` and asks where it currently is. The instance is published on `load` rather than on mount, which costs one paint before the first bubbles appear and buys a map that is actually ready to be moved.
- **A bubble is a real button, and its name says what it does.** « 24 sites, zoom in » rather than a circle with a number, which means nothing to a screen reader. Past a thousand it prints `1k+` : nobody reads `1 248` off a 56-pixel circle, and the bubble would have to grow to hold it.
- **Three bubble sizes, not a computed diameter.** A size built from a count never appears in the source and Tailwind only ships what it can read — and three steps is as much as the eye reads reliably anyway. A radius tracking the count exactly would say « slightly more » where the reader only needs « more ».
- **`render="layer"` is deliberately not here.** It had been announced as this lot's escape hatch ; preparing it showed it is a second piece of work, not an option. A vector layer is styled in the engine's paint spec, so the theme tokens would have to be read at runtime and re-injected on every theme change — the exact trap the scheduler already paid for. Building it with no dataset that needs it would be speculative, and the question of a switching threshold disappears with it : there is no threshold while there is one path.


**`MapMarkers` — the bubbles can be graded, not only sized**

- **`clusterPalette` colours a cluster by how much it holds**, through the same `usePalette` the charts and the scheduler already use — in its **sequential** mode, which builds a ramp where more reads as stronger rather than a set of mutually distinguishable hues. Categorical colours would be exactly wrong here : the levels are ordered.
- **As many colours as there are size steps, from one figure.** `CLUSTER_STEPS` is the length of the size table, and `getMapClusterStep` is what both the diameter and the colour ask. The two cues cannot drift apart, so a bigger bubble is never a paler one — which is the failure that makes a graded scale worse than no scale at all.
- **🚨 A ramp returns hex values, and a hex has no `-content` to lean on.** So the fill goes inline and the text colour is computed against it by contrast — `readableOn`, new in `helpers/colors`, picking black or white by whichever wins the ratio. Black or white rather than a tinted shade : those two are what actually maximise contrast against an arbitrary hue, and a mid-tone chosen to look refined is a mid-tone that fails somewhere in the ramp.
- **`getMapClusterClassNames` accepts `color : null`**, which is what stops it emitting a token class over the inline fill. A Tailwind utility beats an inline style, so leaving the token in place would have painted every bubble the same colour while the ramp was computed and thrown away — the kind of defect that looks like the feature simply not working.
- **`clusterColor` is untouched and still the default.** One token for every bubble, `primary`, and nothing changes unless a palette is asked for.

**🚨 A spread point was leaking into the DOM, and had been since the first lot**

- **`<Map { ...fromSchema( place ) } />` is the advertised shape**, and the price of it is that everything the point carries besides its two coordinates arrives in the rest object : `elevation` and `source` from the adapter, `accuracy`, `heading`, `speed` and five more from a browser fix. They were being spread onto the frame's `<section>`.
- **It had been silent for two lots.** React complains out loud about a camel-cased attribute — `altitudeAccuracy`, which is what surfaced it — and says *nothing at all* about a lower-cased one. So every map drawn from an adapted place has been shipping `elevation="20"` in its markup since the first commit, with no warning anywhere.
- **The components absorb the point's fields now**, `Map` and `MapMarker` both, through one shared list in `helpers/geo/pointFields`. One list rather than two destructuring signatures, because the two must not drift : adding a field to a point shape and forgetting one of the components would put it straight back in the DOM.
- **`latitude` and `longitude` are deliberately not in that list.** A component reading a point destructures those itself, and filtering them here would only hide a component that forgot to.

**A bubble on the map, and a search field the map carries**

- **`MapPopup` is anchored to coordinates, not to an element**, which is the whole difference with `Popover` : during a pan the marker moves continuously, and only the engine can keep a bubble glued to its ground. It answers *what is this point* ; a modal answers *let us work on this record*, and that already worked — `onClick` has been on `MapMarker`, `MapCluster` and a route's stops since their own lots.
- **Anything goes inside it.** The engine's padding is removed so the content decides its own, which is what lets a `Card` sit in a bubble without a frame inside a frame. `anchor`, `offset`, `maxWidth`, `closeOnClick`, `closeOnMove` and two class props cover the rest, and the close cross is the one `Modal` and `Popover` use rather than a third that looks almost like them.
- **🚨 Theming it needs `!`, against the habit of this codebase.** The rule everywhere else is that a Tailwind utility beats DaisyUI — true because DaisyUI nests its rules inside `@layer utilities`, where unlayered content wins. **MapLibre's stylesheet is not layered at all**, so its declarations beat *every* layer whatever the specificity, and an ordinary utility loses : the popup would stay white on a dark theme. Every class in `getMapPopupClassNames` carries the important modifier for that reason, and it is the first place in this project where the rule runs the other way.
- **The tip is eight classes, not one.** MapLibre colours the little triangle by setting a single border side per anchor — bottom when the bubble hangs below the point, top when it sits above, and so on. Each has to be answered on its own side ; setting all four would draw a square.
- **`MapSearch` is the lot 5 field in the lot 3 control**, and nothing more. The geocoder stays injected, so the same component searches addresses at a service or **your own records** — both answer `Place` objects, and choosing which is not the library's business. That was the most interesting part of the idea and it cost nothing.
- **🚨 Two shapes, because the frame clips.** `MapFrame` is `overflow-hidden`, so on a short map the suggestion list is cut off at the bottom edge — five suggestions do not fit under 320 pixels. `inline` suits a wide map ; `modal` opens its dialog in the browser's top layer, which no `overflow` can reach, and is what a short map or a phone needs. The demo puts a wide one and a deliberately short one side by side so the constraint is visible rather than asserted.

**Drawing zones — the modes are the vocabulary**

- **🚨 Three modes, and they are exactly the three `GeoShape` members** : polygon, rectangle, circle, plus a select mode to edit and delete. Terra Draw ships a dozen — freehand, sector, sensor, line, marker — and offering them would let someone spend ten minutes on a shape that saving would lose. A drawing tool whose modes exceed what the store can hold is a trap with a nice toolbar.
- **🚨 A drawn circle goes back as a circle.** This was the one thing worth checking before promising anything, since a drawing library speaks GeoJSON and a circle is a polygon of many sides. Terra Draw records `properties.mode` on every feature and its circle mode keeps `radiusKilometers` — so the intent survives : centre plus radius, not sixty-four numbers nobody can edit. The centre is recovered as the mean of the ring and comes back exact to float epsilon, measured rather than hoped.
- **The convention matched one we had already arrived at.** `parseGeoShape` records `properties.shape` for the same reason, independently. The two meet cleanly, which is what makes the round trip whole rather than one-directional.
- **`onChange` emits `GeoShape`, not GeoJSON.** That is what the back office stores, and `parseGeoShape` converts the other way whenever a caller wants. The reverse would put the axis inversion in every application instead of in one file.
- **`defaultValue` seeds and does not control**, and it is read through a ref rather than a dependency the linter has to be argued out of. A drawing surface holds work in progress : pushing a value into it mid-gesture would take the shape out from under the hand drawing it.
- **A shape still being drawn is not a result.** The snapshot is filtered on Terra Draw's own `currentlyDrawing` flag, without which a parent would receive a half-finished polygon per vertex.
- **Both packages load on mount, not at import.** They are optional peers and the dynamic import keeps a page that never draws from paying for either.
- **The toolbar labels went to a locale bundle** — `components.map.draw`. They were hardcoded French in a library component, which is the same defect this project has corrected before, caught here before it shipped.
- **No undo/redo**, although Terra Draw offers it : it needs its own controls, its keyboard shortcuts and a decision on scope — the session or the mode. Worth seeing before writing.

**Zones — areas read from their shapes, and written back**

- **`MapZone` is small because the two lots before it did the work** : `parseGeoShape` has converted `GeoShape` members since the first commit, and `MapGeoJSON` has filled polygons since yesterday. What is left is the one case neither covered.
- **🚨 A circle has no inside, so it becomes a polygon.** `GeoShape.circle` is a centre and a radius, and `parseGeoShape` keeps it that way — faithful to schema.org and impossible to fill. `toCirclePolygon` approximates it in *real coordinates*, so it grows with the zoom and survives a rotation or a tilt ; a disc sized in pixels, as the geolocation accuracy circle is, would do neither.
- **The approximation is measured, not asserted.** Against haversine distances : 0.11 % at 1.5 km, 0.06 % at 50 km, 0.23 % at 100 km, and 0.08 % at 5 km on latitude 68 — so the error grows with the radius, not with the distance from the equator, which the cosine already handles. Two metres on a two-kilometre delivery radius. Past a few hundred kilometres a geodesic library is the right tool, and the JSDoc says so rather than pretending otherwise.
- **🚨 `toGeoShape` is the way back, and it ships now rather than with the drawing lot.** Without it a zone could be displayed and never saved, and the inversion between schema.org's `latitude longitude` text and GeoJSON's `[ longitude , latitude ]` would run in one direction only. It lives in `parseGeoShape`'s own file so the two halves are read side by side — anywhere else, one could be corrected without the other.
- **A round trip returns the same member, and the same values — not the same text.** The shape that was read is recorded in `properties.shape`, so a box comes back a box rather than the polygon it was drawn as. Float noise is trimmed to twelve significant digits, the figure `MetricScale` settled on, so `2.32` does not return as `2.3200000000000003`. But **trailing zeros do not survive** : `48.900` comes back `48.9`, because once the text is a number the two *are* the same number and nothing says how many decimals to write. A store detecting changes by comparing strings will therefore see an untouched shape as modified — compare numbers, or compare against what a round trip produces.
- **A `MultiPolygon` is a known gap**, written down rather than discovered later : `MapGeoJSON` filters its fill on `Polygon`, so a multi would be outlined and not filled.
- **The drawing half is a lot of its own.** `terra-draw` and its MapLibre adapter are two more optional peers, an editing state machine and an ergonomic decision per mode. Shipping the display first is what lets the format be checked before anything writes it.

**Routes — and the layer path the earlier lots kept deferring**

- **🚨 The vector-layer problem turned out to have been solved for a year.** It had been deferred twice on the grounds that a layer is styled in the engine's paint spec, out of Tailwind's reach, so theme tokens would have to be read at runtime and re-injected on every theme change. That mechanism is `useThemes().colors` — the theme's colours extracted from the CSS variables — and it is what `usePalette` has fed the charts from the start. A layer reads the token through it, the theme changes, the layer repaints. Nothing had to be invented.
- **`MapGeoJSON` is the primitive**, and routes are its first passenger — the same order as `MapControl` before it. Zones will sit on it in the next lot, and `render="layer"` for markers has a place to go the day a dataset asks for it.
- **`MapRoute` draws a geometry and never computes an itinerary.** Given one it draws the road, solid ; given none it joins the stops with straight **dashed** segments, the dashes saying *this is an order of passage, not a road*. A solid line there would be a lie about a path nobody computed, and the toggle in the demo puts the two side by side.
- **The order comes from the data, through an accessor rather than a guess.** `helpers/geo/fromRoute` reads `position` off the stop and takes an accessor for a payload that nests it — because `DeliveryRouteAssignment` carries the rank but *not* the place it applies to : the address holds the assignment, not the reverse. Inventing a property name here would work until the first API that nests it differently.
- **A colour carried by the data reaches everything.** A `DeliveryRouteTerm` composes `HasColor`, so its hex goes to the line and to the markers alike — `MapMarker` gaining the `background` prop `MapCluster` already had, painting inline and computing its text by contrast. A theme token still takes the class path ; the component tells them apart by membership in the token list rather than by sniffing at the string.
- **`fit` brings the map to the whole route**, because a route almost always overflows the opening view — the lesson the address search taught, applied before it could be reported again. Only one route per map should carry it : two would fight over the view, and the demo says so where it puts two on one map.
- **No direction arrows.** They need a symbol layer with `symbol-placement`, an embedded icon and a size that survives zoom — and the numbered stops already say which way round it goes.

**Searching for an address, without the library choosing a provider**

- **`InputAddressSearch` takes a `geocode` function and nothing else.** Which provider, in which country, under which terms is an application's decision — the component never imports one. The contract is `( query , { signal } ) => Promise<Place[]>`, schema.org objects, so `fromSchema` reads the answer with no translation and a selection hands back the whole address rather than only its point.
- **🚨 The abort signal is part of the contract, not an optimisation.** Without it a slow first request lands after a fast second one and the list shows results for what was being typed two words ago. Every superseded request is cancelled, which is the only arrangement that *cannot* show a stale answer — filtering late responses by comparing queries only narrows the window.
- **One provider is shipped, as an adapter nothing imports on its own** : `helpers/geo/adapters/ban`, thirty lines against `api-adresse.data.gouv.fr` — free, no key, no account, and better on French addresses than any international service. Useless outside France, which is exactly why it is an adapter and not a default. Writing it once here beats writing it again in every application.
- **🚨 The BAN answers GeoJSON**, so its coordinates arrive as `[ longitude , latitude ]`. That inversion is one line of the adapter and it is the only line that matters : read in the wrong order, every French address lands in the Indian Ocean. It joins `parseGeoShape` as the second and last place in the library that touches an axis order.
- **It is a real combobox, and the library had none.** `aria-expanded`, `aria-controls`, `aria-activedescendant`, arrow keys that wrap both ways, Enter for the highlighted one, Escape to close, and focus that never leaves the field. The options are deliberately **not** focusable — that is what the activedescendant pattern *is*, and the linter's objection to it is suppressed with that reason rather than obeyed.
- **It builds on `Input`, not on `InputSearch`.** That one owns the Enter key for its own search, and a combobox needs Enter to mean « take the highlighted suggestion » : building on it would have fired a search on every selection. The debounce it also brings is one hook away.
- **`InputGeoPoint` grows a search field when given a `geocode`**, and that is what makes it usable in a form at all — nobody knows their coordinates, they know their address. Type, take a suggestion, then drag the marker because the geocoder landed in the middle of the street. Without a `geocode`, nothing changes.
- **🚨 The map now follows a value it did not cause.** The previous lot had said, flatly, that the map does not chase its value — right for a drag, where pulling the ground from under the hand doing the dragging is unusable, and wrong for everything else. Choosing an address in Amiens while the map showed Paris dropped the marker off-screen and looked like nothing had happened. `MapPicker` remembers what its own drag last emitted and flies to anything else, `flyTo` rather than `easeTo` because an address can be a hundred kilometres away and panning across at ground level reads as a glitch. The comparison is by value, not by identity : a host is free to clone the point on its way through a reducer.
- **Four states, not one** : idle, searching, no results, and the geocoder failed. A field that goes quiet when a service is down teaches people to retype the same address.
- **No reverse geocoding.** Dragging the marker does not update an address — it is a second call, a second state and a second contract, and it deserves its own lot rather than a corner of this one.

**Editing a position, from either end**

- **`InputGeoPoint` is the whole control** — two masked fields and a draggable marker, all writing the same `{ latitude , longitude }`, each following the other. It sits in `components/maps` rather than `components/inputs` although it is a form control : it carries the map engine with it, and the inputs folder has no dependency and must keep none.
- **`InputCoordinate` is the same field without a map**, one axis, in `components/inputs`. The bounds come from the axis — a latitude past ±90 does not exist, a longitude past ±180 has wrapped round the world — so they are not a setting.
- **🚨 The field only lets go of what it holds when it loses focus.** `48.8` is not yet a latitude : a marker jumping at every keystroke would be unusable, and reformatting mid-word makes the field impossible to type in. The display and the model are two values that meet on blur — which is the arrangement `InputCurrency` had already arrived at, and reusing it was cheaper and better than inventing a second one.
- **🚨 Display rounds, storage does not.** Six decimals is about eleven centimetres, finer than any address needs — but rounding on the way *in*, then showing that figure, then writing it back walks the point a little further on every round trip. `MapPicker` keeps what the engine gave it ; only the field rounds. The demo puts the two side by side so the difference is visible rather than asserted.
- **A half-filled point draws nothing.** `{ latitude : 48.85 }` alone would open the map on the Gulf of Guinea — a real place, and not the one meant — so the marker waits until both halves are there and the map stays where it was.
- **Dragging only, never a click on the map.** Setting the point wherever the map is clicked reads as a convenience until the first time someone taps to dismiss something and silently moves a customer's address. A drag is a deliberate gesture on a deliberate object.
- **Masked rather than a native number field**, which gets three things wrong in three ways : a thousand separator that stops the value parsing, a precision it will not hold, and a sign it handles differently per browser. `@maskito` was already a dependency.
- **A fourth page in the `Cartes` group**, `/lab/mapsPicker`, and two labels added to the `components.input` bundle — the first visible copy in it, everything else there being an accessible name.

**Geolocation — two answers, because there are two questions**

- **`useGeolocation` is ours and lives outside `components/maps`**, because an address form wanting a « locate me » button has the same need and nothing to draw. It follows `useMediaPermission`'s shape — `permissionState`, `isGranted`, `isDenied`, `isLoading`, `request` — so the two read the same way, and adds `position`, `error`, `stop` and `watching`.
- **The position comes back flat, `latitude` and `longitude`** — the same names `fromSchema` returns, so a fix spreads straight into a `Map` or a `MapMarker` with nothing in between. The demo shows exactly that, and it is the third component in a row to get it for free.
- **🚨 Nothing happens until you ask.** Mounting reads the *permission state*, which does not prompt ; the browser dialog only appears on `request()`. A hook that asked on mount would put a permission prompt in front of anyone who merely loaded a page — the one behaviour that teaches people to click *block* and never revisit it.
- **A refusal is a state, not an error to swallow** : `isDenied`, with an `error.kind` of `refused`, `unavailable`, `timeout` or `unsupported`. The demo gives each one a sentence, because a button that silently does nothing when pressed is the worst of the outcomes. The permission query does not fire on a refusal in every browser, so the error handler sets the state itself rather than leaving a caller to know that.
- **🚨 The map's control is ours, after the engine's proved impossible to fire.** The plan said to wrap MapLibre's `GeolocateControl` rather than reimplement its accuracy circle and tracking. Mounted, it rendered an enabled button carrying every attribute its own setup function writes — including the one written on the same line as the click listener — and neither a human click nor a programmatic one produced any state change. Four rounds of bisection through the minified source ruled out the disabled path, the module-level support cache and a duplicated button, and left two facts that cannot both be true under any reading of that code. So it was dropped rather than understood.
- **`MapGeolocate` is a `Button` in a `MapControl`, on `useGeolocation`.** It takes the theme, its behaviour is ours to change, and a future control sits beside it. That is worth more than a borrowed control we cannot open — which is also the argument that had been made *against* writing it, and it did not survive contact.
- **Two states rather than five.** Idle and locating, with `track` turning the button into a toggle. What is deliberately missing is the engine's third state — the watch running while the user has dragged the map away, so the button changes shape and one press re-locks. It costs two more appearances and is understood by nobody who sees it.
- **🚨 The accuracy circle needed no vector layer**, contrary to what the plan claimed when it deferred it. MapLibre draws it as a plain element and resizes it on every scale change : project the centre, step a hundred pixels east, ask how far that is in metres, divide. Four lines. The deferral was based on a wrong reading, so the circle ships in this lot — a translucent disc in the theme's colours, on by default, because a bare dot on a five-kilometre desktop fix reads as a certainty.
- **`MapControl` is the primitive underneath**, and geolocation is only its first passenger. Four corners, `top-left` by default since the engine holds the top-right, and `bottom-right` pushed up because the source credit lives there. It wraps its children exactly, so the map stays draggable everywhere it does not cover.
- **`helpers/permissions` finally has its `geolocation` entry**, which was the one name missing from a list that already knew about the accelerometer.

**Lab — the maps get their own group, before the page becomes unreadable**

- **Three pages under a `Cartes` group** rather than one entry under *Display* : `/lab/maps` for the map and its frame, `/lab/mapsMarkers` for markers and clusters, `/lab/mapsModel` for the adapter. The single page was already carrying two halves with nothing in common — maps, and an adapter that draws none — and this lot added a third.
- **The precedent decided it** : `charts` has four pages under its own group, `scheduler` six. A lone entry suits a component ; maps are a family of nine lots, and moving them now costs a wiring change, later a habit.
- **`mapsModel` mirrors `schedulerModel`**, which carries exactly the same thing for the other family — the vocabulary and the adapter that reads it. The parallel is deliberate.
- **`/lab/maps` stays a valid URL**, so nothing anyone bookmarked breaks.
- **The palette label was the wrong size and wrapped over three lines** — its wrapper was missing daisyUI's `label` class, without which `label-text` is not styled at all and falls back to the base size. Its neighbour had it, which is what made the difference visible.
- **The demo crowd is generated from a seeded sequence**, not `Math.random` : the server and the client have to lay out the same two hundred and forty points. They gather around three centres rather than spreading evenly, because an even scatter clusters into a uniform grid — which shows the mechanism and hides what it is for.

**`helpers/geo` — the adapter, written before the first map**

- **Four functions, no dependency at all**, so they can be read, checked and corrected before anything renders : `fromSchema`, `parseGeoShape`, `toGeoJSON` and `formatCoordinates`. The day the engine changes, this half does not move — which is the whole reason it was built first.
- **🚨 A `Place` carries its position twice**, in `geo` and in its own flat `latitude` / `longitude`, and both are legitimate schema.org. A view that takes whichever it finds first draws the same place in two spots depending on which emitter produced the payload. `geo` wins by default, and `fromSchema( place , { prefer : 'flat' } )` inverts it.
- **🚨 `GeoShape` is not GeoJSON, and this is the only file that knows it.** Its `polygon`, `line`, `box` and `circle` are *strings* of space-delimited pairs written `latitude longitude`, where GeoJSON wants `[ longitude , latitude ]`. The swap raises nothing — it draws the right shape in the wrong country — so the inversion happens in `parseGeoShape` and nowhere else. Everything around it names its coordinates, and named coordinates cannot be swapped by accident.
- **The names are `latitude` and `longitude`, not `lat` / `lng`.** It keeps the schema.org vocabulary end to end, and it happens to be what `@vis.gl/react-maplibre` takes too — so a point spreads straight into a component, `<Map { ...fromSchema( place ) } />`, with no axis named twice between the payload and the screen.
- **Nothing reads `@type`.** An object carrying a coordinate pair is a point whatever it calls itself, so a house subtype works without being declared on this side — the rule the scheduler's adapter already follows.
- **An unusable coordinate returns `null`, it never throws.** A map missing one point is still a map ; an exception thrown while rendering a list of places takes the page down. Out-of-range values are caught, which gets the gross swaps — a pair that stays in range once inverted, Paris at 48.85 / 2.35, cannot be told apart and never will be.
- **A circle comes back as a `Point` carrying its radius** in the feature's properties. GeoJSON has no circle, and a renderer wants a centre and a radius anyway.
- **`toGeoJSON` drops what it cannot place** rather than emitting a feature at `0, 0` — the Gulf of Guinea is where bad coordinates go to be mistaken for real ones. Its `id` comes from `_key` before `id`, `_key` being the unique one.

**`components/maps` — MapLibre, wrapped the way the charts wrap nivo**

- **`Map`, `MapFrame`, `MapMarker` and `MapControls`**, on `maplibre-gl` and `@vis.gl/react-maplibre` — both **optional peer dependencies**, declared in the three places the rule needs, so nothing is installed for anyone who does not draw a map.
- **MapLibre rather than Mapbox** : BSD-3 against a proprietary licence, no access token, no per-map-load billing, and 268 kB gzipped against 490 — near enough half. Leaflet was measured too and set aside — `react-leaflet` is published under a licence the OSI has not approved, and raster tiles cost the rotation, tilt, native clustering and hot style changes the rest of this roadmap needs.
- **🚨 `maplibre-gl` is pinned to the 5 line, and the reason is a defect worth writing down.** Version 6 splits its web worker into a separate `maplibre-gl-worker.mjs` and resolves it as a *sibling of `import.meta.url`* at runtime. Under a bundler that relocates the chunk — Turbopack here — that sibling does not exist : the request 404s, the dev server answers with its HTML page, and the browser refuses it with `non-JavaScript MIME type of "text/html"`. The failure is the worst kind : the map mounts, the controls and the credit appear, and not one tile is ever drawn. No bundler configuration fixes it, the URL being computed from a string at runtime and therefore invisible to static analysis. Version 5 inlines its worker as a blob and has no such file. The peer range says `^5.24.0` rather than `>=5`, because a range should say what is actually supported.
- **`@vis.gl/react-maplibre` directly, not `react-map-gl`.** The meta-package declares *both* `@vis.gl` wrappers in its `dependencies` — not its peers — so it would ship the Mapbox wrapper for nothing. The twin is the same version, from the same team, with the same API.
- **`MapFrame` is `ChartFrame`, prop for prop** — `aspect` over `height`, `maxHeight`, `loading`, `empty` / `emptyLabel` / `emptyState` — because a map has the same box problem and the same two lifecycle states, and there was no reason to invent a second vocabulary for them.
- **🚨 The attribution belongs to the engine, and the frame stays out of the way.** MapLibre's control reads the credit from the style's sources **and from the TileJSON they point to** — which is where a provider actually declares it : OpenFreeMap's style file carries none, and the line comes from `tiles.openfreemap.org/planet`. So the frame prints nothing unless it is given something, and `attribution` on `Map` says who prints what — omitted for the engine's responsive default, `'compact'` to collapse it to a button, `true` to force it open, a node to replace it, `false` for neither. `false` is allowed because a page may credit the data elsewhere ; ODbL still requires it somewhere.
- **The engine is imported in exactly one file**, `maps/engine`, which is also where its stylesheet is pulled in. Reading the library showed `next/dynamic` was the wrong reflex there : `Map` touches no browser global while rendering and only renders its children once the instance exists, so it is already SSR-safe ; `maplibre-gl` is already loaded by the library's own `import()` inside its mount effect, so the 139 kB is already split out ; and `next/dynamic` does not forward refs, which would have thrown away the map handle a picker needs.
- **Markers are DOM, not a vector layer.** A layer holds tens of thousands of points but its look lives in the engine's style spec — out of reach of Tailwind and of the theme tokens. In the DOM a marker takes `color` and `size` like a `Badge`, follows the theme into dark mode, and can be replaced outright by `children`. The trade is the count : a few hundred, not a few thousand.
- **A clickable marker is a real `<button>`**, named by its `title` ; one without a handler is `role="img"` with the same name. A marker whose only label is its colour says nothing to a screen reader.
- **A named frame renders as a `<section>`**, which is a region once it has an accessible name — where `ChartFrame` uses `role="img"` to collapse a chart into one labelled image. A map is the opposite of a chart here : it pans, zooms and takes keyboard focus, and `img` would hide every one of those controls.
- **`controls` is `true` by default and `true` means navigation only** — zoom and compass. A map with no way to zoom is not a simpler map, it is a broken one. The scale bar and the fullscreen button are opt-in, and an object is merged *over* the default rather than replacing it, so `{ scale : true }` adds to the navigation instead of trading it away.
- **`bounds` names its four edges** — `{ north , south , east , west }` — rather than taking two coordinate arrays. Four numbers in an order nothing on the page states is how a valid map of the wrong place gets drawn.
- **The viewport is uncontrolled**, deliberately : the centre and zoom say where the map opens, and changing them does not move it. That is right for showing a place and wrong for editing one, so the ref exposes the map instance and a controlled viewport waits for the lot that needs it.
- **`mapStyle` already accepts `{ light , dark }`** although only one half is used yet. The map will follow the theme eventually, and the prop should not have to change shape when it does.
- **`mapStyle` is required, and a missing one is its own empty state** — `No map style`, distinct from `No location`. One sends the reader to the configuration, the other to the data.
- **The style URL is read by the application, never by a component.** `NEXT_PUBLIC_MAP_STYLE` reaches the lab through `@configs/ui/map`, and a tile key is public whatever anyone does about it : it leaves from the browser with every request, so what protects it is being restricted to a domain, not being hidden. The committed `.env.example` carries the keyless OpenFreeMap default and says so.
- **A lab page at `/lab/maps`**, under *Display*, with the maps above and the adapter printed as plain text below — three payloads and the figures they yield. A swapped pair draws a perfectly good map, so reading the numbers is the only way to catch it before the map hides it.
- **A guide in `wiki/components/maps`**, with the install matrix, the whole "do you need an account" question, and what to do about a key when you do have one.

## [0.16.0] — 2026-08-31

**`Alert` — a color that is not one of four, and the style variants its own theme already knew**

- **`getAlertClassNames` had accepted `style` and `direction` since the day it was written, and `Alert` passed neither.** The lab demo said as much : it reached for `className="alert-soft"` because the prop it wanted did not exist. Both are props now — `style` for `dash` / `outline` / `soft`, `direction` for `horizontal` / `vertical` — and the demo no longer writes DaisyUI classes by hand.
- **🚨 `style` on `Alert` is the DaisyUI variant, not the DOM attribute**, following `Button` and `Badge`. The inline style moved to **`containerStyle`**. *Migration*: a call site passing `style={{ … }}` was reaching the root element through `rest` and now sets a variant that does not exist — rename it to `containerStyle`. Nothing in the repository did ; `ToastProvider`'s `options` passthrough is the path to check in an application.
- **`color` says how it looks, `level` says what it means.** `level` still picks the icon and, on its own, still picks the color — so every existing call renders exactly as before. Passing `color` splits the two : an informative alert can wear the house `primary` without pretending to be something else.
- **The four colors DaisyUI has no alert class for cost one CSS variable.** `.alert` is built entirely on `--alert-color` — background, border, and the text of the three pale variants all derive from it — so `primary`, `secondary`, `accent` and `neutral` set that variable directly and inherit every variant for free. **Any other color is the same variable set inline** : `containerStyle={{ '--alert-color' : '#7c3aed' }}`, which is the only form that can work, Tailwind v4 scanning source text and never seeing a color computed at runtime.
- **🚨 The filled text color is emitted only when there is no style variant.** `alert-soft`, `alert-outline` and `alert-dash` paint their text *with* `--alert-color`, and a Tailwind utility beats DaisyUI's layers — so a `text-primary-content` left in place would repaint a pale background's text with the color meant for a solid one, which is the low-contrast defect the demo had been showing all along under its hand-written `alert-soft`.
- **The icon and the cross stopped being colored at all.** They now inherit the container's color, which is right in all four combinations of variant and color, where the old explicit `${level}-content` was right in exactly one. The cross keeps its own hover by tinting the current color — `hover:bg-current/10` — instead of a `btn-error` that painted the button in the very hue it sits on.
- **`direction` had to be said twice, and that is not redundancy.** DaisyUI lays an alert out as a grid ; this component forces `flex` so the option lands at the far edge — so `alert-vertical` had nothing left to act on. The theme helper still emits the DaisyUI class, correct for anyone calling it directly, and the component adds the flex counterpart it actually needs. The old demo's `alert-vertical md:alert-horizontal` had been doing nothing at all.
- **Alerts have their own lab page at `/lab/alerts`**, under *Feedback*, with sections for colors, style variants, direction and arbitrary colors. They used to be a section at the bottom of the toasts page — which is now just about toasts.

## [0.15.0] — 2026-08-24

**Documentation — the `charts` guide, which was the last thing the family was missing**

- **Two pages**, split by audience, in `wiki/components/charts` : the [guide](wiki/components/charts/README.md) for whoever *uses* the group, and [adding a chart](wiki/components/charts/adding-a-chart.md) for whoever adds a thirteenth. All twelve components' code shipped long ago ; nothing said out loud what the group *is*.
- **The install table is the section that justifies the whole thing.** The nivo packages are optional peers, so **nothing is installed for you** and the failure when you forget is a build-time `Module not found`. The table says what each chart needs — including the two that surprise : `TimeRangeChart` needs no package of its own, shipping inside `@nivo/calendar`, and `PieChart` names `@nivo/arcs` although `@nivo/pie` already depends on it, because the wrapper imports from it directly.
- **Writing it corrected the repository twice.** `@nivo/arcs` was in `peerDependencies` and `peerDependenciesMeta` but **not in `devDependencies`** — the guide states the three-places rule, and the repo was breaking it. And the audit that preceded the guide had recorded `valueFormat` as present on all twelve : it is on eleven, `LineChart` carrying `xFormat` and `yFormat` instead, because a line has two axes to format and one prop could only serve one of them.
- **The weight figures are measured rather than remembered.** One chart is **141 kB** gzipped, four are **175 kB** — so the first is the expensive one, dragging nivo's core and `chroma-js` in with it, and each one after costs roughly ten. The question is never how many charts a page has, it is whether it needs the first.
- **No page per chart and no props tables**, deliberately. Both would be the JSDoc copied, and a copy goes stale within two commits. The space goes to what no single file can say : which chart answers which question, what diverges on purpose, and why.
- **`MetricScale` joined the `metrics` guide** at the same time — it shipped after that page was written, and the charts guide was about to link to a component its own group did not mention.


**Metrics — `MetricScale` can print the bucket boundaries, not only the two ends**

- **`ticks` prints the edges, and is off by default.** N buckets make N+1 figures, and under a 224 px bar they crowd fast — fine for `240`, not for `1 250 €`. The two ends give the bar its direction, which is what a reader usually needs ; `ticks` is for when they need to read a value off it. `legend={{ ticks : true }}` reaches it from a chart, the object having been a passthrough from the start.
- **🚨 Thinning takes one boundary in `k`, never an interpolation.** `ticks={ 4 }` over ten buckets prints `0 · 96 · 192 · 240`, so the last interval is shorter than the others — deliberately. Evenly spaced round figures under a *quantized* scale would say the colour changes where it does not : every number printed is a real edge, and an uneven gap is a smaller lie than a made-up figure.
- **The ticks are placed absolutely, and lying flat that is not over-engineering.** Their widths differ, so `justify-between` would put `120` several pixels off the band edge it names — and a scale read askew is worse than one not read at all. Standing up the boxes are all one line tall, so the same `justify-between` is exact for free and nothing is placed by hand. The offset is a percentage worked out from the tick's rank, hence an inline style : Tailwind v4 scans source text, and a class built from an index never appears in it — the fourth time that trap has been paid in this codebase.
- **The first label stays in flow**, which is what gives the row its height at any text size. No spacer element, and no height map to keep in step with `xs` / `sm` / `md`.
- **The two ends are pinned to the edges rather than centred on them** : a label centred on 100 % would hang half-way out of the frame.
- **Float noise is trimmed to twelve significant digits**, so a clean sixtieth prints as `60` and not `60.000000000000004`. A range that does not divide evenly keeps its repeating decimals — the rounding is `valueFormatter`'s call, not the scale's.
- **No tick marks drawn.** The band already has a visible edge at exactly that spot ; a stroke under it would double the cue and weigh down a bar 8 px tall.


**Tooling — two `clean` scripts, because Turbopack's dev cache had reached 180 GB**

- **`.next/dev/cache/turbopack` alone held 180 GB over 12 199 files**, real bytes and not a sparse-file illusion, against 623 MB of `server` and 607 MB of `static` beside it. Deleting it took under ten seconds — the weight is in metadata, not in anything worth keeping.
- **`clean:cache` drops that cache and nothing else**, which is the one to reach for : it frees everything without throwing away the build output. **`clean` removes `.next` whole**, for when something is corrupt and the answer is to start over.
- **Neither of them while a dev server is running** — it writes in there, and it will break mid-flight.
- **It grows back**, so this is periodic hygiene rather than a fix. Tens of gigabytes returning within weeks would be a Turbopack defect worth reporting, not housekeeping : watch the order of magnitude, not the presence.
- **`cache:size` says what it weighs, and `predev` says it without being asked.** The number is the thing nobody remembers to go and look for — so the check runs before every `bun dev`, quiet on one line while the cache is in proportion, and loud with the command to run when it is not. Measured at **33 ms** on this project : it scales with the number of files, not with their weight.
- **It measures and warns, it never deletes**, and that is the whole design. A cache at a hundred and eighty gigabytes is *information* — it says the bundler is misbehaving — and a script that quietly emptied it would hide the defect for good, turning something worth reporting into a chore that comes back every fortnight. It also exits `0` whatever it finds : a housekeeping note is not a reason to stop a dev server from starting.
- **The threshold is 5 GB.** A healthy Turbopack cache here sits between a few hundred megabytes and a couple of gigabytes ; five leaves room for a bad week without ever crying wolf, and still catches the drift long before it costs a hundred and eighty.


**Application — a query parameter can now say that it does not move the page**

- **`useResetScroll` sent the reader back to the top on *any* change of the query string.** Right for what it was written for — a list going to page four belongs at the top of page four — and wrong for everything else : a control swapping one card in place writes a parameter too, and being thrown to the top is the one thing nobody asked for. `router.push( … , { scroll : false } )` does not help, since Next honours that flag and this hook is not Next.
- **`ignore` names the parameters that do not move the page**, and `Drawer` forwards it through a new `scrollReset` prop — `{ behavior , disabled , ignore }`, or `false` for the blunt all-or-nothing that was the only lever before. `disabled` alone was never the right granularity : the question is not whether to reset, it is *which parameter changed*.
- **The comparison is a signature string, not the objects**, and that is what makes the filter possible at all. `useSearchParams` hands back a fresh instance on every navigation, so the effect fired even when nothing it cared about had moved — the identity was the real defect under the reported one. Comparing `pathname` plus the sorted entries minus the ignored keys fixes both at once.
- **🚨 A navigation is ignored only when *everything* that moved is ignored**, and the signature gives that rule for free. One control can write a parameter and drop others in the same push — a year picker resetting an offset, a filter clearing a page number — so ignoring the one it writes is not enough : the dropped key leaves the signature too, and the reset fires unless it was on the list as well.
- **The list enters the memo joined into a string.** `ignore={ [ 'topYear' ] }` is a new array on every render, and left as an array in the dependencies it would rebuild the signature every time — the very defect being cured, met from the other side.
- **The hook now remembers the signature it last acted on**, which stops it firing when one of its *own* options changes mid-life. It used to send the reader to the top of a page that had not gone anywhere. The record is kept even while `disabled`, since switching the reset back on is not a navigation.
- **`useResetScroll` is a public export, so its old call shape still works** — `( ref , disabled , scrollClassName , behavior )`, deprecated in the JSDoc, kept for one minor. The options object is the form to write now.
- **The mount-time reset stays, deliberately** : a first paint at the top is right.
- **🚨 The ignore list belongs to the shell, and a page cannot set it** — which is why `Dashboard` now forwards a `scrollReset` too, and reads one from `ui.dashboard` beside `breakpoint` and `layout`. `useResetScroll` is mounted by the `Drawer` because the drawer owns the scroll container, so a second instance called from a page changes nothing : the shell's copy still fires and still scrolls `.drawer-content`. Without that forwarding the whole feature would have been unreachable to anyone using the library's shell rather than mounting their own `Drawer`.
- **It has a lab card at last**, on the pagination page — the case the hook was written for. It shows both halves of the rule : an ignored parameter that leaves the page where it is, and a watched one that lifts it. Both links pass `scroll={ false }`, so what is being watched is the hook and not Next. Measured from a scroll offset of 6000 : `?preview=` left it at 6000, `?page=` took it to 0.


**Tooltip — the floating path obeys the placement it is given**

- **`float` and `position` / `align` used to be mutually exclusive, and the two halves of one need with them.** The CSS path escapes no overflow and obeys its placement ; the floating path escapes everything and obeyed nothing — `align` and `position` were read off the props and never forwarded, so a bubble asked for `bottom` opened above its trigger. The side was decided by one hard-coded preference for the top, which is why nobody had seen it : there is room above a trigger everywhere except at the very top of a window.
- **The two paths now read alike**, same names, same values, same meaning — which is what lets a bubble move from one to the other without being rewritten. Four sides and three alignments on both, with daisyUI's own semantics : the alignment slides along the inline axis under a `top` or `bottom` bubble and along the block axis beside a `left` or `right` one, and the tail sits the same half-rem from the matching edge.
- **A flip is a fallback, never a preference.** The side asked for is the side used ; the facing one is taken only when the window leaves no room there, and when neither side has any the bubble stays where it was sent and is clamped. Clamping along the other axis is not a flip either : the alignment asked for is honoured, then bounded — a bubble half off the screen is unreadable, and no alignment is worth that. **What the placement settled on is written on the bubble**, as `data-position` and `data-align`, so a fallback is a thing to look at rather than to guess.
- **`open` was being dropped too** — same three lines, same omission, and `<Tooltip float open>` simply never opened. It works, and it **follows the page** on scroll and resize : a hovered bubble is closed when the page moves under it, because the reader has left, but one held open has no such exit and a portaled element does not travel with its trigger.
- **The tail follows the trigger, which it did not.** It was nailed to the middle of the bubble, so it already pointed at nothing whenever the bubble was pulled back from an edge of the window — a defect older than this change, and one that `align` would have turned from an exception into the rule. It now follows the trigger when the bubble is centred on it, and sits at the aligned edge otherwise — daisyUI's own two regimes. Aiming at the middle of the trigger in every case does the opposite of what was asked on a trigger wider than its bubble : that middle falls outside, and the tail is pushed against the corner **facing** the edge that was aligned on.
- **`placeFloating` gained the horizontal axis and an arrow, and lost nothing.** Its defaults — above, centred — reproduce the previous arithmetic to the pixel, clamped bounds included, so the two callers inside the scheduler are untouched. It is still pure, still the whole of the placement, and still the only part of this that can be reasoned about without a browser.
- **The floating trigger shrinks onto its content, but only when the component chose the element.** DaisyUI declares `.tooltip { display: inline-block }`, so the CSS path never had this problem ; the floating trigger carries no class, and a bare `div` stretches to its container — the whole width of a table column, say, which is then the box the bubble aligns on. It is given that display back **unless `as` names the element**, because a caller who names one owns its display, and `.btn` is `inline-flex` in daisyUI's own stylesheet : turning it into something else silently would be this bug's own family.
- **`start` and `end` are edges of the reading flow rather than of the screen**, as they are in daisyUI's stylesheet, so they trade places on the inline axis of a right-to-left trigger. Read off the trigger rather than off the document — a right-to-left island in a left-to-right page aligns with what surrounds it — the way `useTimeDrag` already reads it.
- **Two things the floating path does not carry, now said out loud in its JSDoc** : rich `tooltip-content` children, which are the CSS path's alone — a floating bubble says what `tip` says, and such a child would be rendered inside the trigger, visible for good — and the opening transition, a portaled element having nothing to transition from.
- **The demo shows the four sides against the three alignments on the floating path**, and — the point the JSDoc can only assert — a table where the same badge is tooltipped twice, once through an anchor as wide as its cell and once through one that hugs the badge. The bubble aligns on the anchor ; which of the two is meant is the caller's to say, and no default can tell them apart.

**Charts — the legend leaves the SVG** *(the chantier, in four lots — all twelve charts)*

*Lot 4 — what the move made dead, removed.*

- **`themes/charts/legends` is gone.** Its presets translated a position into a dozen nivo fields — `anchor`, `direction`, `translateX/Y`, `itemWidth`, `symbolShape` — and nothing reads them any more. `resolveLegend` is the one piece that outlived them, the `legend` prop still taking the same four shapes it always did, and it moved into `themes/charts/legendItems` beside the builders that use it. **The module no longer exists at `oihana-next-ui/themes/charts/legends`** ; nothing in the library imported it but its own margin builders, and the guide had not been written yet to name it.
- **`LEGEND_SPACE` went with it, and so did the three legend branches of the margin builders.** `getChartMargin`, `getRadialMargin` and `getGridMargin` no longer take a `legend` at all. They took a band of 52 px out of the plot under the chart, or 132 beside it, before anyone knew how long the text would be — and that band had been hiding three placement defects, all of which surfaced and were fixed in the second lot.
- **`getChartLayout` and `useChartLayout` resolve a margin and axes, and no longer a legend.** Their `legend` and `continuousLegend` parameters are gone with the `legends` they returned. What is left is genuinely coupled : an axis derives its title offset from the resolved margin, which was always the reason the two were computed in one pass.
- **`AXIS_LEGEND_SPACE` stays, and is not the same thing** — it is the room an axis *title* needs, which no legend ever paid for.

*Lots 1 to 3 — the mechanism, and the twelve charts.*

*Lot 3 — the three quantitative charts, and the `MetricScale` they needed : `HeatMapChart`, `CalendarChart`, `TimeRangeChart`.*

- **A quantity is not legended by a list of names, so `MetricLegend` could not serve it.** `MetricScale` is the house component for it : the colour ramp as a row of bands, and the two ends of the range written under them. It lives beside `MetricLegend` in `components/metrics`, borrows its text sizes rather than restating them — the two sit in the same slot under the same charts and have to read alike — and takes the same theme tokens, so a scale can be aligned on the ramp of the chart next to it.
- **The bands are discrete, and that is not a stylistic call.** These charts hand nivo a `type : 'quantize'` and an *array* of colours, so a cell's colour is one bucket among N rather than a point on a ramp. A smooth gradient would have been prettier and would have misstated how the colours are handed out.
- **Only the two ends are written.** Five buckets have six boundaries, and printing them all turns a 224 px bar into a line of unreadable figures. The ends give the bar its direction, which is what a reader needs ; a `ticks` prop can add the rest the day somebody asks.
- **The bounds are read off the data, because nivo keeps the ones it computes to itself.** These charts let it work the domain out unless `minValue` / `maxValue` say otherwise, and a legend drawn outside the SVG cannot ask. `getValueBounds` walks the values once — an explicit pair still wins where the chart has one, and `TimeRangeChart`, which states none, always reads.
- **One `legend` prop, two shapes behind it.** `useChartLegend` returns a scale instead of a list when it is given one, and `ChartFrame` draws either in the same slot with the same four placements. A caller never has to know which kind its chart happens to be. The one thing that differs is the centring : `MetricLegend` is a flex row, where `justify-center` centres the entries, while `MetricScale` is a bounded column whose main axis is vertical and which `mx-auto` puts in the middle.
- **`CalendarChart` and `TimeRangeChart` keep `legend={ false }` as their default**, as they always had — a frieze of days is read without one. The lab card turns it on so the scale can be seen.
- **`MetricScale` has its own page in the metrics lab**, `MetricScaleDemo`, alongside `MetricLegend`'s : ramp, orientations, sizes, a scale with no bounds at all, and token colours against CSS ones.
- **Nothing reads `getChartLegends`, `getContinuousLegends` or `LEGEND_SPACE` any more.** All twelve charts are off them, and the `legend` and `continuousLegend` parameters of the three margin builders are now dead weight. They go together in the fourth and last lot.

*Lots 1 and 2 — the mechanism, and the nine categorical charts.*

*Lot 2 — the six circular charts : `PieChart`, `WaffleChart`, `PolarBarChart`, `ChordChart`, `RadialBarChart`, `RadarChart`.*

- **A partition states its own figure, a series chart states a total, and one chart states nothing.** `PieChart` and `WaffleChart` hold one datum per entry, so their legend value is that datum's — the only shape where it needs no summing. `PolarBarChart` sums its key over the twelve indexes, exactly as `BarChart` does, being that chart wrapped around a circle. And **`RadarChart` offers no automatic value at all**, for `LineChart`'s reason : a key carries one figure per axis and the axes measure different things, so adding a wine's `fruity` to its `bitter` yields a number, not a total.
- **`ChordChart` totals what *leaves* an entity, skipping the diagonal.** `data[ i ][ i ]` is a flow from an entity to itself : zero in a well-formed matrix, but counted it would inflate the figure with something naming nothing.
- **`RadialBarChart` was already building the list it needed and throwing it away.** Its `countCategories` walked every serie into a `Set` and returned only its size — because nivo colors radial bars by category rather than by serie, and that size is how many colors the palette must yield. It is now `readCategories`, returning the names *and* their totals from the same pass, on a `Map` so the order they were met in stays the order the palette is handed out in. The count is a `.length`.
- **The six grow like the three before them** — `getRadialMargin` reserved up to 132 px on a side for a legend that is no longer there.
- **The room reserved for labels drawn outside a circle is no longer the same on all four sides.** It was one figure, 56 px, on the reasoning that such labels stick out in every direction — true sideways, where the room has to hold a word, and wrong above and below, where a label sticks out by its *line height*. On a circular chart that error is not free : the shape is sized by whichever inner dimension is smaller, which in a box wider than it is tall is the height, so every over-reserved pixel top and bottom **shrinks the circle and leaves a visible band under it**. The vertical figure is now 24. It went unnoticed for as long as the legend sat inside the SVG, whose reserved room swallowed the excess ; drawing it in HTML took that room away and left the band in plain sight.
- **`RadialBarChart` had labels outside its shape all along and never said so.** Its radial axis prints ticks outside the rings and the serie names to their left, but it asked `useChartLayout` for no outside room — the 52 px reserved under the chart for the legend happened to cover them. Without it the last tick was clipped by the frame. It now declares `outsideLabels`, which is what it always was.
- **`ChartFrame` gains `maxHeight`, which is what makes `aspect` usable on a circular chart.** A radial shape takes its radius from the *smaller* inner dimension, so a box with a fixed `height` wastes on a phone exactly what it saves on a desktop : the circle shrinks with the width while the box keeps its height, and what is left over becomes two empty bands. A `ChordChart` at `height={ 620 }` on a 375 px screen drew a radius of 116 between **194 px of nothing above and 194 below**. With `aspect="1/1" maxHeight={ 620 }` the same card is 375 × 375 on the phone — 72 px above and below, 245 px reclaimed — and still 896 × 620 on the desktop, pixel for pixel what it was. Every circular card of the lab is on that pair now.
- **`maxHeight` is a new prop rather than `height` quietly becoming a ceiling.** Reading `height` as the cap of an `aspect` was the shorter change and the wrong one : the twelve wrappers each carry their own `height` default, so a caller passing `aspect` alone would have been silently capped at 400 — or at 420 on `MarimekkoChart` — by a number they never wrote. `aspect` keeps taking precedence over `height`, exactly as its JSDoc always said.
- **A half circle leaves a band no automatic margin can reclaim, and the lab card now says so with its arithmetic.** nivo centres the whole circle in the plot area and draws only the swept part, so a `startAngle`/`endAngle` pair spanning the top half leaves the bottom half empty by construction. Nothing in the margin builders knows the swept angles, so the room is taken back with a negative `margin.bottom` — the escape hatch meant for exactly this. The band left under the arc is **`( height - top + bottom ) / 2`, whatever the width** : the centre sits at the middle of the plot area and the plot area is pushed below the frame, while the radius stays capped by the width. Which is why a narrower screen only opens the gap *above* the arc and leaves the one underneath where it was — and why moving that band is moving one number.

*Lot 1 — the mechanism, and the three cartesian charts : `BarChart`, `LineChart`, `MarimekkoChart`.*

- **nivo placed its legend from three fixed numbers, none of which can know how long the text is** : the room reserved in the margin (`LEGEND_SPACE` — 52 px under the chart, 132 beside it), the width of an item (`itemWidth` 90), and the absence of any wrapping. A short name wasted a third of the plot, a long one collided with its neighbour, and a narrow screen clipped the row. Drawn in HTML the placement is flex rather than arithmetic, the text wraps, and nothing is guessed.
- **A migrated chart no longer asks the margin to reserve anything**, so the plot gets that room back — up to 132 px on the side, 52 underneath. **The three charts of this lot grow visibly.** That is the fix rather than a side effect, but it is the change to look at first.
- **The legend is drawn outside the `role="img"`, which is the second defect it fixes.** That role collapses everything under it into a single labelled image, so an in-SVG legend was never readable by a screen reader — only `ariaLabel` was ever announced. Out here it is an ordinary `<ul>`, read as text.
- **`ChartFrame` carries it**, being the one file all twelve charts pass through — and only when there is one : with no legend it renders byte for byte what it rendered before, no wrapper, which is what leaves the nine charts still to migrate strictly untouched.
- **The legend is placed in reading order, never flipped with `flex-*-reverse`.** In `top` and `left` it is written before the chart in the DOM, because a screen reader follows the DOM and not the painted layout. The four positions are four literal class pairs rather than one string built from the position — Tailwind v4 scans source text, and a class assembled from a variable never appears in it.
- **The `legend` prop keeps its shape** — `false`, `true`, a position, an object — and all four positions still work, `right` and `left` now being a flex row with the legend in `vertical`. What changes is what the object holds : `position`, `values`, `valueFormatter`, `marker`, `orientation`, `size`, `className`, `items` instead of nivo's `itemWidth` / `symbolShape` / `translateX`. The old escape hatch survives as `nivoProps={{ legends : [ … ] }}` for anyone who wants the in-SVG legend back.
- **`values` prints each series' total beside its name, and is off by default** — because what that total *means* is not the same from one chart to the next. On a partition it is the datum's own value ; on a series chart the sum of the key over every index, which is the right reading for a stack ; **and on a line chart nothing at all**, since summing the `y` of a curve is not a total of anything. `LineChart` therefore offers no automatic value, and `values` as a function `( name , index ) => value` covers every case the chart cannot answer for itself.
- **`LineChart` legends itself with a stroke rather than a dot.** A curve is named by a line — `MetricLegend` has had the three mark shapes from the start, this is the first caller to ask for another one. `legend={{ marker }}` overrides it.
- **An empty frame carries no legend**, even when its entries could be built : `MarimekkoChart` forces the empty state on an incomplete accessor while its `dimensions` are perfectly readable, and a legend under a "no data" panel names nothing.
- **What this costs, stated once** : a legend inside the SVG travels with the chart when it is exported as an image, an HTML one does not. There is no export in the library today ; the day there is, this is where it will be paid.
- **Under the chart is the house placement, and the demos now say so.** Eight cards across the three lab pages asked for `legend="right"` ; they all fall back on the default, which was already `'bottom'` on ten of the twelve charts. A legend beside the plot reads differently on a phone and on a desktop, and the point of moving it into HTML was to get one reading on both.
- **The four placements all stay, and the library picks none of them for the application** — including responsively. A breakpoint at which a side legend should drop underneath is a fact about the page the chart sits in, not about the chart, so it belongs to the caller ; guessing one here would have been a default nobody could see and everybody would have to undo. The `Line` card of the lab carries a selector that walks the four, `false` included, which is where they are tried rather than in eight cards each frozen on one.
- **`getChartLegends`, `getContinuousLegends` and `LEGEND_SPACE` are untouched and still in use** — nine charts read them. They go when the last caller does, in the fourth lot.

**Charts — the data labels get the halo the axis ticks have had all along**

- **The amount printed inside a bar, a cell or an arc now carries an outline**, the same treatment `buildChartTheme` has been giving the axis ticks since the charts shipped. nivo renders `outline*` as a stroked copy of the glyphs underneath (`@nivo/text`), so it reads as a halo rather than a backing plate and never masks the mark it is printed on. Two new parameters on `buildChartTheme` and `useChartTheme` say it : `labelOutlineWidth` (`2`, the figure the ticks already spend) and `labelOutlineColor`.
- **The halo of a data label is NOT the halo of a tick, and that is the whole point.** A halo has to contrast with the **text** it surrounds, not with the page behind it — and the two only coincide for the ticks. A tick is written in `base-content`, which flips with the theme, so `surface` is the right answer for it. A data label is written in the mark's own colour *darkened* — `darker 1.8` in `BarChart`, `darker 2` in `PieChart` and `HeatMapChart`, none of them the caller's to choose — so it is **dark in both themes, on a fill that is light in both themes**. Taken from `base-100` its halo would paint dark ink outlined in dark and thicken the glyphs into a blot, which is worse than no halo. It is light always, and slightly translucent so the mark still reads through the stroke : a fully opaque outline carves a white channel out of the arc it sits on.
- **The alpha is in the colour, not in `outlineOpacity`, and that is a constraint rather than a preference.** `drawCanvasText` only sets `strokeStyle` and `lineWidth` — it ignores `outlineOpacity`, which the svg path alone honours as `strokeOpacity`. `BarChart`, `HeatMapChart` and `PieChart` all have a `renderer="canvas"` branch, so an opacity spelled as a theme field would have given two different results depending on the renderer, silently. Hence `rgb(255 255 255 / 0.85)`.
- **Unlike the tick halo it needs no first-paint guard.** The tick one is held at width `0` until `surface` is resolved from the DOM, because a stroke in an unknown colour would outline the glyphs in whatever `currentColor` happens to be. The label halo waits on nothing : its colour is a literal, and the text it surrounds comes from the mark rather than from the theme.
- **`labels.text` is not the node of « labels sitting on a mark », which is the trap this had to be written around.** nivo reads that single node for the bar labels, the heatmap labels and the arc labels — but also for the **pie link labels** and the **chord labels**, which are written in `base-content` out on the page background, exactly like a tick. Left global, the halo would have circled light text in white in dark mode, in the two places it was supposed to protect from precisely that.
- **`ChordChart` therefore passes `labelOutlineWidth : 0`.** Every one of its labels sits outside the ring, and it has no label on a mark to lose. One line, and the caller's own `theme` overrides still merge last.
- **`PieChart` takes its halo off the theme entirely and puts it on the arc label itself.** It draws both kinds from that one node, and a halo the leader labels also take is not a trade worth making : they are light text on the page background in dark mode, and a light halo does not thicken them, it **erases** them into a white pill. So the chart passes `labelOutlineWidth : 0` — leader labels back to plain text, like an axis tick — and the labels inside the arcs get theirs from an `arcLabelsComponent`. `arcLabelOutline={ false }` removes it.
- **That component is nivo's own arc label in a `<g>` that carries four inherited paint properties**, not a label layer rewritten by hand. `stroke`, `stroke-width`, `stroke-linejoin` and `paint-order` all inherit, so the wrapper reaches the label's `<text>` and nothing else — no other element is inside it — and `paint-order: stroke fill` puts the stroke behind the fill, which is the whole difference between a halo and a smear. It is what nivo does by drawing a stroked copy underneath, expressed in one element instead of two. `@nivo/arcs` joins the optional peers to name what was already installed : every `@nivo/pie` depends on it.
- **The canvas renderer takes no component and therefore has no halo there.** It is the renderer past a couple of thousand arcs, none of which carries a readable label, and buying it back would have meant giving the leader labels the halo again.
- **`PolarBarChart` printed its labels in `base-content` on a coloured arc**, alone among the four charts with labels on marks : it enables `arcLabels` without setting `arcLabelsTextColor`, so nivo fell back to its own default, which reads the theme. It takes `darker 1.8` like `BarChart`. That is a **visible change** wherever `arcLabels` is on, and a legibility defect fixed on its own account — the halo would have been useless over text that flips with the theme.
- **`MarimekkoChart`, `WaffleChart`, `RadialBarChart` and `RadarChart` are untouched**, and the reason is worth recording : the first two never route their text through `@nivo/text`, so an outline in the theme would be inert ; `RadialBarChart` ships `enableLabels: false` ; and `RadarChart` writes its captions in `axis.ticks.text`, which has had its halo from the start.
- **The `PolarBar` demo now draws its labels**, with an `arcLabelsSkipRadius` that keeps the thinnest bands out of it — a change of default that no page exercises is a change nobody can look at.

## [0.14.0] — 2026-08-22

**Metrics — the bars of a `BarList` can grow in, one after the other**

- **`reveal` starts every bar at nothing and lets it grow to its width**, each row leaving `revealStagger` milliseconds (60 by default) after the one above it. Off unless asked for. It is not a new animation : it is the `transition-[width]` `animated` already used, started from zero — the two describe the same movement at two different moments, and the second costs what the first cost, which is nothing.
- **`revealFade` adds a fade of the whole row** — label and value included — to the bar growing under them. Off by default, and deliberately a second switch rather than part of the first : the bar is the data, and a value column that fades on every arrival pulls the eye to the numbers rather than to the shape they make. The row obeys the same discipline as the bar, the frame that hides it being instantaneous and only the frame that brings it back carrying a transition, and it leaves on the same delay so the two read as one arrival.
- **No animation library was pulled in, and `StaggerList` could not be reused.** The existing motion helper wraps each child in a `motion.div`, and a `BarList` is a **subgrid** — the `<ol>` sets the columns, each `<li>` inherits them through `grid-cols-subgrid`. An intervening `div` becomes the grid item in the `<li>`'s place, the columns fall out of alignment, and `<div>` is not a valid child of `<ol>` either. The pattern was reused, the component could not be.
- **Changing how the entrance looks replays it**, as does turning it on : `reveal` and `revealFade` are part of what identifies one pass, so a list does not wait for the next occasion to show what was just asked of it.
- **Two triggers, one automatic and one manual.** `loading` falling back to `false` replays the entrance — that is the shape of an API call, and it means nothing has to be wired for the common case. `revealKey` replays it whenever its value changes, for everything that never raises a loading flag. Mounting the list plays it too, being a first appearance.
- **A change of `data` deliberately does *not* replay it.** A parent writing `data={ items.map( … ) }` builds a new array on every render, so a list restarting on identity would never stop. Rows are keyed on `key ?? name`, so re-sorting an unchanged list stays still as well.
- **The frame that pins the bars back to nothing is the one frame they must not animate.** On a first appearance there is no previous width and nothing can transition, but on a replay the bars are already full : reset with the transition in place, they ease *down* to zero — staggered — while the next frame is already asking them to grow, and two contradictory transitions fight over the same property. The reset is therefore instantaneous, `animated` included, which is what `still` says in `getBarListBar`.
- **The per-row delay is an inline style, not a `delay-*` class.** Built from an index, such a class never appears literally in a source file, and Tailwind v4 — which scans source text — would never emit it. The same trap as the pattern safelist, met from the other side.
- **The delay is dropped once the entrance is over**, at `stagger × (rows - 1) + 500 ms`. Left in place it would stagger every later value change too, which is nonsense for a refresh : a reveal is an arrival, an update is not.
- **Ignored under `prefers-reduced-motion`**, through the `useMedia` the charts already use.

**Application — the `<body>` stops repainting its own children**

- **`*:text-base-content` is gone from the root layout, and nothing replaces it.** It did not colour `<body>` and let the page inherit : it compiled to `.\*\:text-base-content > *` and **imposed** the colour on every direct child as a declaration of that child's own. It had been there since the first commit, with no reason on record.
- **DaisyUI already colours the document, one level higher.** Its base layer ships `:root,[data-theme]{background-color:var(--root-bg);color:var(--color-base-content)}`, and the plugin is configured with `root: ":root"`. `<html>` is therefore already `base-content` and the whole tree inherits it — `<body>`, its direct children, and every portal with them, since CSS inheritance follows the DOM and not the React tree.
- **From there the rule could only be a duplicate or a defect, never a gain.** A child asking for no colour already inherited the same value ; a child asking for its own met a declaration of equal specificity on the same property, settled by stylesheet order — and Tailwind v4 emits variant utilities *after* plain ones, so the `<body>` won. That is what cost `SplashScreen` two `!important` before 0.13.0 : the `!` was buying order, not specificity. **The symptom was removed then, the cause only now.**
- **The blast radius was always one level deep.** Only the direct children of `<body>` were ever concerned — the splash overlay, the dashboard root, and whatever portals onto `document.body` (`Popover`, `Modal`, `SidePanel`, `InputColor`, toasts). None of them sets a text colour on its portaled root today, so this is expected to change nothing on screen. That is the point : a trap is removed, not a behaviour.
- **The neighbouring `bg-base-100` is deliberately kept.** DaisyUI gives `:root` the same `--root-bg`, but a background is painted rather than inherited, and a `<body>` that paints nothing lets the one behind it show through — which the scroll gutter and the overscroll bounce can make visible. That is demonstrable, not deducible, so it was left alone.

**Tooltips — a disabled flag stops talking**

- **`FlagItem` showed its tooltip over a flag that could not be clicked.** Its `Tooltip` was given `show={ showTooltip }` and never looked at `disabled`, so hovering a disabled flag still opened the bubble. It now reads `show={ showTooltip && !disabled }`, the wording already in place in `Button`, `LinkButton` and `MenuLink`.
- **The bubble opens on the wrapper, which is why a disabled trigger cannot stop it.** DaisyUI's rule is `.tooltip:hover`, and `.tooltip` is the element *around* the control ; meanwhile `.btn:is(:disabled,[disabled],[aria-disabled=true])` takes `pointer-events: none`, so the pointer passes straight through the button and lands on the very wrapper that opens the tooltip. Disabling a control therefore does not quiet its bubble — **it hands the hover to it**. `FlagItem` put `pointer-events-none` on its own `<a>` as well, which made the path certain rather than incidental.
- **`FlagMenu` inherited the defect wholesale**, since it passes its `disabled` down to every flag : a language menu switched off kept naming each of its languages under the cursor.
- **The rest of the library was audited and holds.** `Button`, `LinkButton`, `MenuLink` and `InputTime` already pass their state to `show`, and `LangDropDown` is closed by `hasMultiple`. `InputAction` is silent too, but for another reason worth writing down : its `tooltip` classes sit **on the disabled `<button>` itself**, which `pointer-events: none` makes unhoverable — there is no wrapper to catch what the button refuses.
- **No new prop was added.** A `disabled` on `Tooltip` would only be `show` negated and spelled differently ; the rule is stated in the JSDoc of `show` instead, where the next caller wrapping a disabled trigger will meet it.

## [0.13.0] — 2026-08-19

**Application — the three spellings of one workaround are gone**

- **Five places wrote a pattern by hand and then repaired what it broke, each in its own dialect** : `text-base-content/10 *:text-base-content` in the sidebar, `**:text-base-content` in the navbar — every descendant, not merely the direct children — `text-base-content/20! *:text-base-content!` in the splash screen with two `!important`, and `*:text-base-content` beside `pattern-topography` on the home page and in the JSDoc example that copies it. Three spellings, one problem : the tint a pattern needs was landing on the element, and the content was inheriting it. They now say `after:text-base-300/20` and nothing else, the same way the generator does since patterns started tinting their own pseudo-element.
- **The `!important` in the splash screen made no sense until the `<body>` was read.** Nothing in `SplashScreen` competes for a text colour — its root gets `cn( 'flex grow flex-col min-h-screen' , className )` and no more. The fight came from one floor up : `<body>` carries `*:text-base-content`, which lands on the splash root, and two `text-*` utilities of equal specificity are settled by stylesheet order. The `!` was buying that order. Once the tint moves to `after:`, the two utilities no longer touch the same property and the `!` has nothing left to win — **its removal is the clearest signal the conversion took**.
- **The `<body>` keeps its `*:text-base-content`, deliberately.** It carries no pattern, so nothing here makes it removable, and a rule whose purpose is not established is not a rule to delete on the way past. It is named here so the next reader starts where this one finished.
- **The navbar is the one to look at twice.** `**:` forced *every* descendant to `base-content`, including any that asked for another colour and lost the tie. Dropping it can give those colours back — an improvement, and still a visible change.

**Navbar — the tooltips of the top bar stop leaving the window**

- **A bar pinned to the top of the window opens its tooltips upwards, into nothing.** The fullscreen and theme buttons carried a name from the accessibility sweep, and a name in a bubble that renders off-screen is a name nobody reads. They open **downwards** now, and **end-aligned** : `tooltip-end` cancels the centring transform and pins the bubble's inline-end edge to the trigger's, so it grows leftwards from a control that already sits at the end of the bar and cannot run past the edge. The property is logical, not physical — in RTL it flips to the other side, which stays right for a button that flips with it.
- **It is set where the buttons are placed, not inside them.** Neither button is inherently a top-right button — they are used in the lab pages too, where opening downwards-and-left would be arbitrary. Placement is a fact about the surrounding bar, so it is stated in `Navbar`.
- **`LangDropDown`, between the two, gets the same line although it never showed the defect** : its `tooltipPosition` already defaulted to `bottom`, which is why it never opened upwards — but its alignment was centred and free to overflow to the right. The three now state the rule together, rather than one of them quietly relying on a default the others do not share.
- **The floating tooltip was not needed.** `Tooltip` has a portaled path written precisely because the daisyUI bubble is blind to the edges of the window ; pinning the end edge of a bubble to a trigger already at the end edge removes the question instead of computing an answer to it, and it costs no portal.

**Effects — a pattern no longer tints what sits on top of it**

- **The tint moves from the element to the pseudo-element the pattern is actually painted on.** `getPatternColor` returned `text-base-content/20` ; it returns `after:text-base-content/20`. The plugin fills a `::after` with `background-color: currentColor` and masks it with the SVG, so that colour was only ever there to feed `currentColor` — but it sat on the element, where `color` is inherited, and **every child came out at the opacity of the pattern**. At `/20` that is very nearly invisible, which is how it was found : a demo cell with two lines of perfectly ordinary text that could not be read.
- **The two rules never meet, and that is the whole reason this shape was chosen.** The obvious fix — `after:bg-*` — sets `background-color` on the same pseudo-element the plugin already sets `background-color` on : same specificity, same target, and the winner decided by where Tailwind happens to order two utilities. `after:text-*` sets `color` instead, which `currentColor` then resolves against. Different properties, no race, nothing to verify in a browser about which one landed.
- **The safelist is not optional here, and the old behaviour was surviving by accident.** The colour is built from a base name and one of three opacities, so it never appears literally in any source file — and Tailwind v4 scans source *text*, comments included. `text-primary/20` existed in the build for exactly one reason : it is quoted in a JSDoc `@example` further up the same file. The classes are now listed in full in a trailing table, the way `themes/effects/shadow.js` lists its shadows — sixteen colours by three opacities, which is every value `getPatternOpacity` can return.
- **A custom `color` has to be scoped the same way** — `after:text-base-300/20`, not `text-base-300/20` — and the JSDoc says so where the option is documented.
- **The demos drop the workaround added a lot ago.** Their patterned containers hold plain text with no colour of its own again, which makes them the place the defect would reappear first.
- **The six hand-written workarounds in the application are untouched, deliberately.** `*:text-base-content` in the sidebar, the app layout and the home page, `**:text-base-content` in the navbar, `*:text-base-content!` in the splash screen — three spellings of the same fix for the same problem. None of them calls `getBackgroundPattern` : they are literal class strings, they keep working exactly as they did, and converting them is a change to the application's own chrome rather than to the library.

**Config — the sidebar's settings now describe the sidebar**

- **`SidebarConfig` documented seven properties ; `Sidebar` reads three.** `backgroundColor`, `backgroundPattern`, `shadow` and `width` were named in the typedef and read by nothing — the fossil of a design that went another way, since the object right underneath expresses all four in its `className` (`bg-base-200`, `w-8/12 lg:w-68`, `pattern-lines-diagonal-right`). Meanwhile `className` and `swipe`, the two keys the component actually uses, were **not documented at all**. The typedef says what is read now, and the reason the surface travels as a class is written down beside it — `navbar` and `splashScreen` do the same, so there is one way to say it and it is a Tailwind class.
- **`version={ { show: false } }` was in the JSDoc example and did nothing.** `<Version />` was rendered unconditionally, and `version` was not even destructured. That is worse than an undocumented option : it is a promise the documentation teaches. `Sidebar` honours it now, on the exact shape it already uses for `navigation`, with `show` defaulting to `true` so nothing moves for anyone who never set it. **`show` exists nowhere else** — `Version` reads its own `ui.version` but has no way to be hidden — which is what made this one worth wiring rather than deleting.
- **`logo` and `homePath` are gone from `Sidebar`, and that is the opposite decision on purpose.** They were accepted and ignored just like `version` — but `Logo` reads `ui.logo` itself and already has `show`, `href` and `className`, so honouring them would have been a *second* address for one thing, needing a rule for which wins. The same reasoning that deleted the four ghosts deletes these two. Nothing changes at runtime : they were ignored before and they are absent now. The `LogoConfig` / `LogoProp` typedefs went with them — a duplicate of what `@configs/ui/logo.js` owns — and the JSDoc example says where the logo is configured instead of showing a property that never worked.
- **Two `noUnusedVariables` errors leave the file with them**, which is how the third case was found at all : the lint had been reporting `logo` and `homePath` as dead the whole time.
- **Found on the way, and it earns the pattern lot its keep** : the tint of a background pattern is worked around by hand in **six** places, in three different spellings — `*:text-base-content` in the sidebar, the app layout and the home page, `**:text-base-content` in the navbar, and `*:text-base-content!` with an `!important` in the splash screen. None of them goes through `getBackgroundPattern`, so they are literal classes that a fix in the generator would not touch — which makes that fix smaller than it looked, not larger.

**Layouts — two properties that were documented and did nothing**

- **`elevation` and `backgroundPattern` were declared, typed in the JSDoc and forwarded to the generator by all four of `Grid`, `Flex`, `Masonry` and `Layout` — and `getLayoutClassNames` destructures a fixed list with no rest parameter, so neither name was in it.** They fell on the floor. No class, no warning, nothing in the DOM. `git log -S` dates them to `c3495f1 First commit` : they have never worked once. **A prop that throws is found in a minute ; a prop that silently produces nothing gets blamed on the Tailwind scanner, on the cascade, on the theme** — anywhere but on the twenty lines of destructuring that never mentioned it.
- **`elevation` becomes `shadow`.** Every other layout property carries the name of the theme module that serves it — `backgroundColor`, `borderRadius`, `gap`, `overflowX`. `elevation` was a Material word with no `elevation` module behind it, and the reader had to guess which of the two shadow generators it meant. Nothing breaks in the renaming, for the exact reason this entry exists : the old name never emitted a class, so nobody can be depending on it.
- **`shadow.js` and not `dropShadow.js`.** `drop-shadow-*` is a filter that follows the alpha of the shape — it is for a glyph, an icon, a cut-out PNG. A layout container is a rectangle, and asking for a filter on it buys a compositing layer to draw the shadow `box-shadow` already draws.
- **The documented type was wrong too.** `{string|number}` — and a number is rejected by `shadows.includes( value )`, which returns `{}` without a word. The set is the eight Tailwind sizes plus `true` for the bare `shadow`, and that is what the four components now say.
- **What comes free with `getShadow` is the pseudo-classes** : `shadow={ { value : 'sm' , hover : '2xl' } }` is a card that lifts under the pointer, written once and passing through the same `getPseudoClassDefinition` as every colour in the library.
- **`backgroundPattern` could not be wired the same way, and that is worth saying because the naive version looks right.** `getBackgroundPattern` returns a **class string**, not a class-definition object like every other generator here. Spread into the object literal by `applyIfDefined` it would have become `{ 0 : 't' , 1 : 'e' , 2 : 'x' … }` — one key per letter, and a fistful of single-character classes in the markup. It travels as its own argument to `cn()` instead, beside `beforeClassName` and `className`.
- **Its position among those arguments is a decision, not an order of writing.** A pattern emits a tint of its own — `text-base-content/20` — and `textColor` emits a `text-*` in the same tailwind-merge group, where the last one wins. The pattern goes **first**, so a `textColor` stated by hand beats the colour the pattern picked for itself. Whoever wants the opposite has the object form, `{ pattern , color }`, which says the tint explicitly.
- **`Table` gains both without a line being written for it**, `getTableClassNames` spreading `...layoutProps` like the others — which is the argument for fixing this in the shared generator rather than four times in four components.
- `/lab/flex` and `/lab/grid` each gain a **Shadow & Background Pattern** section : the scale, the hover form, a pattern on its own, and a pattern given a base colour.
- **`GridItem` gets them too, and it had to be asked for.** It destructures its properties explicitly rather than spreading a rest into its generator — which is a deliberate design and not an oversight, since a cell chooses what it exposes — so the shared fix reached it through no door. On a cell the two properties say something a container cannot : *this* tile is raised, *that* one is textured, which is the difference between a flat bento and one with a lead tile. `/lab/grid` shows exactly that, and the page's props table gains both.
- **A patterned container tints its own content, and that is worth knowing before it is met.** The plugin paints the pattern on an `::after` in `background-color: currentColor` and masks it, so the colour class exists only to feed that `currentColor` — and it sits on the element, where **everything inside inherits it**. Text dropped into a patterned container with no colour of its own comes out at the opacity of the pattern, which at `/20` is very nearly invisible. It is said now in the JSDoc of `getBackgroundPattern` and on the page where it is met, and the demos state their colours. **The real fix is a candidate for its own lot** — colouring the pseudo-element with `after:bg-*` rather than the element — and it turns on a cascade order that has to be seen in a browser rather than reasoned about.
- **One neighbour is deliberately left for its own lot** : [`@configs/ui/sidebar.js`](src/@configs/ui/sidebar.js) documents a `backgroundPattern` that nothing reads — the same defect, one floor up, and one that wants an audit before a line is written.

**Layouts — `GridItem`, a cell that can say where it sits**

- **`Grid` has always described the container and nothing described the child.** Columns, rows, flow, gaps, alignment — all of it was there, and then a cell that had to cover two columns fell back to a literal `col-span-2` written in the calling code. The demos are where it shows : the « Grid as Article » block of `/lab/grid` was building a header-main-sidebar-footer layout out of hand-written classes, which is exactly the layout a grid component is for. It builds it out of `GridItem` now.
- **The work had been started and left.** `themes/layout/colSpan.js` was already written — responsive, validated, its Tailwind safe-list table typed out in full at the bottom of the file — and imported by **nothing** : no component used it, and `themes/layout/index.js` did not even export it. In the same vein `getLayoutClassNames` has carried `alignSelf`, `justifySelf` and `placeSelf` from the start, three properties that only mean something on a grid or flex *child*, with no child component able to reach them. This lot is mostly the act of connecting what was already built.
- **Three generators join it** — `rowSpan`, `colStart`, `rowStart` — on the exact patron of `colSpan` : a `create( value , { prefix , important } )`, an exported array of valid values, `getResponsiveDefinition`, and the safe-list table in a trailing comment, which is the convention of `themes/layout/` where `themes/border/` and `themes/components/` use a `@safelist` block in the JSDoc.
- **The ranges are deliberately asymmetric, and the reason is a cost somebody else pays.** `colSpan` reaches 12, `rowSpan` stops at 6 ; `colStart` reaches 13, `rowStart` stops at 7. Every one of these classes is emitted for six breakpoints whether an application uses it or not, and it lands in the bundle of **every consumer scanning `node_modules`** — 180 new classes here, 252 for the symmetric version. Twelve columns is a grid convention ; seven rows is not a layout anyone has asked for. **The start values go one past the spans on purpose** : twelve columns have thirteen grid lines, and the thirteenth is the only way to pin a cell to the right edge.
- **Classes rather than CSS variables**, which is how some libraries carry spans and how this one will not : an inline `style` cannot hold a media query, so a span expressed as a variable is a span that cannot be responsive. The safe-list is the price of `colSpan={ { xs: 1, md: 2 } }` working at all.
- **`getGridItemClassNames` prepends no base class**, where `getGridClassNames` prepends `grid`. A container is a grid by definition ; a cell is whatever display it is given.
- **`as` takes a component, so `<GridItem as={ Card } colSpan={2} rowSpan={2} />` is the whole of a bento card** — placement on the cell, shell on the card, card props travelling through `rest`. It is the reason no `BentoCard` was written : `Card` already has the figure, the `image-full`, the title, the actions and the heading level, and a second component wrapping it would only have had a `className` to add.
- **New `container`, off by default.** Spans answer to the viewport — a four column grid only exists past `md` — but a cell's *content* answers to the cell : a 2×2 hero and a 1×1 cell sit at the same viewport width and at two very different widths of their own. `container` opts the cell into a container query so its content can respond in `@md:` instead of `md:`, which is the lesson the scheduler chantier already paid for. It stays opt-in because a containment context has side effects nobody asked for.
- **`colStart` / `rowStart` and `flow="dense"` move a cell on screen without moving it in the DOM**, and the DOM is what a screen reader reads and what the tab key follows. That is said in the JSDoc and on the page rather than left for someone to discover : reorder the children when you can, and place them only when you cannot.
- **`/lab/grid` gains a `Grid Item` section** — spans, explicit placement including a deliberate overlap, the responsive form, the same six cells with and without `dense` so the backfilled hole is visible, cell alignment, a real bento of `Card`s, and two cells at one viewport width proving what `container` is for.

**Accessibility — every icon-only button now says what it is**

- **A sweep of all 103 buttons in `src/components` and `src/display`**, comments and JSDoc excluded. Most carry their name as visible text and needed nothing ; `Button` has emitted `aria-label={ title ?? i18n.title }` all along, so the mechanism was never missing — what was missing was a handful of components never filling it.
- **`FullscreenButton` and `ThemeButton` had no accessible name at all.** Two swaps of two icons with no text : announced as « button », full stop. Each now carries a default `path` — `components.buttons.fullscreen` and `.theme` — on the very pattern the eleven existing button locales already use. The theme toggle says what it **does** rather than what it will become : « Basculer le thème » is true in both directions, where « switch to dark » would be wrong for the frame before the theme is known, and a name that changes under a focus is one a screen reader may read twice.
- **`Alert`'s close cross** gets a name too, with `closeLabel` and `path` to override it — `Modal` and `Popover` had theirs, the alert did not. The glyph is `aria-hidden`, and the label goes on both `aria-label` and `title` : one for a screen reader, the other for a pointer.
- **A `DockItem` hiding its label** rendered its icon alone. The label it was already given is now read out when it is not printed — and left alone when it is, since a name repeating the text beside it is said twice.
- **`DisplayDropDown`'s trigger** had a native `title` only, which is a fallback name rather than a stated one. It now carries both.
- **The JSDoc examples of `Button` and `ListRow` taught the defect** — `<Button icon={ MdSearch } shape="circle" />` with nothing naming it is what gets copied. They name their buttons now, and the one that is icon-only says why.
- **No development-time warning was added**, deliberately : the convention that a concrete button ships a default `path` is already followed nine times out of nine — `LessButton`, `MoreButton` and the seven built on `MotionButton` all carry theirs, which reaches `Button` through the wrappers untouched. `InputButton` and `MotionButton` are generic bases and stay unnamed on purpose : their name belongs one level up, where the button knows what it does.

**Components — `Calendar` — a month that fills what it is given**

- **A day cell is no longer a fixed square.** `btn-square` sets width *and* height in pixels, so a month shrink-wrapped and could never be given a width : put in a wide card it sat against the left edge, and the `SlotPicker` built last week had to centre it as a consolation. The seven columns are now `minmax( var(--cal-cell-min) , var(--cal-cell-max) )` and the cell takes its column, square by ratio.
- **The floor is measured, not chosen.** `.btn-sm` sets `--size: calc( var(--size-field) * 8 )` and `.btn-square` makes that the width, so the floor is written as that same calculation rather than as `2rem` — it keeps following the theme, exactly as `rounded-field` does. **It is what guarantees the non-regression** : where nothing imposes a width — the `w-fit` panel of a picker's popover — a `minmax()` track reports its min, so the grid falls back to seven of these and the calendar is pixel-for-pixel what it always was. The three pickers were not touched.
- **New `cellMax` and `cellMin`**, carried as **CSS variables on the root rather than as generated classes** : a class holding a computed length has to survive the scanner that emits it, and a value coming from a prop never does — the reasoning `Aura` already follows for its duration. A number is pixels ; anything else passes through.
  - **Setting `cellMax` to the floor stops the month growing**, which is how the behaviour is turned off. One prop, two uses, and no second switch to explain — a boolean would have been wrong anyway, since the `SlotPicker` wants the month fluid *when it is stacked* and natural beside its slots, which is a container query and not a flag.
- **Three things had to follow, and none of them is optional** — they are defects the change itself creates. The **quick month and year grids** lose their fixed `sm:w-60`, which would have made the panel shrink the moment the header was clicked and jump back on picking ; **two months share the width** they are given rather than the first taking it ; and the cell drops `.btn`'s own `height` and `padding-inline`, without which it comes out wider than it is tall.
- **Two months sit further apart.** One rem was enough between two content-sized months ; now that each fills its half, the space between them is all that tells the eye where one ends and the next begins.
- `/lab/dates` gains a **Width** section : a box to drag wider, the same month at three ceilings including the one that switches it off, and the two-month case at full width.

**Components — `scheduler` — what is *free*, which is a different question**

- **New `helpers/schedule/computeFreeSlots`**, pure, verified with 27 assertions. Every other module of this family reads what is scheduled and places it ; this one reads the same two things — the hours something is open, and what already sits in them — and answers with the gaps. **Booking an appointment is not editing an event** : there is nothing to edit yet, and the whole problem is finding where the new thing may go.
  - **It consumes `OpeningHoursSpecification` through the lot-8 reader**, unchanged. A second way to say « open on Tuesdays from nine to six » would be two of them to reconcile the first time a payload said it once.
  - **Silence is not an opening.** A resource declaring no hours gets **no slots at all** — the timeline shades the complement of what is declared and therefore shades nothing when nothing is said, but offering an appointment needs the opposite, a *positive* statement. Without one, three in the morning is bookable. **`defaultAvailability`** says « nine to six » once, for everything that stayed silent.
  - **The buffer inflates what is taken, never the opening bounds.** A quarter of an hour of cleaning after a booking is not a quarter of an hour of cleaning after the doors open — taken off the bounds instead, it would eat the first slot of the day, which nothing precedes. There is an assertion whose only job is to catch that.
  - **A slot starts at the opening, not at the round hour** : a room opening at 09:10 offers 09:10, 09:40, 10:10. Rounding would invent a rule the data never stated, and lose the first slot doing it. And **a slot that would run past closing is not offered** — the half of this class of bug that everyone writes and nobody tests.
  - **`granularity` is separate from `duration`.** Finer, the candidates overlap : deliberately, and that is what real booking systems do. Equal, they follow one another — the default, and the simple case.
  - **`now` is a parameter and the clock is never read inside.** A pure function reading the time is neither testable nor replayable, and reading it while rendering is a hydration mismatch on every load — the lesson `useNow` carries. `lead` adds the notice an application requires.
  - **`computeFreeSlotsByResource`** answers the same question of several rows at once, because the busy list has to be split per resource first — which is where the mistake is otherwise made. Each row is read for **its own** hours, so a workshop opening at two simply starts later with nothing to declare, and a row with nothing free **stays in the answer** : « that room is full » is an answer.
- **New `SlotPicker`** — a month, and the free slots of the day it points at, side by side or stacked according to **the component's own width**. `groupBy="halfDay"` splits at noon ; `resources` gives one group per row ; `markEmptyDays` strikes out the days with nothing free, which costs a scan of the month shown and is therefore asked for rather than assumed. It **reports and does not book** : `onChange` hands back `{ start , end , resourceId? }` and stops there, the identity of a new object coming from the server exactly as it has since events became creatable.
- **New `SlotPickerPanel`** — the same picker in a window that has to be answered. **A shell changes the contract** : inline, a chosen slot is reported at once ; in a modal there is nothing else on screen, so the selection is a **draft** until the footer confirms it. A window that booked on the first tap would punish a mis-tap, and one that only highlighted would leave a reader unable to tell whether anything had happened. The chosen time is written **in the footer**, where a thumb reads it without hunting the grid for a highlighted button three rows up.
- **`busy` is taken as given, and the demo says out loud where the filtering belongs.** A cancelled booking still blocks until it is dropped — and **an all-day entry blocks the whole day**, midnight to midnight, which is the one that surprises everybody : the library's programme carries an exhibition running from the 10th to the 17th, and handed over as an occupation it empties the picker for that entire week. A correct answer to a badly-posed question, since an exhibition in the hall does not stop a room being booked at two. Whether either really holds a slot is a business rule and not arithmetic, so it stays with the application — and it is now written in the JSDoc of both, in the group's guide, and under the demo.
- A sixth lab page, `/lab/schedulerSlots`, on the fixture the family already has : the library's three rooms with the hours the timeline already shades with, and its programme as the busy list — read through `fromSchemaList`, since a normalized record is already the `{ start , end }` the picker wants. The rooms keep **weekday hours**, so a week-end is a day with nothing free and `markEmptyDays` has something to strike out ; `hidePast` is off across the page, the payload being dated August 2026 and therefore entirely past — which is exactly what turning it off is for.
- The group's guide gains the component it was written a lot too early to know about, and the helper table gains `computeFreeSlots`.

**Wiki — `components/scheduler`, the group's guide**

- **New [`wiki/components/scheduler/README.md`](wiki/components/scheduler/README.md)** — what the group is, what it is deliberately **not** (`Calendar` and the seven date inputs *choose a date* ; the six `Sortable*` and `Kanban` *reorder a list*, and what a scheduler drags is a coordinate, not a rank), which view answers which question, the seven rules that hold across it — each of which cost a defect to learn — four recipes, and a gesture table saying for every action what a **mouse**, a **finger** and a **keyboard** each do, which no JSDoc gives in one glance.
- **New [`wiki/components/scheduler/schema-org.md`](wiki/components/scheduler/schema-org.md)** — the page one opens while wiring an API. The single idea the whole adapter rests on (**it reads properties, never `@type`**, which is what makes a house subtype work undeclared), identity, and the four traps of the vocabulary : a bare `Date` **is** the all-day signal and its end is inclusive where a date-time's is exclusive ; a `Schedule` bounds its *validity* with `startDate` and gives its occurrences' *hours* with `startTime`, two axes constantly conflated ; a `Reservation` carries no dates at all and its subtypes disagree on where they live ; and a span must be written back under the properties it was read from. Ends on how to extend it for a type of your own — the short answer being that there is nothing to declare.
- **The accessibility section says what is refused, and why** : no `role="grid"`, no arrow navigation between blocks or month cells, no keyboard move for an all-day chip, no touch handle. Half-kept promises are worse for a screen reader than absent ones, and a guide that lists only what works is how they get made.
- **Both pages inventory the pure half** — twenty `helpers/schedule` modules and six hooks, one line each — which nothing listed until now, though it is the part usable with no component at all. Still **no props tables** anywhere : the JSDoc is the reference, and a copy diverges within two commits.
- The wiki index and the root `README.md` follow ; the index's convention gains the case a second page beside a group's guide is legitimate — a subject that would otherwise swallow it — as against a page per component, which would only be the JSDoc copied.

**Components — `scheduler` — the keyboard, and saying out loud what a screen shows**

- **The focus is visible.** Every event in every view has been a `<button>` for several lots and **not one of them showed where the focus was** — tabbing through a week was a walk in the dark. One outline for the family, taken from `barList`'s, and drawn **inside** a placed block : an outline offset outwards lands on the card next to it, so on a busy day the ring of the focused block reads as a border of its neighbour.
- **New `helpers/schedule/describeEvent`, and every block now says what it is.** A card prints a title and a start ; read out loud that is half an event, with no end, no day and no cancellation — and a month cell announced « 12 », which is not even a date. One function writes that sentence for the label and for the tooltip, because the moment it is written twice it says two different things, and nobody reads both. `describeSpan` is the panel's own `formatSpan`, moved there rather than copied. Verified with 25 assertions, French and English.
- **An event can be moved and stretched from the keyboard.** On a focused block the arrows shift it by a snap step, `Shift` and an arrow pull its closing edge, and the arrows across the axis change its day — or, on a timeline, its resource. **Nothing is written before `Enter`** and `Escape` puts it back : a key that committed would turn crossing a morning into ten writes, ten round trips and ten chances for one of them to fail halfway. It is the contract the drag already had.
  - **The arrows follow the layout, not the indexes.** In a right-to-left reading the column on the right is the earlier one, and someone looking at the screen presses towards what they can see.
  - `useTimeDrag` gained `adjust()` **and no second preview** : the keyboard writes into the very state the pointer does, so a view draws one thing and never learns which of the two put it there. Two builders would have drifted apart by the second fix.
  - The permissions are the same ones : a locked event, an occurrence of a recurring rule and a `movable` left off all refuse the arrows exactly as they refuse a drag.
- **A live region, the first in the library.** A block that moves is an answer to whoever can look at it — the focus has not gone anywhere, so a screen reader has no reason to say a word, and an `aria-label` changing under a focus already there is not reliably read either. Every keyboard step is announced, and so is every committed change whatever gesture made it : moved, resized, created, deleted. The sentences are **templates** (`'{event} moved to {when}'`) rather than words concatenated in the component, because a sentence read out loud needs its own word order in each language.
- **The structure says what it is, and refuses what it is not.** The grid and the timeline are named regions ; a day column and a resource row are named groups, so a reader landing on a block knows which day or which room they are in ; the hour gutter, the ruler, the rules, the now marker and the drag handles are hidden from the reader, being decoration that would bury what they came for. **No `role="grid"`** — that role promises navigation from cell to cell, and a promise an interface does not keep is worse for a screen reader than no promise at all. What is not done is written down as not done.

**Components — `scheduler` — the finger, and one prop for « the reader may change this »**

- **New `interactive` on `Scheduler`** — one prop turning on `movable`, `resizable`, `creatable` **and** `details`. The four rather than three : without the panel, `resizable` promises a finger a gesture it cannot make, since the handles are eight pixels wide and only exist under a hover. Each of the four still wins when it is passed on its own, so `interactive` with `resizable={ false }` is a calendar one may move things around in but not stretch.
- **⚠️ Defect fixed : the agenda could not open anything.** `Scheduler` never passed `onEventClick` to `SchedulerAgenda`, and its rows were neither buttons nor clickable — so on a phone, which is shown the agenda by default, **a booking was unreachable**: `details` opened no panel, and there is no axis to draw on nor edge to pull to compensate. A row is now a `<button>` where something listens, and stays a paragraph where nothing does. A `renderEvent` block is untouched : a custom row is the application's markup.
- **A tap that dwells is a click, not a one-step range.** A finger has no way of pointing at an empty slot other than pressing on it, and a press that lingers is exactly what a long press is made of — so the gesture ripened into a creation nobody asked to draw, and produced a fifteen-minute event where the very same tap with a mouse produces `createDuration`. `useTimeDrag` now gives a creation that **never left the step it landed in** the slot it fell in and the length a click is worth, which is what the lane's own `onClick` already did. Same rule on the time grid and on the timeline.
- **The month can be filled in** — `creatable` puts a create in the **day panel**, not on the cell. A cell opens its day, and a day carrying three bookings has to be readable before anything is added to it ; making an empty cell create and a busy one open would be two gestures wearing one costume. What it creates is **an all-day event on that day** : a month has no hours, and deciding that an appointment starts at nine would be an invention — the form that opens next is where an hour is chosen.
- **A create command in the toolbar**, as soon as `creatable` (`showCreateButton` removes it). Drawing a range is a pointer gesture and three of the five views cannot offer one ; it is also the gesture a keyboard has no honest equivalent for — a focusable empty column would be seven tab stops a week, each guessing an hour. So **creating is a command**, in the one place every view shares. It aims at the next whole hour of the day being looked at, and the form corrects it. The clock is read in the handler and never during a render.
- **`allDay` travels with a creation.** `useEventEditor` reads it off the range, and the plain-object patch now carries the flag itself — without it, ticking « all day » moved the bounds and said nothing about what they had become, so the record came back timed.
- The tooltip demo gained the case that was written and never shown : **a floating bubble inside a `<dialog>`**, which is what the portal into the top layer exists for.

**Components — `Tooltip` — a bubble no overflow can cut**

- **New `float` prop.** DaisyUI draws its tooltip in a pseudo-element of the trigger : that is what makes it free, and what makes it **clipped by any ancestor hiding its overflow** — a scrolling list, a table cell, a block truncating its own title — and blind to the edges of the window, so near one it leaves the screen rather than flipping. Neither is a prop that was missing ; both are properties of where the bubble lives. `float` moves it into a **portal** and places it against its trigger. **The CSS path stays the default** : it costs nothing and is right wherever nothing clips it.
  - **It portals into an open `<dialog>` when the trigger is inside one.** A modal dialog paints in the browser's top layer, above every `z-index` there is, so a bubble on the body would be under it — the same reasoning `Popover` already follows.
  - **Measured, not estimated.** A tooltip's size is its text's, known only once rendered ; guessing it puts the bubble a few pixels off and, near an edge, makes it flip the wrong way. The first pass is invisible, the second is placed.
  - **The look is daisyUI's, taken from its stylesheet rather than approximated** : `.875rem` on a `1.25` leading, centred, `max-content` width capped at twenty rem, and its own ten-by-four wave for the tail. A rotated diamond beside a daisyUI bubble reads as a different component.
  - **The fill comes from the theme's variables, not from utility classes.** DaisyUI writes `color: var(--color-neutral-content)` in its stylesheet and never a utility, and for a portaled element that is the sturdier choice : a class has to survive the scanner that generates it and the merge that combines it, a variable is read at paint time and can be dropped by neither.
- **New `hooks/useHoverIntent`.** A tooltip opening the instant a pointer touches its trigger turns a row of eight blocks into eight bubbles flashing in sequence. The delay belongs on the way **in** only — once a bubble is up, the reader asked for it, and taking it away must feel immediate. **Focus opens it at once** (a reader who tabbed there has already committed) and **touch never does** : there is no hovering on a touch screen, and a tap has somewhere better to go than under a bubble.
- **New `themes/helpers/placeFloating`**, pure and verified with 7 assertions : preferred side, the flip when it does not fit, the clamp at either edge, a bubble wider than the window, and the case where neither side has room. All of them are what « aligns elegantly depending on where you are in the page » actually amounts to, and none of them is visible in a screenshot.
- `role="tooltip"` and `aria-describedby`, and the trigger's own handlers are **chained** rather than replaced — a trigger is very often the element that also drags or clicks, and a bubble left hanging over a gesture in progress is the bug that arrangement invites.
- **The scheduler's cards and blocks now use it**, in the time grid as in the timeline : `tooltip` was the browser's own precisely because the themed one would have been cut off twice. **New `tooltipColor`** sets the bubble's fill — **one colour for the whole scheduler, never one per event** : an event's colour is as often a free CSS value as a token, and nothing guarantees a text is legible on it. Only a token and its `-content` pair are a contrast the theme promises, which is the rule the month view already taught us.

**Components — `scheduler` — the resource timeline**

- **New `SchedulerTimeline`, and `timeline` joins `builtViews`.** The week grid with its axis pivoted, which was the second decision of the whole family and is now the one that pays : **`layoutOverlaps` comes back unchanged** — what it returned as columns sharing a width becomes lanes sharing a row's height. Two bookings of the same room at the same hour cannot share the width, because the width is the time.
- **`useTimeDrag` gained an `orientation` rather than a twin.** One projection, two axes : the coordinate that carries time, the one that names a lane, and the edge of the axis that is its zero. The four gestures of the previous lots work on the timeline without a line added. Its geometry is now named `offset` / `size` along the axis and `lead` / `span` across the lane — after neither `top` nor `left`, since a grid and a timeline read the same preview upside down from each other.
- **New `createSpanScale`.** A timeline has **one continuous axis** where a grid has a day repeated per column, so an event crossing midnight is one bar and never two. It answers the same questions as `createTimeScale` and ignores the day argument its cousin needs — which is what lets one hook drive both.
- **Two scales, and the window decides** — `timelineDays` gives a day of hours or a week of days, exactly as one time grid already serves Day and Week.
- **New `resources` prop, and `helpers/schedule/resources`.** A list of events cannot supply what a plan needs : **the order** (a grid that rearranges itself as bookings come and go cannot be read twice), **the empty rows** (a room free all day is an answer, and deriving rows from bookings is what makes that answer disappear) and **the names**. Derivation stays as a fallback — useful to look at a payload, never to plan with. An event pointing at a row nobody declared still lands somewhere rather than vanishing.
- **Moving a card to another row changes its resource**, and **no schema.org property means « resource »** : an accessor read it, and inverting an accessor is not something a library can guess. Plain objects write `resourceId` ; schema mode reports the new row in the change descriptor for the application to write, unless **`setResourceId`** says how.
- **New `helpers/schedule/openingHours`** — `OpeningHoursSpecification` read as it stands, because inventing a second way to say « open on Tuesdays from nine to six » would leave two of them to reconcile the day the slot picker needs the same answer. It shades, and computes nothing : free slots are a different question. **A resource declaring no hours is not shaded at all** — silence is not a closure. Two touching rules are one opening, so `09:00–12:00` and `12:00–18:00` do not print a closure at noon nobody declared.
- **The palette legend leaves the backlog**, where it had been waiting since the palette lot for a source to give resources names. The demo builds it on `MetricLegend` from the same declared list, in the same order.
- **`tooltip` says what a block tells on hover** — `false` removes it, `( event ) => string` writes it. Deliberately the browser's own rather than the themed one : a themed tooltip lives in a pseudo-element, and a block clips its own overflow to truncate its title, so it would be cut off — and cut off again at the edge of the scrolling area.
- **It opens on the working hours, not on midnight** — `scrollTime`, the lesson the time grid learned two lots ago. The bounds stay whole, since narrowing them would hide a night shift ; only the scroll position moves, which costs nothing to correct and everything to miss.
- **A day label sits in the middle of its day, an hour mark on its hour.** Centring both the same way put « Tue 11 » on the boundary between Monday and Tuesday, and lost the left half of the very first mark off the edge of the axis.
- **Under twenty-six pixels a block prints nothing but its colour**, and **writes its title beside itself** the way a Gantt chart labels a task — a sibling rather than a child, since the block clips its own overflow, and inert so it never comes between the reader and the bar. A week of days makes an hour worth a handful of pixels : arithmetic that is right and a rendering that is not, since the padding, the radius and the inline rule turned a legitimate sliver into what looked like a fault. **`showNarrowLabels`** turns those labels off for a dense plan, where neighbouring ones would run into one another and say less than the bars alone.
- Verified with 14 assertions over the two new pure modules before handing over — the order, the empty rows, the orphan row, the merging of touching openings, and the closure that must not be invented at noon.

**Components — `scheduler` — writing an event**

- **⚠️ Defect fixed : a span was written back under the wrong properties.** `toSchemaPatch` always emitted `startDate` / `endDate`, which was right while only `Event` was readable. Since reservations became readable, moving a lodging booking wrote `startDate` onto an object whose dates live in `checkinTime` / `checkoutTime` — and since the reader tries `startDate` first, the object was left with **two legal spans contradicting each other**, the newer one silently winning. `toSchemaPatch` now takes the property names, and the record's `span` supplies them. A `TaxiReservation`, which names a pickup and no end, gets no invented end property.
- **New `useEventEditor`** — the draft, the validation and the single patch, without an interface. **The draft is not the event** : nothing is written before `submit`, the event does not move while its form is being filled, and abandoning costs nothing — which is the whole difference between an editor and a gesture. What comes out is only what changed, **spelled the way it was read**.
- **`SchedulerEventPanel` gains an edit mode**, in the same shell : two components would share the placement, the header and the footer, then diverge at the first fix. `Edit` appears only where the permissions grant it, and the footer follows the mode.
  - **Deleting confirms in place** — the button becomes `Confirm` and forgets after four seconds. A modal inside a modal is a dead end.
  - **Creating is editing an event that does not exist yet** : a drawn range whose `onEventCreate` returns nothing opens the same form, already filled with that range, and saving adds it. The one-line path of lot 6 — return an object and it is added — is untouched.
- **The date and time controls of the form open as a modal, not as a dropdown** (`pickerDisplay`, `'modal'` by default, overridable per descriptor with `display`). The form is a panel that scrolls, and an anchored dropdown inside a scrolling panel is the one arrangement that goes wrong. `Popover` finds the open `<dialog>` the form lives in and portals into it, which is what keeps the picker above the top layer instead of under it.
- **New `SchedulerEventField`** routes every type to a control the library already ships : `Input`, `TextArea`, `Select`, `Checkbox`, `InputDateTimePicker`, `InputDatePicker`, `InputUrl`, `InputEmail`, `InputColor`. **The colour offers the theme's tokens first**, because those are what a theme actually guarantees — they follow it into dark, where a hex value picked in daylight does not — with a free colour underneath.
- **Two things the editor refuses, and neither is a shortcoming.**
  - **Dates belonging to a linked object.** A reservation does not own the hours of the concert it points at ; rewriting them would reschedule that concert for everyone who booked it. Shown, locked, and said out loud. The gestures refuse it too, and it is **one predicate** — the day a special case genuinely needs the nested write, it is an option rather than a rewrite.
  - **Object values.** A `Place` put through a text field comes back a string, the `@type`, the identity and the address gone with nothing looking broken. **`editable : true` on the descriptor lifts the lock** and says the application supplies a control of its own through `renderField` — which the demo shows with a select of rooms handing back a whole `Place`.
- **A descriptor may be `editOnly`** — worth changing, not worth printing. A colour is the plain case and the default : `#EF4444` tells a reader nothing the dot beside the title has not already said.
- **The dot beside a title now carries a token colour too.** It only ever read the inline style, so an event coloured `info` showed grey while one coloured `#EF4444` showed red. **New `resolveDotColor` and `dotMap`** give the eight tokens at full strength — `colorMap` washes its fill to 20 % so text stays legible on top of it, and on six pixels that wash is indistinguishable from grey. The month view's density dots had the same defect and are fixed with it.
- **Saving goes back to reading, updated**, rather than closing everything : the panel underneath is the answer to « did that take ? ». A creation still closes — there is nothing underneath to return to, and the event has just appeared on the grid.
- **The header says what is being done while editing** — `editTitle` / `createTitle`, from the locale and overridable, because an application that books appointments does not edit « an event ».
- Validation stays to what a library can honestly check — a required field, an end after its start — and `validate( draft )` carries the rules only an application knows.
- The month demo finally exercises **`weekStartsOn`**, which has driven the week columns, the month grid and its headers since lot 2 without any example ever showing it.

**Components — `scheduler` — reading an event, and who is allowed to**

- **New `SchedulerEventPanel`**, and `details` on `Scheduler` to open it on a click. Consulting is not editing, and it is the common case — a booking is looked at far more often than it is changed — so the panel reads first and says what it knows plainly.
  - **It is a `Modal`, so it has placements.** `middle` by default and full screen below `md` ; `placement="end"` turns the same panel into a side sheet that leaves the calendar visible, `bottom` into a tray. None of that is this component's code.
  - **Built in *and* composable.** `details` wires it up, `onEventClick` keeps firing, and the component is exported for a window of your own — with `fields` as a **function of the event** (one set of rows per subtype), `renderField` for one row and `children` for the whole body.
- **New `getEventPermissions`.** One accessor — `'read'` / `'edit'`, or `{ read , edit , move , resize , remove }` — because rights answer a single question and five accessors would ask it five times. It gates the panel **and the gestures** : a read-only event neither drags nor stretches, and the mutators refuse it too, so application code cannot walk in through the back door. **New `permissionsOf` and `canResize` on `useScheduler`.**
  - **It hides nothing, deliberately.** Nothing is filtered out of the views : an event withheld client-side is still in the payload, so dropping it here would look like protection while being none. What is not to be shown is not to be sent.
- **New `helpers/schedule/datePairs` — a `Reservation` becomes readable.** The subtypes disagree on where the span lives, and they disagree on purpose : a table is booked for a `startTime`, a room from a `checkinTime`, a taxi at a `pickupTime` with no end at all, and a flight has no dates of its own because they belong to the flight it points at. So the answer stays structural, like the rest of the adapter — **an ordered list of property pairs, tried in turn, extended by whoever has a subtype of their own**, plus an `unwrap` list for the objects that hold the dated one. Still no `@type` read anywhere.
  - **`reservationStatus` is read as its own vocabulary**, since `readStatus` would have answered `scheduled` to all of it — including to a cancellation. Only what genuinely maps is mapped : the normalized status decides how a block is *drawn*, not what it means to a business, and a pending booking has no honest third way of being drawn. **New `getStatus`** hands the question over entirely.
  - The record gained `span` — which properties its dates were read from, and on which object — which is what lets an editor write back in the spelling it read.
- **`configureDayjs` gains `localizedFormat`.** Without it `LL` and `LLL` are not formats, they are the letters themselves — a date printed as « jeudi LL ». They are also the only way to write a date in the order a locale actually uses, so anything spelling one out needs them.
- **An event is named by what it points at, when it has no name of its own.** A reservation very often carries none : what has a name is the concert, the inn or the restaurant it links to. The linked object is asked **even when the dates were found on the reservation itself** — precisely the case a lodging booking presents, with its own `checkinTime` and a name that only exists over in `reservationFor`.
- **No stand-in title.** An event that names itself heads its own panel ; one that does not is better headed by nothing than by the word for nothing.
- **The event's colour sits beside its name, in the header**, rather than in front of the date. In the body it indented the first line by its own width, and every label under it stopped lining up with anything.

**Components — `Modal` — a header with no title**

- **The close button now holds the end of its row even when there is no title.** It was the only child of a flex row and sat at the *start* of the header, which is the one place a close button never belongs. A titled header is unaffected — its `flex-1` title was already doing the pushing.
- **A side panel is sized by `width`, never by `maxWidth`** — daisyUI sizes `start` / `end` placements by their content, so the panel supplies a sensible one rather than letting the box follow its own longest line.
- **New `helpers/schedule/eventFields`.** The hard part of a panel is not its layout, it is **reading a value without knowing what it is** : `location` accepts plain text, a `Place`, a `PostalAddress` or a `VirtualLocation`. A panel printing `[object Object]` over real data has failed at its only job, so everything goes through `formatValue` — and what it cannot name is drawn as nothing rather than as noise. A row with nothing in it costs the reader more than an absent one.

**Components — `scheduler` — stretching and drawing**

- **New `resizable` prop.** A block's edges are pulled from a handle that appears along them. Two rules decide whether a handle is there at all : an edge is only offered **where it is real** — the middle day of a three-day event has no start to pull and the last has no end — and **a card under 28 px shows only its closing handle**, since two eight-pixel strips on a twenty-four pixel card would leave eight pixels to take the block by, giving the resize by taking the move away.
- **New `creatable` prop.** A range drawn on an empty column becomes a new event, and **a plain click is a range of `createDuration`** rather than a second callback : the activation threshold already tells a click from a drag, and asking for a rectangle to book eleven o'clock would be a needlessly precise gesture.
  - **The identity of a new event is the application's, never this library's.** An invented id is an invented collision, and the real key comes from the server. So `onEventCreate({ start , end })` reports the range and **what it returns decides** : an object is added, nothing at all means the application took it from there — which is exactly what opening an editor looks like. Mind that `x => ({ … })` returns the object and `x => { … }` returns nothing.
  - A range drawn in one flick is given the shortest length the grid accepts rather than refused : it is a real intent, not a mistake.
- **New `isEventResizable`**, falling back to `isEventMovable`. The recurrence guard applies to a stretch exactly as it does to a move.
- **`useTimeDrag` now carries four modes rather than spawning three hooks.** Moving, dragging either edge and drawing a range are the same calculation differently anchored — each turns a pointer position into a `{ start , end }` pair. Written apart they would have been three previews, three clamps and three places to fix the same bug. **Only a move changes day** : an edge that jumped columns as it was pulled, or a range that slid sideways as it grew, could not be aimed at all.
- **Stretching and drawing are for pointers that hover, and say so.** A finger cannot aim at an eight-pixel handle, and drawing a range with one would fight the page scroll. The handles are hidden **and inert** under `hover: hover` — a handle that only *looked* absent would still swallow the press meant to move the block — and the touch equivalents belong to the editor. The keyboard path for creating is a command and not a focusable column ; it is not claimed before it exists.

**Components — `scheduler` — moving an event**

- **New `movable` prop, off unless asked for.** A timed block in the day and week views can be dragged to another hour or another day. Everything the write needs was already there — `moveEvent`, its optimistic revert, `timeScale.timeAt()` and `snap()` — and what was missing was only the gesture.
  - **The gesture is written in pointer events, not in a drag-and-drop library.** A drag-and-drop library reorders a list ; a scheduler drags a **coordinate**. Every calendar that lets an event be moved or stretched — FullCalendar, MUI X, Bryntum — writes that by hand for the same reason, and the resize to come needs the same primitive : one engine on one surface rather than two fighting over the same block.
  - **Nothing is laid out again before the release.** The original stays where it is, greyed, and a single preview follows the pointer. Re-sharing the overlap columns on every frame would be correct and unusable — the blocks around the pointer would shuffle mid-gesture and the one being dragged would jump out from under the finger. The layout settles once, from the committed values.
  - **`snapMinutes` (15 by default) is independent of `slotDuration`.** A grid ruled every half hour while a drag lands on the quarter is the usual arrangement.
  - **The day comes from hit-testing the columns**, not from dividing the width : the columns keep a floor and the area scrolls, and the writing direction may be right-to-left. Neither has to be thought about again.
- **New `isEventMovable` accessor.** Whether the application lets go of an event — a past slot, a cancelled booking, a lock of its own. **The recurrence guard applies whatever it answers** : an occurrence of a recurring rule is never offered as draggable, since writing the patch would move the whole series. A gesture that would quietly do nothing on release is worse than one that was never offered — the reader is left believing the move was saved. **New `canMove` on `useScheduler`** is where that question is answered.
- **New `hooks/usePointerDrag`** — the gesture, knowing nothing of what it drags.
  - **An activation threshold**, so a press that never travels is still a click and an event does not open *and* move on the same gesture.
  - **A long press on touch**, because a finger cannot hover and also has to be able to scroll. Until the press ripens, scrolling wins ; the first real movement calls it off. Once the drag is on, the scroll is refused from a **non-passive `touchmove` listener** — which React's synthetic handlers cannot be — attached for the length of the gesture and no longer.
  - **Edge auto-scroll**, without which a grid showing eight hours cannot move an event from the morning to the evening, and **`Escape` to abandon**.
  - **The click that follows a release is swallowed once**, in the capture phase, so a dragged block does not also open whatever a click opens. Consumers have nothing to do about it.
  - The gesture lives in a **ref, not in state** : it updates dozens of times a second, and re-rendering the view on each would make the thing it drags lag behind the pointer.
- **New `hooks/useTimeDrag`**, the projection between the two : a vertical position becomes an hour, a horizontal one a day, and the whole move is reported **once**, on release, only if it actually moved.
- **`getSchedulerEventClasses` gains `movable`, `ghost` and `dragging`.** The movable state is deliberately **without `touch-none`** : a surface that refuses to scroll wherever an event happens to sit makes a busy day unreachable on a phone. The scroll is refused later, once the press has said this is a drag.
- The all-day band and the month bars stay read-only : they move by the day, which is a different projection.

**Components — `scheduler` — the time grid**

- **New `SchedulerTimeGrid`.** The view where an event stops being a row and becomes a **placed rectangle** : `top` from its start, `height` from its length, and a width shared with whatever overlaps it. It is the first thing to exercise `createTimeScale` and `layoutOverlaps`, both shipped with the headless core and until now never drawn from.
  - **It serves Day and Week alike.** The window already says whether there is one column or seven ; nothing else differs, so nothing else was written twice.
  - **Three bands, one of them scrolling.** The day names and the all-day band stay put while the hours slide under them. An all-day event has no place on an hour axis — it would have to span the whole of it — so it goes into a band above.
  - **The bounds stay the full day by default**, and `scrollTime` decides where the grid lands on mount. Narrowing the axis to office hours would silently hide a night incident or an on-call shift ; a scroll position costs nothing to correct.
  - **`slotDuration` and the zoom are separate settings**, as the grid step and the drag snap will be : a grid ruled every thirty minutes while a drag lands on the quarter hour is the usual arrangement, not an inconsistency.
  - **Narrow, the columns keep a floor and the area scrolls sideways.** Squeezing seven days into a phone does not make a week readable, it makes it wrong — which is what the agenda is for.
  - A one-minute event still gets a clickable height, and an event falling outside the drawn axis is dropped rather than clamped onto an edge it never touched.
  - **A card too short for two lines now prints one.** Half an hour at the default zoom is twenty-four pixels, and two lines of `text-xs` want thirty-four : the title used to be drawn over its own time and the pair cut through the middle. Below the threshold the card puts its title and its start time on a single line instead — **what does not fit is not printed, rather than printed and sliced**. The threshold is in pixels and not in minutes on purpose : what decides is the room there is, and the same half hour is comfortable at ninety-six pixels an hour. Padding and leading moved out of the base class and into the mode, so the mode wins the cascade rather than fighting it. Every card also gained a `title`, which gives back in full what a narrow column truncates.
  - **The single line is centred in its card**, not hung from the top. A stacked card fills its own height, so where its text begins is where the event begins ; one line in a card twice as tall only looks dropped in. The two texts still share a baseline between themselves.
- **`layoutMonthBars` becomes `layoutBars`, with a `columns` option.** The all-day band is the month grid's problem exactly — bars spanning columns, stacked on rails — differing only in that a month asks for rows of seven while a band asks for a single row as wide as the view. One option, and the helper serves both. Renamed while nothing is published, since it would have meant a time grid importing something called *month*.
- **New `hooks/useNow`**, for anything drawing *now*. **It starts at `null` on purpose** : a server and a browser cannot render the same clock, and reading the time during the first render mismatches on hydration at every load. The first value lands after mount, and an indicator appearing a frame late is better than one flashing at the wrong minute before correcting itself.
- `day` and `week` join `builtViews`.

**Hooks — ⚠️ breaking — `useChartPalette` is now `usePalette`**

- **`hooks/useChartPalette` is removed and replaced by `hooks/usePalette`.** Same signature, same result, no alias kept : nothing outside this library imports it yet, and a deprecated shim nobody needs is a debt taken on for free.
  - **Migration is one line per file** : `import usePalette from '…/hooks/usePalette'`, and rename the call. The twelve chart components were migrated with it.
  - **Why** : the hook never did anything chart-specific. It turns a palette name into colours that read against the current background — which a scheduler colouring its resources needs exactly as much as a chart colouring its series. The name was the only thing tying it to one group, and it was about to make a second group import something called *chart*.

**Components — `scheduler` — colouring by resource**

- **New `palette` prop.** Eight DaisyUI tokens are enough while colouring *an event*. They stop being enough the moment the colour means a room, a round or a category : fifteen rounds cannot each have their own. The palette answers the count, through the same `usePalette` the charts use — so a scheduler and a chart side by side speak the same chromatic language, and both follow the theme into dark.
- **New `getColorKey`, which answers the harder half : stability.** A colour handed out in order of appearance drifts — navigate to a week where the Blue Room happens to come first and every room shifts one place. **New `helpers/schedule/assignColors` sorts the keys before indexing them**, so the mapping depends on the *set* of keys and not on what the current window contains nor on the order the payload arrived in. A key added later only moves what sorts after it ; **`colorKeys`** passes an explicit order and freezes the mapping for good.
  - `getColorKey` receives the **source**, not the normalized record : what decides a colour is almost always a business property — `location.id`, `assignedPOS._key` — that only the source carries.
  - It **defaults to the event's resource**, which is the usual intent : `palette="brand"` on its own already gives one colour per room.
  - **The data's own colour always wins.** An event carrying `color` keeps it — the palette only answers for what the data left unsaid, which is what lets it be switched on without rewriting the events that already had one. The rule holds on both paths, JSON-LD and plain objects.
  - The palette **cycles** rather than running out : more keys than colours is a legibility problem, not a crash, and the application is better placed to decide whether to widen the palette or group the keys.
- The demo carries the same **palette selector** the charts pages use — promoted from `demo/charts/` to `demo/` now that two groups share it, with the hint line made a prop.
- Not done, and deliberately : **no legend**. `MetricLegend` already exists and the demo shows how to compose one, but a legend is only worth an API once the names it shows come from somewhere — and they come from the application.

**Components — `scheduler` — the month view**

- **New `SchedulerMonth`.** Six weeks, always, with events laid on **rails**. An exhibition running from the 10th to the 16th reads as *one bar crossing the week*, not as seven chips — which is why this view needs a placement of its own rather than the overlap columns the time grid will use.
  - **New `helpers/schedule/layoutMonthBars`.** Where `layoutOverlaps` shares a width between things happening at once, this allocates *vertical order over a seven-column axis* : a bar claims a rail for its whole crossing and keeps it at one height. Longest first, so a span across the row claims its rail before the single days do — otherwise it would have to weave between them and could not stay level. A week is solved on its own, since a bar cannot cross the end of a row.
  - **What does not fit is counted per day, not per week.** Past `maxEventsPerDay`, a bar is not drawn and every day it covered counts one hidden event ; two days of the same row rarely hide the same number. The figure is **computed rather than measured** : measuring costs a render pass and gets the first one wrong.
  - **The cells reserve the height the rails take.** The bars are an overlay ; letting them float over the day numbers is the classic way a month grid becomes unreadable at the first busy week.
  - **Narrow, it stops naming things.** Seven columns need roughly ninety pixels each before a title is worth printing. Below that — a container query, so a panel on a wide screen behaves like a phone — the cells show **density dots** and the whole cell opens the day. A better target for a finger than an eight-pixel « +2 more ».
  - **Clicking a day opens all of it**, hidden events included : a list showing only the overflow would make the reader rebuild the day in their head. A dropdown placed by `useDropdownPosition` on a wide screen, a full-screen modal on a phone. One `useDropdownPosition` serves forty-two possible anchors — its `ref` is a plain one, pointed at whichever cell was activated.
- **New `SchedulerEvent`**, the compact form of an event, shared from here on : a month cell today, the all-day band and the timeline rows later. It becomes a `<button>` only when a view gives it an `onSelect` — an inert chip should not announce itself as a control. A chip cut at the edge of a week loses its corner and its rule on that side, so a span over two rows reads as one event.
  - **Two sizes.** `sm` is calibrated for a month cell, where the rail height is fixed ; `md` is for a list — the day popover — where the same text at the cell's size is simply too small to read, especially on a phone where that list owns the screen.
- `month` joins `builtViews`, so the view switcher appears with nothing else to change.

**Components — `scheduler` — contrast**

- **An event's text is no longer the token's colour, and this was a real defect.** A theme only guarantees a contrast *within its own pairs* : `base-content` reads on the `base-*` surfaces, `<token>-content` reads on `<token>`. Nothing promises that `text-warning` is legible on a wash of `warning` — and it is not, in either theme, which is how a calendar ends up with events one has to squint at. The hue now lives where it cannot hurt : a 20 % wash for the fill and the inline-start rule at full strength, which is what carries the colour at a glance. The label stays `base-content`.
- Ten more readings raised along with it : grid lines to `base-300`, day numbers to `/80`, days outside the month from `/35` to `/50`, weekday headings from `/50` to `/70`, today's cell from `primary/5` to `/10`, a past event from `opacity-60` to `75`. The default colour of an event naming none is `base-200` rather than `base-100`, which was invisible on the surface it sat on.

**Components — `Popover` — full-screen modals**

- **New `fullScreen` prop** (opt-in, modal mode only) : the panel fills the viewport instead of hugging its content. Right when the content is a list of unknown length — a day's events, an editor — where a card growing with its content is worse than one that simply owns the screen. The dropdown is untouched.
- **A full-screen panel heads and foots itself**, with a new `title` and a close button where every dialog puts one, plus a Close button at the bottom for the thumb that will never reach the top of a phone. A panel hiding everything behind it has to show the way out rather than expect it to be remembered. Labels come from the locale (`close`, new in `components.picker`) and are overridable through `closeLabel`.

**Components — new `components/scheduler` group — the shell and its first view**

- **New `Scheduler` component.** A calendar of events : what is scheduled, when, and — once the gestures land — where it moves to. It owns the three pieces of state a scheduler has, **each controlled or uncontrolled on its own** : the events, the current view, and the date being looked at. An application commonly owns the events and leaves the navigation to the component, which two coupled props would have made impossible.
  - **`onChange` hands back objects in the shape they came in.** JSON-LD stays JSON-LD ; the normalized records are a read-only projection the views consume and never leak into the value. A component returning its own internal shape would force every application to convert twice.
  - **`schema` switches the adapter on**, and nothing else changes : the same component reads plain `{ id, start, end }` objects or a schema.org payload, house subtypes included, since the adapter reads properties and never `@type`.
  - **One component, several views.** A phone does not want seven columns fifty pixels wide, it wants a list — a different *view*, not a different component. `views` and a `defaultView` are all an application says. **`views` is filtered against the views that are actually built**, so asking for one that has not landed yet cannot put a tab in the switcher that leads nowhere ; the list grows on its own as the lots ship, and a development warning names what was dropped.
- **New `useScheduler` hook**, the same contract as `useKanban` : moves apply optimistically in uncontrolled mode and a rejected promise returned by `onChange` restores the previous state. It exposes the mutators the gestures will call — `moveEvent`, `resizeEvent`, `updateEvent`, `addEvent`, `removeEvent` — each producing a single `change` carrying the record, its source, the span before and after, and the patch that was written.
  - **`updateEvent` merges the source's own properties**, under the names they have server-side, so a house subtype's property is written without anything here knowing it exists.
  - **A move on one occurrence of a recurring rule is refused**, with a development warning. Writing the patch anyway would move the whole series : that is the « this occurrence or all the following » problem, which belongs to the RRULE tier and is deliberately out of scope. Silently corrupting a rule is the worst of the three possible behaviours.
  - **The span is written back in the spelling it came in** — a schema.org patch under `schema`, plain `Date` objects otherwise. `resourceId` is only written in plain mode : under `schema` an accessor read it and nothing says which property named it, so the change descriptor carries the value and inverting it stays the application's call.
- **New `SchedulerAgenda` view.** What is happening, in order, grouped by day. No time axis, so an event is a row rather than a rectangle — which is what makes it the view that survives a narrow screen.
  - **It answers to its own width, not to the viewport's.** The times sit in a fixed gutter when there is room across and move onto a line above the card when there is not. A viewport breakpoint would have been wrong for two of the three cases that matter : the same component sits full-width on a phone, in a 360-pixel panel beside a desktop layout, and in a sidebar, and all three want the same treatment for the same reason. The break and the dash separating the two bounds answer to the same container query, so the text exists once in the DOM and is never duplicated for a screen reader.
  - **An event spanning several days shows in each of them**, cut at local midnights by `expandToDays`, and the pieces that are not real ends say so — a reader is never told that a conference starts again every morning.
  - **Empty days are dropped by default** : an agenda lists what happens, and a column of « nothing scheduled » is noise. `showEmptyDays` keeps them, for an agenda used as a record rather than as a list. When the **whole** period is empty, one `EmptyState` says so rather than nothing at all.
  - All-day events sort first within their day : they frame the ones that have an hour.
- **New `SchedulerToolbar`**, rendered by `Scheduler` unless `toolbar={ false }` and exported for an application that wants to place it itself. **The view switcher disappears when there is only one view** — a tab bar with a single tab states nothing and takes a row to do it. The chevrons are `aria-hidden` and the accessible name comes from the locale, since a screen reader reads `‹` as punctuation.
- **New `themes/components/scheduler` generator.** An event's colour is a whole literal per DaisyUI token — the tint, the inline-start rule and the text kept together so the three can never disagree — and any other CSS colour becomes an inline style whose tint is built with `color-mix`, so a hex behaves like a token. Cards use **`rounded-field` rather than `rounded-box`** : the theme gives three radii and the one for boxes is meant for a card or a modal, while an event is closer to a field — which is what `Calendar` already gives its day cells.
- **New `helpers/schedule/getViewWindow`**, which answers for every view the two questions the shell asks : the span being looked at, and how far one step of navigation moves. A month grid is **always six weeks tall**, so navigating never makes the page jump, and it steps by a month rather than by six weeks, so twice from January lands in March.
- **New `helpers/schedule/formatPeriod`.** « 10 – 16 août 2026 », « 28 août – 3 septembre 2026 », « 28 décembre 2026 – 3 janvier 2027 » : what is dropped depends on what the two bounds share, and the span crossing a year is the one a quick implementation gets wrong. The month view names its month rather than its grid, which would otherwise read « 27 juillet – 6 septembre » for what everyone calls August.
- **New `@locale/components/scheduler`** (fr / en), read at `components.scheduler`.

**Lab — the scheduler splits in two pages**

- **`/lab/scheduler` is the agenda, `/lab/schedulerModel` is the model and its adapter.** They answer different questions — one shows a component, the other shows the numbers it is drawn from — and a single entry named after one of them was naming half a page. Flat sibling routes grouped by the navigation, the arrangement the chart pages already use.
- Both pages tighten their padding on a phone : three nested levels of `p-4` left a third of a narrow screen to the content.
- **The narrow example runs inside DaisyUI's `mockup-phone`**, and takes no prop the wide ones do not : it stacks because its container is narrow, which is the whole demonstration. The mockup's display is `overflow: hidden` and its camera overlays the same grid area, so the scrolling belongs to an inner box and the top padding is what clears the notch.

**Helpers — new `helpers/schedule` group — the headless core of the scheduler family**

- **New `helpers/schedule/` group.** Everything a calendar of events computes before anything is drawn : reading a payload, expanding a recurrence, cutting events into days, sharing the width of a column between events that overlap, and converting between an instant and a position. All of it is pure — no React, no class names — so the week grid, the resource timeline and any view that comes later share one arithmetic instead of three.
- **`fromSchema` / `fromSchemaList` read schema.org JSON-LD** into the nine-field record the views consume : `id`, `title`, `start`, `end`, `allDay`, `resourceId`, `status`, `color`, `previousStart` — plus `source`, **the original object, untouched**, which is what actually gets rendered. The vocabulary is polymorphic by design (`location` accepts four types, `duration` two, `startDate` is *either* a date *or* an instant) and a layout engine recomputing positions dozens of times per second cannot afford to untangle that per frame. `start` and `end` are milliseconds for the same reason.
  - **The adapter reads properties, never `@type`.** An object carrying `byDay` expands as a repeating rule whether it is called `Schedule` or anything else ; an object carrying `startDate` becomes a dated event. Nothing in the group knows the name of a single application type, so extending a vocabulary server-side costs nothing here. When an object carries both, the rule wins — as the vocabulary prescribes.
  - **A bare `Date` is the all-day signal.** `startDate` accepts `"2026-08-14"` and `"2026-08-14T09:00:00Z"` on the same property, and nothing but the shape of the string tells a day from an instant. Parsing goes through dayjs rather than `new Date()`, which reads the first as UTC midnight and the second as local time and would drift half of a mixed payload by the timezone offset.
  - **New `allDayEndInclusive` option, `true` by default.** The ambiguity only exists for a bare `Date` end : iCal reads it as exclusive, a reader of « from the 10th to the 12th » includes the 12th. Internally `end` is always an exclusive instant, which is what makes `end - start` a length and two adjacent events not overlap ; the option decides only how a bare date becomes that instant.
  - `duration` resolves an end when there is no `endDate`, from an ISO 8601 string, a `QuantitativeValue` with a UN/CEFACT unit code, or a plain number of milliseconds. `eventStatus` becomes a `status` a theme can style. `previousStartDate` is carried through — enough to draw the ghost of a rescheduled event's former slot.
  - **Identity is a default, not a rule** : `identifier`, then `id`, then `url`, with `getEventId` as the documented way out for a store whose real key sits elsewhere. Same contract as `getItemId` on `Kanban`.
  - **A resource reference of `0` means « none ».** Back offices routinely encode absence that way, and a resolved object is as common as a bare reference ; both are reduced by `resolveResourceId` so no timeline ever grows a phantom row named `0`.
- **`expandSchedule` covers the declarative tier of recurrence** — `byDay`, `byMonth`, `byMonthDay`, `byMonthWeek`, `repeatFrequency`, `repeatCount`, `exceptDate` — over the visible window only, so an open-ended weekly series costs a scan of that window and nothing more. Rules nested under `eventSchedule` (which schema.org allows to repeat, hence the array) and rules flattened onto the object itself are both accepted. Parsing `RRULE:` strings is deliberately out of scope.
  - **`startDate`/`endDate` bound the validity of the rule ; `startTime`/`endTime` give the time of each occurrence.** Two axes the vocabulary is explicit about and that are easy to conflate : a series with no `startTime` produces all-day occurrences, one with a `startTime` produces timed ones on the same days.
  - **`byDay: []` is not `byDay: null`.** An empty list means a series defined but scheduled on no day ; `null` means nothing was said about its days. Both produce nothing, and an editor needs to know which it is holding.
  - `repeatCount` is counted from the rule's own start rather than from the window, so a three-session series does not come back every week the user navigates to.
  - Each occurrence is named `id@YYYY-MM-DD`, which makes two Tuesdays two distinct React keys while `source` still points at the one rule they came from.
- **New `dayOfWeek` helper for the `DayOfWeek` vocabulary.** A day is spelled three ways in the wild and a payload mixes them : GoodRelations URIs (`…v1#Tuesday`), schema.org URIs, and iCal text (`TU`, `2TU` for the second Tuesday of a month). All three reduce to a weekday number, delegating the final conversion to the existing `normalizeWeekday` — the URI fragment already matches the three-letter prefix it expects, so `helpers/date/weekdays` needed no change at all.
  - **`PublicHolidays` is reported, not mapped.** It is a legal `DayOfWeek` member and it is not a weekday. It is dropped from an expansion with a development warning rather than silently becoming a number or, worse, vanishing without a word.
- **`layoutOverlaps` shares the width of a column** between events that overlap, in three passes : collision groups, greedy column assignment, then expansion to the right while the next columns are free. That third pass is what separates a legible agenda from a row of narrow slices, and it is the part most consistently underestimated — two overlapping meetings are trivial, five partially nested ones are not. Positions come back as fractions of the column, so a view multiplies them by whatever width it has and never measures anything. The input array is never mutated.
- **`expandToDays` cuts events at local midnights**, since a grid draws one column per day. Each piece says whether it continues past its own edges, which is what lets a view round only the corners that are real ends.
- **`createTimeScale` is the conversion between an instant and a position, and back** — the shared arithmetic of the week grid and the resource timeline, which differ only by the axis it is projected onto. The slot height and the snap step are separate settings on purpose : a grid ruled every thirty minutes while a drag lands on the quarter hour is the usual arrangement, not an inconsistency.
- **`toSchemaPatch` closes the loop.** An adapter that only reads leaves every application to write the conversion back by hand and to get the all-day rule wrong doing it. What comes out is a **patch** — the properties that changed — never an object rebuilt from nine normalized fields, which would drop everything the vocabulary carried and the adapter did not need. The formats match the ones the API pins : `YYYY-MM-DD` for a whole day, millisecond Zulu for an instant. Reading a payload and writing it straight back is a no-op.
- **`normalizeEvent` is the same destination without the JSON-LD**, for a consumer whose events already use these field names.

**Helpers — `helpers/date/configureDayjs`**

- **Five plugins added** — `duration`, `isSameOrBefore`, `isSameOrAfter`, `minMax` and `isoWeek` — all of them already present in the dependency and needed by the schedule helpers. The three existing ones are untouched.

**Lab — new `/lab/scheduler` page**

- **New showcase, which will grow one lot at a time.** It opens on the calculation rather than on a view, because everything drawn later is read off it : eleven deliberately awkward JSON-LD entries go through the adapter and come out as a table of records, with the week navigable and `allDayEndInclusive` on a toggle. The overlap columns and the time scale are shown as numbers for the same reason.
- **The fixture is entirely fictional** — the programme of a town library, under a reserved `example.org` vocabulary. It exists to be difficult : a series scheduled on no day, one scheduled on public holidays, a room reference encoded as a zero, an end date whose inclusiveness is a convention, a house type nothing in the helpers knows about, and a rule nested in an `eventSchedule` array.

## [0.12.1] — 2026-08-13

**Documentation — long-form guides move to a `wiki/`**

- **New `wiki/` at the root of the repository**, with an index and one folder per group mirroring the path under `src/`. The guide shipped in `0.12.0` sat in `src/components/metrics/`, where it read as a source file that is not one : **`src/` stays code**. The JSDoc in each file remains the API reference, and the wiki holds what no single file can say — the shape of a group, which component to reach for, and the recipes that span several of them.
- **`src/components/metrics/README.md` → `wiki/components/metrics/README.md`**, moved as it was : only its links were rewritten. The root `README.md` now points at the wiki rather than into the sources.
- Consequence worth knowing : the guide **no longer ships with the npm package**, since `files` carries `src` and not `wiki`. It stays one click away on GitHub, and the JSDoc — which does ship — is unaffected.

**Build — Tailwind stops scanning markdown**

- **`@source not "**/*.md"` in `src/app/global.css`.** Automatic source detection scans every file that is neither gitignored nor binary, so the class names quoted in prose — the wiki, the changelog, the readmes — were generating CSS nobody asked for. The markdown rendered by the lab is content rather than markup and carries no class names, so nothing on screen depends on it.

## [0.12.0] — 2026-08-13

**Components — new `metrics` group — `CategoryBar`**

- **New `components/metrics/` group.** Micro-visualisations : compact, dependency-free readings meant to sit inside a card or a table cell. They are deliberately *not* in `components/charts/`, which carries the nivo peer dependencies, nor in `components/progress/`, which mirrors the DaisyUI components one to one.
- **New `CategoryBar` component.** A horizontal bar splitting a total into proportional segments — a budget across categories, a quota across plans, a score across bands. Not a progress bar: `Progress` reports one value against a maximum, this shows how a whole is *divided*.
  - **Colours are theme tokens** (`'primary'`, `'success'`, `'base-300'`…), so the bar follows the DaisyUI theme and needs no dark-mode variant. Any other CSS colour — a hex, an `oklch()`, a variable — is accepted too and lands as an inline style, which is how a bar gets aligned with the palette of a chart next to it.
  - **Two ways to label it, for two screen widths.** `showLabels` draws the running totals above the bar, in the manner of a ruler; a label that cannot fit is dropped rather than overlapped. `showLegend` — which needs `items`, since it has names to show — wraps onto as many rows as it needs, and is the better answer on a narrow screen. Both default to `false`: a bar embedded in a card usually has a heading already.
  - **`items` unlocks per-segment tooltips**, on top of the legend: `[ { name, value, color, tooltip } ]`, taking precedence over `values`. This follows the items-or-children shape of `Dropdown`, `Tabs`, `Stats` and `Steps`.
  - **`marker` points at a threshold**, with an optional tooltip, and takes the colour of the segment it lands on. Its value is clamped into the bar, and `animated` eases it to its new position instead of jumping.
  - **`size` is responsive**, scalar or per breakpoint: `size={ { xs : 'xs', lg : 'lg' } }` gives a thin bar on mobile and a thick one from `lg` up.
  - **A zero total renders an empty track** rather than a row of `NaN%` widths, and negative values are floored to zero so they cannot corrupt the denominator every segment divides by.
  - **`role="img"` sits on the bar, not on the container.** The role collapses its whole subtree, and the labels and legend are text worth reading on their own — the same lesson `ChartFrame`'s empty state taught. The label is derived from the data and overridable through `ariaLabel`.
- **New `themes/components/categoryBar` generator**, with `sizes`, `DEFAULT_COLORS` and the usual `after` / `before` / `beforeClassName` / `className` escape hatches.
- **New `themes/components/helpers/resolveBarColor` helper.** Resolves a colour into a class definition when it is a DaisyUI token, and into an inline `backgroundColor` otherwise. Shared, so every future bar-shaped component in `metrics` accepts the same two forms.
- **Segments round their own outer corners** rather than being clipped by an `overflow-hidden` track. The clipping track is the obvious implementation and a trap here: the DaisyUI tooltip renders through `::before` / `::after`, so a tooltip attached to a segment would be cut off by that very overflow.

**Components — `metrics` — `BarList`**

- **New `BarList` component.** A ranked list of values, each drawn as a bar as wide as its share — top pages, top referrers, top error codes. `sortOrder` defaults to `'descending'`, since a bar list is a ranking; `'none'` keeps the order the data came in.
  - **New `max` prop.** Bar widths are relative to the largest value, so the leader always fills its row and the shape of the distribution is what one reads. `max` imposes the scale instead, which is the only way two lists side by side can be compared — normalised each on its own leader, they show the same picture for very different numbers.
  - **`color` applies to the list and to a single row**, through `item.color`. Theme tokens and free CSS colours are both accepted, via the shared `resolveBarColor`. The bar is a tint rather than a solid fill, since the label sits on top of it.
  - **New per-row `icon`**, the favicon-or-flag every analytics panel ends up wanting, and **`showPercentage`**, which appends each value's share of the total in a muted span.
  - **`size` is responsive**, scalar or per breakpoint. The scale is row height, which on a touch screen is also the size of the target: `lg` clears the 40px mark.
  - **`loading` shows as many skeleton rows as the data will have**, so the panel does not jump when the query lands, and an empty list falls back to `EmptyState` — `emptyLabel` / `emptyProps` for the default one, `emptyState` to replace it.
  - **One interactive element per row, at most.** `href` turns the row into a link — a `Link`, or a plain anchor with `target="_blank" rel="noreferrer"` under `external` — and `onSelect` turns it into a button when there is no `href`. A row with neither stays inert. The value cell stays outside the interactive element, as the bar width is measured on the label column alone.
  - **The list is an `<ol>` of `<li>`**, with the bar `aria-hidden`: it is a decorative restatement of the value already written next to it.
- **New `themes/components/barList` generator**, and a `BarListRow` part, both exported for a caller who needs to build the rows themselves.
- **Rows are subgrids.** The list is a two-column grid and every row spans both columns through `grid-cols-subgrid`, so bars and values share the same columns by construction. Laid out as two independent columns — the obvious implementation — the two sides only stay aligned through margins copied by hand on both sides, and drift apart the moment a row changes height.

**Components — `metrics` — `Tracker`**

- **New `Tracker` component.** A strip of blocks, one per observation, where the colour carries the state — ninety days of uptime, the last fifty builds, a month of backups. The shape of a status page.
  - **New `status` per block**, a theme token (`'success'`, `'warning'`, `'error'`, `'base-300'`…) rather than a raw Tailwind class, so the strip follows the DaisyUI theme and needs no dark-mode variant on every one of its blocks. Any other CSS colour is accepted too, through the shared `resolveBarColor`. `defaultStatus` colours a block nothing is known about.
  - **Blocks that cannot be read are dropped, not squeezed.** Ninety blocks across a phone leave each one about three pixels wide: unreadable, and impossible to tap. The track measures itself and keeps as many of the **most recent** blocks as fit at `minBlockWidth` (6px by default), so the same `data` works on a phone and on a dashboard. `maxBlocks` caps it further when the number is known in advance.
  - **The measurement is of the container, not of the viewport.** A tracker inside a narrow side panel on a wide screen gets it right, where a breakpoint could not — and a narrow container keeps the same block count whatever the window does.
  - **New `startLabel` / `endLabel` bounds and `summary`**, the status-page pattern. Both bounds accept a node *or* a `( visible, total ) => node` function: after truncation a fixed "90 days ago" would be a lie, and only the component knows how many blocks are on screen.
  - **The tooltip is the DaisyUI one, which is pure CSS** — an attribute on the block, no state and no portal. That is what lets a track carry ninety of them without ninety React components watching their own hover.
  - **The strip is an `<ol>` of `<li>`**, each block labelled by its tooltip. When no block has anything to say the whole strip goes `aria-hidden`: ninety mute list items teach a screen reader nothing, and the bounds and summary are real text that carries the meaning.
  - **`size` is responsive**, scalar or per breakpoint.
- **New `themes/components/tracker` generator**, and a `TrackerBlock` part, both exported.
- **Nothing in the track clips.** Blocks are flex items that always fit, so the track needs no `overflow-hidden` — which is what leaves the tooltip free to appear above a block. Dropping what will not fit is the component's job, not the stylesheet's: `overflow-x: hidden` forces `overflow-y` to `auto`, so a clipping track would have cut the tooltips off vertically as well.

**Components — `metrics` — `Sparkline`**

- **New `Sparkline` component.** An inline chart glyph — the shape of a series, small enough to sit next to a number. Explicitly not a chart: no axes, no legend, no tooltip, no interaction. It answers "which way is this going" at a glance, and when the reader needs to know *when* or *how much*, that is `LineChart` or `BarChart` in the `charts` group.
  - **Nothing is measured.** The geometry is drawn in a fixed viewBox that CSS stretches to the available width through `preserveAspectRatio="none"`, so the markup renders identically on the server and on the client and a table can hold fifty of these without fifty resize observers. `vector-effect="non-scaling-stroke"` keeps the line at its pixel width whatever the stretch, and the end dot is a zero-length round-capped stroke rather than a `<circle>`, which the same stretch would turn into an ellipse.
  - **One component, a `variant` prop** — `'line'`, `'area'`, `'bar'`. The area is the line closed onto its baseline, and `fill` picks `'gradient'`, `'solid'` or `'none'`.
  - **The domain is the data, not zero.** A sparkline exists to show a shape, and anchoring the scale at zero flattens the very variation it was drawn for. `min` and `max` impose a domain when several sparklines must be read against each other; values outside it flatten against the bound rather than escaping the box.
  - **A missing measurement is not a zero.** Any non-finite entry is a gap, and gaps break the line unless `connectNulls` says otherwise. `data` takes bare numbers or `{ value }` objects.
  - **New `colorByTrend`**, which colours from the direction of travel — success rising, error falling, `base-content` when flat. The flat case deliberately avoids the default colour: under `colorByTrend` the colour *is* the message, and `primary` is red in some themes, where "no direction" would read as "falling".
  - **New `showLast`**, marking the last measurement — including when the series ends on a gap.
  - **Decorative by default.** Sitting beside a title and a number that are already read aloud, the glyph adds nothing a screen reader can use, so it is `aria-hidden`; `ariaLabel` makes it a described `role="img"` instead.
  - Empty series draw a muted baseline rather than an `EmptyState`, which makes no sense at 24px tall; a single point draws a point; a flat series draws its mid line, with half-height bars and an area filled to the floor so the glyph still reads as data.
- **New `themes/components/sparkline` generator**, with `sizes`, `variants`, `fills`, `TREND_COLORS` and the viewBox constants.
- **`resolveBarColor` is now one of two wrappers over a new `resolveColor( value , { getter , styleProp } )`**, joined by `resolveTextColor`. Which CSS property carries a colour changes with the mark — a bar paints its background, an SVG paints `currentColor` — and the token-or-inline-style rule is now stated once instead of being copied per component. `resolveBarColor` keeps its signature, so nothing that used it changed.

**Components — `metrics` — `Delta`**

- **New `Delta` component.** A change, its direction, and the verdict on it — the two being deliberately kept apart. The *direction* is a fact and the arrow states it; the *judgement* depends on the metric and the colour states that. More visitors is good news; more errors, more churn, more latency, more cost is not.
  - **New `inverted` prop**, for the metrics where falling is the good news. Its rule is worth stating plainly: **it swaps the colours, never the arrow.** An error rate that fell shows a downward arrow, in green. Swapping the arrow too would make the component lie about the data.
  - **`value` is a ratio** under the default `format="percent"` — `0.124` reads as `+12.4 %` — and the raw number under `format="number"`. Being explicit about it is what keeps the classic factor-of-100 mistake out.
  - **New `from` / `to`**, which work the change out rather than leaving the caller to divide. The denominator is the **absolute** starting value, so a metric climbing back from a negative baseline does not come out falling, and growth from zero — which has no ratio — is reported as unavailable rather than as an invented `+100 %`.
  - **Numbers are formatted in the reader's language**, through `Intl.NumberFormat` and the language of the surrounding `LangProvider` — which resolves it server-side from a cookie, so the decimal separator is settled before hydration rather than after it. The context is read defensively rather than through `useLang`, which throws: a library component has no business requiring a provider just to print a number, and outside one it falls back to a **fixed** locale rather than to the runtime default, which would reintroduce the mismatch. `locale` overrides it, `valueFormatter` replaces it.
  - **New `variant`** — `'badge'` (default, on top of `Badge`, so `size` and `style` come with it) or bare `'text'`, which is what sits under a number in a `Stat` without weighing it down.
  - **New `neutralThreshold`**, default `0`: above it, a change smaller than the threshold reads as no change at all, because `+0.2 %` is noise rather than a trend.
  - **A missing value renders a quiet dash**, so a tile whose data has not landed yet keeps its layout.
  - **The sign always lives in the text**, never in the arrow alone, which is decorative and hidden: a change read out without its direction is worse than no change at all. `ariaLabel` adds context through an `sr-only` line rather than through `aria-label`, which a plain `span` does not expose — and inventing a `role="img"` over a piece of text would be worse than the spare sentence a screen reader actually wants.
- **New `themes/components/delta` generator.** The "no change" colour differs between the two variants on purpose: a badge takes a *badge* colour, where `neutral` reads as a muted chip, and bare text takes a *text* colour, where `base-content` is simply the body colour it would have had. `base-content` is not a badge modifier at all.

**Components — `metrics` — `MetricLegend`**

- **New `MetricLegend` component**, extracted from `CategoryBar`'s internal legend and shared from there. A coloured mark, a name, and — when there is one — a value: what sits under a category bar, next to a tracker, or below a row of sparklines.
  - **The value is optional, and that is the whole difference between two kinds of legend.** A partition names its shares and states their size; a set of series only names its colours. An entry with no `value` renders its name alone rather than an invented zero, and `0` is still a value like any other.
  - **New `marker` prop** — `'dot'` (default), `'square'`, or `'line'`, a short stroke for a legend sitting under a set of sparklines, where a dot says nothing about which curve it stands for.
  - **`orientation` and `size` are responsive**, scalar or per breakpoint: `orientation={ { xs : 'vertical', md : 'horizontal' } }` stacks the entries on a phone and lines them up from `md` up. Both orientations set every layout property rather than the difference between them — a `flex-wrap` left over from the horizontal default would keep wrapping a column.
  - **The default size reproduces what the legend already was** (`xs`, `sm` from the `sm` breakpoint up), so the existing `CategoryBar` legend is unchanged to the pixel.
  - **Per-entry `tooltip`**, through the DaisyUI tooltip, like the segments of a category bar.
- **`CategoryBar` now renders that component**, with `showLegend` and `legendClassName` untouched, plus a new **`legendProps`** to reach the legend's `marker`, `orientation` and `size`. `themes/components/categoryBar` loses its three legend exports accordingly.
- **New `Tracker` `legend` prop** — `[ { name, status, value, tooltip } ]`, drawn under the bounds row, with `legendClassName` and `legendProps` alongside it. **The counts are the caller's to compute**, deliberately: the strip drops the blocks that do not fit its container, so a count derived by the component would describe either the period or the screen, and never obviously which of the two.
- **New `themes/components/metricLegend` generator**, with the usual `after` / `before` / `beforeClassName` / `className` escape hatches.

**Components — `metrics` — `CategoryBar` reads as a bullet graph**

- **New `measure` prop.** Given one, the segments stop being shares of a whole and become the *qualitative bands* of a bullet graph — Stephen Few's answer to the dashboard gauge: the measure is drawn over them as a thin rule from zero, `marker` becomes the target, and three of them stacked on a shared `max` compare at a glance, which no gauge does. Takes a number, or `{ animated, color, ring, tooltip, value }` when there is more to say than the value.
- **New `max` prop**, the scale the bar is drawn against — the same word, and the same meaning, as `BarList`'s. It can only **extend** the domain past the segments, never squeeze them: allowed to shrink it, it would push the last bands off the end of the track, and there is no honest way to draw that. The part of the domain no band covers is filled, and the last band stops square rather than rounding into it.
- **New `contiguous` prop, on by default under `measure`.** The segments are flex items sized in percentages of the whole track, so the gaps between them are taken *on top* of those percentages: a band announced at 60 % ends slightly left of the 60 % mark, and the drift accumulates rightwards, while the marker and the measure — positioned on the track itself — land exactly where the scale says. Nobody notices on a partition; on a bullet, comparing the tip of the measure to a band boundary **is** the reading.
- **New `xl` size**, because a measure drawn inside the track needs a track thick enough to still show the band under it. The measure is half the track, and `md` is the practical floor for a bullet.
- **A measure makes the bar a meter, and it is now typed as one**: `role="meter"` with `aria-valuemin` / `aria-valuemax` / `aria-valuenow` / `aria-valuetext`, where a plain partition keeps `role="img"`. Each role is a literal in its own branch rather than computed, so static analysis can still check it against the attributes that go with it. A native `<meter>` is not an option: it is a replaced element that draws a gauge of its own and treats its children as fallback content, so the bands, the measure and the marker would never be painted.
- **The measure defaults to `primary`, and the bands to nothing at all.** Few drew the measure in black over grey bands, on paper, where black *was* the ink; on a themed screen the same bar reads as a slab and hides the bands it exists to be compared against. Here the measure is the data — the role `primary` already plays for `Sparkline` and `BarList` — and the bands are muted ground. `QUALITATIVE_COLORS` is exported for them but deliberately **not** made the default: swapping a palette on the presence of a prop is the kind of magic that makes a component impossible to predict.
- **`QUALITATIVE_COLORS` are tints of `base-content`**, not `base-*` surfaces. A surface token only reads against *other* surfaces — `base-200` bands vanish on a `base-200` card, which is exactly where a bullet ends up. A tint of the content colour is drawn against whatever it sits on and flips with the theme on its own, with no `dark:` variant and nothing to re-tune per card.
- **`resolveColor` takes a ready-made utility class**, through a new `prefix` option wired into `resolveBarColor` (`bg-`) and `resolveTextColor` (`text-`). This is what makes *translucent* colours reachable at all: `base-content/20` is no theme token, and as an inline style it would be nonsense, yet it is the only kind of colour that reads on any surface in both themes. The three forms a colour can now take are a theme token, a utility class, or any CSS colour.

**Documentation — the `metrics` guide**

- **New `src/components/metrics/README.md`**, the first per-group guide — shipped with the package (`files` carries all of `src`) and rendered by GitHub when browsing the folder, so it sits next to the code it describes rather than in a documentation tree that rots on its own.
- It covers what the group is **not** (`charts/`, which carries the nivo peer dependencies; `progress/`, which mirrors DaisyUI one to one), a table of the seven readings and the question each answers, and the rules that hold across all of them: the three forms a colour takes, responsive size props, the CSS-only DaisyUI tooltip and the `overflow` constraint that comes with it, `items`-or-raw, and the degenerate cases that are handled rather than left to divide by zero.
- **Four recipes, with complete code**: the KPI tile (`Stat`'s `figure` and `description` slots, hence still no KPI component), the bullet graph, the status page, and the analytics panel.
- **An accessibility section**, which is the part no screenshot shows and the reason these are components rather than snippets.
- **No hand-copied props table**: the JSDoc in each file is the API reference, and a table restating it diverges within two commits.

**Demo — `/lab/metrics`**

- **The page filters down to one component.** Six sections had grown past what one scroll can hold, so a tab row — the `Tabs` component, controlled, with `aria-selected` carrying the state — keeps a single demo on screen; `All` still shows everything, which is what makes the sections comparable. The row scrolls horizontally on a phone rather than wrapping.
- **New `MetricLegend` demo** covering the marker shapes, the responsive orientation, the sizes, entries without a value, free colours, the legend inside `CategoryBar`, and the recipe the `line` marker exists for: three sparklines in one tile, each identified by a stroke of its own colour.
- **New legend section in the `Tracker` demo**, with the counts worked out by the demo itself.
- **Three bullet sections in the `CategoryBar` demo** — the reading itself, on neutral bands and on saturated ones; an explicit domain with the remainder showing; and three indicators on one scale, which is the argument for the shape. Plus a **measure colour** section putting the three accepted forms side by side, and `xl` added to the thickness row.
- **New showcase page** listing the `metrics` components, with a `CategoryBar` demo covering thickness, labels, marker, named segments and legend, free colours, and the edge cases, a `BarList` demo covering formatting, sizes, colours, the shared scale, clickable rows and links, and the loading and empty states, a `Tracker` demo covering states, heights, bounds, the explicit cap, and the same ninety days at three container widths, and a `Sparkline` demo covering variants, heights, domain, fill, trend colouring, the edge cases, and a **KPI tile recipe** — `Stats` + `Stat` with the sparkline in its `figure`, and a `Delta` demo covering `inverted`, both variants, the formats and their localization, the neutral band, `from` / `to`, and the missing value. The recipe is complete at the end of the `Delta` demo: sparkline in `figure`, delta in `description`, and **still no KPI component** — `Stat` already documents both slots.
- **New `demo` locale namespace** (`@locale/demo/`), for strings that belong to a demo rather than to a page. The page itself is localized under `app.lab.metrics`, like the rest of the lab.

## [0.11.0] — 2026-08-09

**Components — `Calendar` — blocking whole weekdays**

- **New `disabledWeekdays` prop.** Blocking every Saturday and Sunday was only reachable through the function form of `disabledDates` — `d => [ 0 , 6 ].includes( d.getDay() )` — which works but is neither documented nor discoverable, and forces a per-day predicate call where a set lookup does. The prop takes `0`–`6` (0 = Sunday) or `'sun'`…`'sat'`, alone or in an array, and combines with `disabledDates` and the `min` / `max` bounds. Weekday numbers are **absolute**: they do not follow `weekStartsOn`, so the same value always designates the same day whatever the locale renders first.
  - In range mode the rule behaves exactly like a blackout date: by default a selection stops before the first blocked day, so week-ends off means no range longer than a working week. `allowDisabledInRange` lifts that, unchanged.
- **New `createDisabledModel` helper (`@/helpers/date/createDisabledModel`).** One place now decides whether a day is selectable, from every rule at once, and — this is what it adds over `createDisabledMatcher` — says *which* rule matched. `createDisabledMatcher` is untouched and still exported; it became the blackout branch of the model.
- **`normalizeWeekday` moved to `@/helpers/date/weekdays`**, next to the new `normalizeWeekdays`, since it is no longer the week-grid's private business. It is still re-exported from `@/helpers/date/getMonthMatrix`, so existing imports are unaffected.

**Components — `Calendar` — blocking months and years**

- **New `disabledMonths` and `disabledYears` props.** Until now the quick month and year pickers only knew the `min` / `max` bounds — there was no way to say "never August" or "nothing from 2030 on". Blocking a month meant blacking out each of its days one by one, which greyed the day grid but left the month's own button live in the picker, so the user landed on a fully struck-through month with nothing telling them why. `disabledMonths` takes a month index (0–11, every year), a `{ year, month }` pair, an array of those or a `( year, month )` predicate; `disabledYears` takes a year, a `{ from, to }` range with either bound optional, an array or a `( year )` predicate — the same grammar `disabledDates` already used.
- **Rules cascade downwards.** A blocked year blocks its twelve months and all their days; a blocked month blocks its days. Each level reports the reason it inherited, so a day greyed out because its year is off says `'year'`, not `'blackout'`.
- **Navigation stays free.** Blocked ≠ unreachable: the `‹ ›` arrows still walk through a blocked month to reach the next one. Only `min` / `max` ever bound navigation — see below.
- **New opt-in `deriveEmptyMonths`.** The reverse direction — a month whose every day happens to be blacked out showing as blocked in the quick picker — costs a scan of that month, so it stays off by default. When on, such a month is reported as a *blackout* rather than as a month rule and is struck through accordingly: nothing declares it blocked, its contents do. It is never applied to years; twelve month scans per cell over a twelve-year page is not a price a quick picker should pay.
- **The bounds cascade compares integers, not dates.** The year/month check runs once per day cell; building a dayjs there allocated forty-two objects a month for a pair of comparisons.

**Components — `Calendar` — internal grids**

- **`MonthsGrid` and `YearsGrid` take a `getMonthReason` / `getYearReason` callback** in place of their `minDay` / `maxDay` and `minYear` / `maxYear` props. They had been re-deriving from the bounds what the model already knows, and could not have seen the new rules at all. Both are internal parts of `Calendar`; a call site importing them directly must pass the callback instead.
- **`getCalendarCellClasses` takes a `disabledReason`**, and strikes a cell through only when it is explicitly `'blackout'`. Called with `disabled` alone it renders exactly as before — the opposite default to the day cells, because a month or a year cell is structural by nature.

**Components — `Calendar` — navigation stops at the bounds**

- **The `‹ ›` arrows no longer walk out of `min` / `max`.** They were never disabled: with bounds set, one could page forever into months where every day was greyed out, and nothing said the bound had been passed. All three levels are now bounded — the month arrows, the year chevrons of the quick month picker, and the 12-year pagination of the year picker. The rule is simply never to bring into view a month, year or page that is entirely outside the bounds, which in the dual-month view accounts for both columns.
  - *Visible change*: a `Calendar` given `min` and / or `max` now disables the corresponding arrows at the edge. One without bounds navigates as freely as before.
- **Only `min` / `max` ever bound navigation.** A month or a year blocked by `disabledMonths` / `disabledYears` stays reachable on purpose: blocked is not unreachable, and the month behind a blocked one has to be reachable too.

**Components — `Calendar` — a day crossed by a range**

- **A blocked day spanned by a range is no longer painted as part of it.** Under `allowDisabledInRange` such a day got the full `bg-primary/20` fill of the selection, claiming a day the selection does not contain. It now keeps the band's square corners — so the span still reads as one range — over a neutral `bg-base-300` fill instead of the primary one. With week-ends blocked, a fortnight shows them as two gaps inside the band, which is what the value actually holds.
  - This is the whole of the "third range mode" the audit raised. A `'skip'` semantic on top of `allowDisabledInRange` would have added API for something the caller already knows: it wrote the rule.

**Components — `Calendar` — how a blocked day looks**

- **A blocked day is now struck through only when it is an exception.** Every non-selectable cell used to get `line-through`, which reads right for a public holiday and turns the grid into a checkerboard once whole weekdays are blocked. `getCalendarDayClasses` takes a `disabledReason` — `'bounds'`, `'weekday'` or `'blackout'` — and reserves the line-through for the last one; structural blocks are muted and inert, nothing more. Called with `disabled` alone and no reason, it renders exactly as before.
  - *Visible change*: days outside `min` / `max` lose their line-through and stay muted. They were never an exception either.
- **A range preview no longer runs past `min` / `max`.** The cap that stops a range before the first blocked day only consulted the blackout dates, so hovering beyond a bound previewed a range that the click then refused. It now consults the whole model.

**Components — the three date pickers — the rules reach the field**

- **`disabledDates`, `disabledWeekdays`, `disabledMonths` and `disabledYears` are now first-class props** of `InputDatePicker`, `InputDateRangePicker` and `InputDateTimePicker`, forwarded to the `Calendar` before the `calendarProps` spread — which therefore still overrides them, like `min` / `max` already did. They were reachable only through `calendarProps`, undocumented as such, and invisible to the field itself.
- **New opt-in `strict`: the keyboard no longer accepts what the click refuses.** A date typed into the masked field never goes through the grid, so a blocked day could be entered by hand and emitted through `onDate` / `onDateRange` / `onDateTime` as if it had been picked. The blackout was an interaction constraint of the calendar, not a constraint on the value. With `strict`, such a date is refused instead: the handler stays silent, the text stays in the field, the field goes into error, and the optional `onDisabledDate` is called with what was refused. Default `false` — nothing changes for an existing call site.
  - The message is localizable (`components.picker.*.disabled`, fr + en) and overridable per field with `disabledLabel`.
  - `error` becomes an explicit prop on the three pickers rather than travelling in `rest`, so `strict` can take the field over without discarding a host-supplied message when it is not refusing.
  - On the range picker, `strict` validates the **endpoints**, not the span: whether a range may cross a blocked day is `allowDisabledInRange`'s business, and that belongs to the grid. On the date-time picker it applies to the date part only; the time columns are not filtered.
- **New `useDisabledModel` hook (`@/hooks/useDisabledModel`)**, so the three pickers build the model once, from the `Date` bounds rather than from dayjs instances that are rebuilt on every render.

## [0.10.0] — 2026-08-07

**Components — inputs — the `onChange` contract**

- **`InputCurrency` and `InputCardNumber` could not retain a single keystroke.** Both read their handler argument as `event?.target?.value ?? ''`, but `Input` never hands its `onChange` the DOM event: it routes the event through `useTransformValue`, which emits the transformed *value*. So `event.target` was `undefined`, the fallback returned `''`, and the parse that followed produced `NaN` — writing an empty value straight back into the controlled field on every keypress. Neither component had ever worked; the defect dates from the first commit. `InputCardNumber` was reached despite its mask, and reported `unknown` to `onCardTypeChange` for every card.
- **New `readInputValue` helper (`@/helpers/react/readInputValue`).** Eleven sibling components already carried the same fallback, hand-written in three slightly different variants — the two that got it wrong differed from the eleven precisely because each copy was rewritten rather than imported. All thirteen now call one helper, which accepts a DOM event or a bare value, and lets numbers through (a `process` prop may legitimately produce one before `onChange` fires).
- **The contract is now documented** on `Input`, `TextArea` and `useTransformValue`: their `onChange` receives the value, never the event. The helper alone treats the symptom; the missing sentence is what let three components guess right and two guess wrong.
- **`InputPercentage` is unaffected — and was never broken.** It passes `onChange` straight to `Input`, but it also passes `process`, so `useTransformValue` calls it with `process( transformed )` — a number, exactly as its JSDoc claims. Only its doc changed, to say that an empty field yields `null`.

**Components — `InputCurrency` — masked display**

- **The mask no longer collapses while you type.** `InputCurrency` fed its parsed *number* back to `Input` as the controlled value, so React overwrote Maskito's string with `String( value )` on every keystroke: the postfix and the thousand separators vanished during entry and only reappeared on blur — `1 234,50 €` typed back as `1234.5`. The masked string and the numeric model are now two distinct things. While the field holds focus Maskito owns the string; out of focus the display follows the model, so a value from the host, a stepper click and the blur normalization all reformat as before.
- **`onBlur` and `onFocus` are now explicit props rather than members of `rest`.** They were spread onto `Input` *after* the internal handler, silently replacing it — a call site passing its own `onBlur` lost the blur normalization without any sign. Both now run: the component's first, the host's after.
  - *Migration*: a call site passing neither is unaffected. One passing `onBlur` will now also see the value normalized on blur, which is what it was meant to get.

**Components — inputs — handlers swallowed by the props spread**

The `InputCurrency` blur fix above turned out to be one instance of a pattern: a component sets its own handler on the element and then spreads `{ ...rest }` after it, so a call site passing that same handler replaces the internal one outright. No warning, no type error — the component's own logic simply stops running. Three cases were reachable from outside the library.

- **`InputCounter` — a host-supplied `onBlur` disabled the blur normalization.** Passing `onBlur` meant the value was no longer clamped to `min` / `max` nor rounded to `precision` when the field lost focus. The component's own `rest.onBlur?.()` call was dead code: it sat inside a handler that could never run in that case.
- **`InputUrl` — a host-supplied `onBlur` disabled `autoProtocol`.** Same shape: the `https://` prefix was never added, and the same dead `rest.onBlur?.()` call.
- **`InputSearch` — a host-supplied `onKeyDown` stopped Enter from triggering `onSearch`.** This one was a pure replacement — the internal handler never chained the host's, so the two could not coexist in either direction.

All three now take the handler as an explicit prop and call it after their own, the idiom `InputAction` already used. A call site passing nothing is unaffected; one that passed a handler gets the behaviour it should have had all along, in addition to its own.

The same shape sat in `Input`, `TextArea` and `InputPin` — the three base components — where nothing had yet triggered it. Closing it there is what stops the next component from inheriting it.

- **`Input` and `TextArea` take `onBlur` as an explicit prop.** It used to travel in the props spread and land on the element after `onBlur={ handleTransformBlur }`, so passing one turned off `processOnBlur` and `revertOnBlurIfInvalid` for that field — silently, since `useTransformValue` was still being handed the very handler it would never get to call. Both now run: the hook's blur pass first, the call site's handler last, exactly as `useTransformValue` always intended.
- **`InputPin` spreads `{ ...rest }` first rather than last**, the way `TextAreaCode` already did. Placed last it overrode the per-box handlers — arrow-key navigation, paste-to-fill, select-on-focus — and, worse, the `maxLength={ 1 }` that makes the component a row of single-character boxes at all.
  - *Migration*: a call site passing `onBlur` to `Input` or `TextArea` will now also get the hook's blur processing, which is what it was documented to get. One relying on props in `rest` to override `InputPin`'s own input attributes will no longer win that contest — pass the component's own props instead.
- **The nine escape-hatch props stop being able to unplug their component.** `pickerProps`, `modalProps`, `calendarProps` (three pickers), `inputProps` (`I18nInput`, `InputModal`), `textAreaProps` and `textAreaMarkdownProps` were all spread *after* the handler wiring them to their host, so a handler passed through one of them replaced it: colour selection, date picking, the i18n write, `openOnFocus`, the colour modal's Apply. Each component's own handler is now applied after the spread. Everything else — `shortcuts`, `months`, `presets`, `maxWidth`, `value`, `min`, `max` — stays overridable exactly as before, which is the whole point of an escape hatch and the only way anything in the repo uses them.
- **Four of those props were not documented at all**, and the five that were said nothing about what may be passed. Each now states which handler it cannot replace. `modalProps` keeps its documented power to override the Modal's defaults, narrowed to the presentation ones: `onAgree` is wiring, not a default.
- **`Tilt` kept neither its handlers nor its styles.** Passing `onMouseMove` or `onMouseLeave` removed the tilt outright, since those two handlers *are* the effect. `style` mattered just as much and was easier to reach for: the element carries the `perspective` and the `transition` the effect depends on, and a call site setting a margin replaced both. Handlers chain now, and the caller's `style` merges over the effect's rather than displacing it.

**Documentation**

- **`Range` and `ListRow` now say what their callback receives.** Auditing the value-versus-event contract turned up two callbacks documented too thinly to act on: `Range.onChange` (a `number`, or the sorted `[start, end]` tuple in `range` mode — never the DOM event) and `ListRow.onClick` (called with no arguments at all, and only while the row is not `disabled`). Both were correct in code and unguessable from the doc, which is the shape every bug in this release started from.

**Lab**

- **The controlled `TextArea` demo threw on the first keystroke.** It read `event.target.value` from a handler `TextArea` calls with the value, so `event.target` was `undefined` and the property access raised a `TypeError` — the same contract the two input components got wrong, except here it crashed the tab outright instead of quietly emptying a field. It takes the value directly now, and carries a probe of its own.
- **New `ValueProbe`, and probes in the currency, card and percentage demos.** The currency demo rendered the component eleven times and asserted nothing about typing — which is exactly how a field that discarded every keystroke stayed invisible for so long. The probe prints the value a field hands back and its type; the currency demo pairs a controlled field with an uncontrolled one so both paths through `useValue` are visible at once.

**Components — picker family (i18n) — BREAKING**

- **`Popover` now localizes its footer.** `applyLabel` and `cancelLabel` resolve prop → i18n bundle at the new `path` prop (default `components.picker`) → English last resort, the same three steps `Modal` took in 0.9.0. They were hardcoded `'Apply'` / `'Cancel'` in the signature, so every picker built on `Popover` had to restate them — and every *app* screen had to restate them again on top.
- **BREAKING — `InputTimePicker`, `InputDateRangePicker` and `InputDateTimePicker` no longer declare their own `applyLabel` / `cancelLabel` defaults.** They forwarded hardcoded values to `Popover` unconditionally, shadowing it exactly as the modal presets shadowed `Modal`. The two footer buttons are now left undefined and `Popover` answers for them.
- **Each picker keeps only the labels that name *what* is picked**, read from its own sub-block: `clear` and `open` from `components.picker.{date,dateRange,dateTime,time}`. A shared « Effacer » would tell a screen reader nothing — « Effacer la période » does.
- **`InputColor` is the exception, and reads `apply` / `cancel` itself.** It opens a `Modal` rather than a `Popover`, so deferring would have given it the modal vocabulary (« OK ») instead of the picker one (« Appliquer »). Its `clearLabel` and `title` come from `components.picker.color`.
- `InputDatePicker` joins the same chain for `clearLabel` / `triggerLabel`, though it never had a footer to begin with.
- New **`@locale/components/picker.js`** bundle (`fr` / `en`): the two footer labels, plus one sub-block per picker.
  - *Migration*: a call site passing its own labels is unaffected. One relying on the implicit defaults without a `components.picker` bundle keeps the same English last resort.

- **`TimeColumns` and `ColorPicker` localize the labels their hosts never exposed.** The "Now" button (`components.picker.time.now`), the preset-palette heading and the eyedropper aria-label (`components.picker.color.{presets,eyeDropper}`) were hardcoded English — and, worse, **unreachable from the outside**: neither time picker forwarded `nowLabel`, and `InputColor` exposes `presetsLabel` / `eyeDropperLabel` only through the `pickerProps` escape hatch. Reading them from the bundle is what makes them localizable at all, not merely convenient. « Now » was visible in the date-time picker of every French screen.

**Components — accessible names (i18n)**

- **The five sortable components share one `handle` key.** `SortableFlexItem`, `SortableGridItem`, `SortableListRow`, `SortableTableRow` and `SortableTreeItem` each declared the identical `'Drag to reorder'` string. They now read `components.sortable.handle`, and `SortableTreeItem` its `toggle` alongside — a handle is a handle whatever it drags, and naming it five times is five chances to drift.
- **`InputPassword` and `InputCounter` / `InputCurrency` localize their controls** through the new `components.input` bundle (`password.{show,hide}`, `counter.{decrease,increase}`). Like the sortable handles, no host ever passed them, so a screen reader announced "Show password" and "Increase" on an otherwise French form.
- New **`@locale/components/sortable.js`** and **`@locale/components/input.js`** bundles (`fr` / `en`).
- Nothing here is visible copy — these are `aria-label` (and `title`) values only, so no screen changes. Each keeps its prop as an override and its English string as a last resort, the same three-step resolution as `Modal` and `Popover`.

**Lab**

- The three picker demos stop hardcoding `applyLabel="Appliquer"` / `cancelLabel="Annuler"` (and `title`). They were masking the very resolution they should exercise — switching the lab language and reopening a picker is now the regression test.

## [0.9.0] — 2026-08-05

**Components — modal family (i18n) — BREAKING**

- **`Modal` now localizes its own labels.** `agree`, `disagree` and `closeTitle` each resolve in three steps: the explicit prop first, then the i18n bundle read at the new `path` prop (default `components.modal`), then an English last resort. Until now the three were hardcoded English defaults in the signature, so **every single call site had to re-supply them** or leak an English label — a forgotten `disagree` surfaced a stray "Cancel" in an otherwise French dialog, and `closeTitle` was so easy to overlook that a consuming app had it on 2 modals out of 39. Leave the props out and the modal localizes itself; pass one for the genuinely one-off label a bundle should not carry.
- The bundle lookup is **non-throwable** (`useI18n( path , NO_LOCALE , false )`), unlike `Pagination`'s: a `Modal` renders on public pages that may sit outside any `LocaleProvider`, and the English last resort covers that case rather than crashing.
- New **`@locale/components/modal.js`** bundle (`fr` / `en`), carrying the base `agree` / `disagree` / `close` and one sub-block per preset.

- **BREAKING — `ConfirmModal`, `AlertModal` and `InputModal` no longer declare their own label defaults.** They used to destructure `agree = 'Confirm'` / `'OK'` / `'Apply'` and `disagree = 'Cancel'` and forward them **unconditionally**, so `Modal` always received a defined value and could never tell "not supplied" from "supplied". That shadowing is what made the fix above impossible without touching them. Each preset now owns only the label that genuinely differs from the base — its `agree`, read from `components.modal.{confirm,alert,input}` — and leaves `disagree` and the close button to `Modal`. `InputModal.actionLabel` follows the same rule (`components.modal.input.action`).
  - *Migration*: a call site that already passes its own labels is unaffected. One that relied on the implicit defaults **without** a `components.modal` bundle now reads `'OK'` where `ConfirmModal` used to read `'Confirm'` — declare the bundle, or pass `agree` explicitly.
  - `AlertModal` also stops forwarding `disagreeColor`, which was inert next to its `showDisagree={false}`.
- Presets no longer inject their footer props when a **`footerNode`** is present. They previously forwarded `agreeColor`, `showAgree` and friends in every case, which tripped `Modal`'s development warning with a list of prop names the caller had never written.

**Components — `Modal` (footer)**

- **Fixed — `footerClassName` was applied twice**, on the sticky footer wrapper *and* on the inner `modal-action` row through `getModalActionClasses`. A single `justify-between` or `px-4` landed on two nested elements at once. It now goes to the `modal-action` row only, which is what call sites actually aim at, and the wrapper stops building its class list by string concatenation — the one spot in the file bypassing `cn()`, and therefore tailwind-merge.

**Components — `SplitPanel`**

- `closeAriaLabel` joins the same resolution chain, reading `close` from the new `components.splitPanel` bundle at the new `path` prop. Its hardcoded default was `'close panel'` — untranslated, and lowercase where every other accessible name in the library is capitalized.

**Contexts**

- New **`contexts/locale/noLocale.js`** exporting `NO_LOCALE`, the frozen empty object handed to `useI18n` when no bundle is expected to answer. Hoisted so every component passes the same reference across renders instead of allocating a fresh `{}` each time.

**Locales**

- Removed `@locale/components/buttons/inputClear.js` — byte-for-byte identical to `clear.js`, and referenced by no component. `clear.js` also declared its object as `const inputClear`, a copy-paste slip.

**Lab**

- `/lab/modals` gains a **Localized labels** block: a `Modal`, a `ConfirmModal` and an `AlertModal` with no label prop whatsoever. Switching the lab language and reopening them is the regression test for the whole resolution chain, including the accessible name of the header close button.

## [0.8.1] — 2026-08-02

**Components — `InputDate` / `InputDateRange` (parse-effect loop fix)**
- **Fixed — an inline `onDate` / `onDateRange` handler could loop the page** ("Maximum update depth exceeded", met in production in a quote-creation modal). The parse effect keys on the handler, which parents recreate on every render — `InputDatePicker` does, and apps pass inline arrows — so it re-ran on every parent render and re-emitted a **fresh `Date` instance** each time; any non-idempotent setState in the handler then fed the next render, closing the loop. A ref now stamps the last emitted value (`getTime()`, a `start:end` pair for the range, or `null`) and the handler is only called when the parsed value **actually changed**. The first emission on mount is preserved, including `null` for an empty field.
- `min` / `max` join the parse-effect deps — they take part in parsing and were missing, and the stamp guard makes their per-render identity churn (`min={ new Date() }`) harmless.
- Audited and left alone, already sound : `InputDateTimePicker` keeps `onDateTime` out of its effect deps, `useTime` bails out through `usePrevious`, and `InputDatePicker`'s per-render handlers are fine once the emission is idempotent.

**Lab**
- `/lab/dates` gains a regression block : both pickers wired to inline handlers doing a never-idempotent setState (a counter plus a fresh object) — the exact shape that looped. The visible emit counters must settle at one emit on mount, plus one per real change.

## [0.8.0] — 2026-07-30

**Components — `Steps` / `Step` (new)**
- New **`Steps`** and **`Step`** (`components/steps/`) — an ordered process on DaisyUI's `steps`: a checkout funnel, a multi-part form. `Steps` takes `items` or raw `<Step>` children, the same pair of shapes `Dropdown`, `Tabs` and `Stats` accept.
- **`current` does the colouring.** In raw DaisyUI you place `step-primary` by hand on every step already reached. Here an index or an item `id` drives it, through **three independent colours** so the three states can be told apart: `color` for the steps behind (default `primary`), `currentColor` for the one in progress (falls back to `color`), `upcomingColor` for those ahead (omitted leaves DaisyUI's grey). An item's own `color` beats all three, and leaving `current` unset disables the automatic colouring entirely.
- **Fixed the progress bar ending one step early.** DaisyUI tints the connector reaching a step only when the step before it carries the same colour — that pairing *is* the filled bar. Give the current step a colour of its own and the segment leading up to it drops back to grey, even though that ground has been covered. The connector reaching the current step is therefore coloured with `color`, independently of the bubble, through a `before:bg-* before:text-*` literal per colour (the connector's `border: 1px solid` takes its colour from `color`, so both have to be set). The bar now runs to where the user stands and the bubble alone marks the state. Skipped on the first step, which has no connector, and on any step carrying its own `color` — there the caller has taken over. Also exposed as `connectorColor` on `Step` for the composed form.
- **Steps can be activated.** An item with `onClick` renders its label as a `<button>`, one with `href` as a `next/link` — the pattern `Dropdown` already uses. `href` plus `disabled` falls back to a disabled button, a disabled link being no such thing.
- **The container is an `<ol>`, not DaisyUI's `<ul>`**, since a process is ordered and the CSS only ever targets classes — the change is free. The step at `current` carries **`aria-current="step"`**: without it a screen reader reads a flat list of labels with no idea where the user stands, and the numbered bubble is no help, being generated by a CSS counter and therefore neither selectable nor reliably announced.
- **Three mutually exclusive ways to fill the bubble**, in DaisyUI's own order: `icon` *replaces* it (the selector is `& > .step-icon, &:not(:has(.step-icon)):after`, so the pseudo-element and its counter step aside), `content` feeds `data-content` and overrides the counter (an empty string blanks the bubble), otherwise the counter numbers the step.
- `direction` accepts a breakpoint object like `Stats`, through `getResponsiveDefinition` — worth reaching for, since `.steps` is an `inline-grid` with `overflow: auto hidden` and would otherwise scroll sideways on a narrow screen instead of stacking.

**Themes — `themes/components/step.js` (new)**
- `getStepsClasses`, `getStepClasses` and `getStepIconClasses`. Step colours are a **closed DaisyUI set** of eight, not the open `textColor` map, because `step-*` also tints the connector — so only the classes DaisyUI ships can work.

**Lab**
- New **`/lab/steps`** page under *Display*: a live funnel with Previous / Next, the three colour rows and labels that can be clicked to go back; the three bubble mechanisms; direction with its responsive form; and free per-step colours with no `current` at all.

**Components — `ChartFrame` (empty state on `EmptyState`, and an accessibility fix it exposed)**
- **Fixed — the empty state was unreadable to a screen reader.** The frame carries `role="img"`, which collapses its whole subtree into one labelled image. That is right for a chart and wrong for a placeholder: only `ariaLabel` was ever announced, the empty text never was, and anything richer put in its place — a description, a retry button, a live region — would have been swallowed silently. The role and its label now **step aside while the frame is empty**, so the text inside speaks for itself. Loading keeps the role: the frame still stands in for the chart that is coming, nothing readable is hidden, and `aria-busy` needs a role to sit on.
- **The default empty state is now an `EmptyState`** instead of a bespoke centred line, so charts share the look and the structure of every other empty surface in the library. Visible change: the label goes from muted, normal weight to the `EmptyState` title — semibold at full contrast.
- **New `emptyProps`**, spread onto that default `EmptyState` for an icon, a description, actions or `announce`. It is reachable **on `ChartFrame` itself only**: the fourteen chart wrappers forward `emptyLabel` and `emptyState` and were deliberately left untouched, so from a chart a rich empty state goes through `emptyState={ <EmptyState … /> }`.
- The role is still written as a **literal in two return branches** rather than computed. A conditional `role` reads better but blinds the ARIA lint rule — which is exactly how the `aria-busy` / `aria-label` mismatch a first attempt introduced here got caught.
- **Lab** — `/lab/charts` gains a second empty chart next to the existing one, carrying an icon, a description and a *Réinitialiser* button. That composition was impossible before: the button sat under `role="img"` and could not be reached.

**Components — `Stats` / `Stat` (new)**
- New **`Stats`** and **`Stat`** (`components/stats/`) — KPI blocks on DaisyUI's `stats`. `Stats` takes `items` or raw `<Stat>` children, the same pair of shapes `Dropdown` and `Tabs` accept. `Stat` has five optional slots: `title`, `value`, `description`, `figure`, `actions`.
- **Every part takes its own colour.** DaisyUI exposes no colour modifier on the stat parts — its own examples drop plain utilities on them and routinely tint the value and the description differently. So `titleColor`, `valueColor`, `descriptionColor` and `figureColor` each stand alone, while `color` acts as the shared accent for the value and the figure and loses to any of them. They resolve through the existing `themes/colors/textColor` map, so all 25 theme colours are available and no private map was added.
- **The figure is rendered last in the DOM, and hidden from assistive technology.** DaisyUI places every part with an explicit `grid-column` / `grid-row` rather than by source order, so moving the figure to the end changes nothing visually while letting a screen reader announce "Mentions, 25.6k" instead of opening on a bare number — which is what DaisyUI's own third example does. `aria-hidden` because an icon beside an already-labelled number adds nothing; `figureDecorative={ false }` when it does carry information, such as an avatar naming whose stat it is.
- **`direction` accepts a breakpoint object**, through the same `getResponsiveDefinition` helper as the `rating` and `tab` sizes: `direction={{ xs: 'vertical', lg: 'horizontal' }}` emits `stats-vertical lg:stats-horizontal`. Hence the `@safelist` block — those classes are assembled at runtime. No `2xl`, DaisyUI ships none.
- **Two DaisyUI behaviours documented rather than papered over.** `.stats` is an `inline-grid`, so it hugs its content and a full-width band needs `w-full`; and it carries `overflow-x: auto`, so blocks **scroll sideways rather than wrap** once they outgrow the container. Kept faithful for now — an explicit option to switch the overflow mode is a follow-up, once the demo has been lived with.

**Themes — `themes/components/stat.js` (new)**
- `getStatsClasses` and `getStatClasses` plus the five part generators. The part generators are built from one internal factory, since they differ only by their base class and all accept the same optional colour.

**Lab**
- New **`/lab/stat`** page under *Display*: the band and its slots, a live four-row colour picker showing per-part precedence, direction with its responsive form and a deliberately narrow container to expose the horizontal overflow, then centring and actions.

**Components — `EmptyState` (new)**
- New **`EmptyState`** (`components/EmptyState.jsx`) — the placeholder shown where content would be: an empty list, a search with no result, a panel before its first item. Four optional slots (`icon`, `title`, `description`, `actions`), each dropped entirely when its prop is falsy.
- **A house component, but not a new vocabulary.** DaisyUI has no empty-state primitive, so the classes are plain Tailwind on theme tokens. The naming follows what the chart family already established through `ChartFrame` (`emptyLabel`, `emptyState`), so the words stay the same across the library.
- **New `announce` (opt-in, default off).** An empty state that appears *in response to an action* — a search returning nothing, a filter narrowed too far — is a status message: without `role="status"` a screen reader says nothing at all and the user types into silence. But on the first render of a list that simply has no items yet, announcing it is noise. The distinction is the caller's, so the prop is explicit rather than inferred.
- **The title renders as a `<p>`, not a heading** — the opposite call from `Card`, deliberately. A card is a block of content that earns a place in the document outline; an empty state is a status message, and defaulting it to `h2` would pollute the outline of every page holding a list. `titleAs` covers the case where the empty state genuinely owns a region.
- **The size scale is about breathing room, not type.** `sm` / `md` / `lg` drive vertical spacing and icon scale while the description keeps its size — an empty state inside a `SidePanel` or a table cell cannot take the space a full-page one does. The icon is sized through the container's font size, which works because `react-icons` renders at `1em` and keeps working for any other node.
- The icon is marked `aria-hidden`: it restates the title, so announcing it would only repeat.

**Themes — `themes/components/emptyState.js` (new)**
- `getEmptyStateClasses` plus the four part generators (icon, title, description, actions), on the same shape as the rest of the family. The description carries `max-w-prose` so a long explanation does not stretch across a wide container into an unreadable single line.

**Lab**
- New **`/lab/emptyState`** page under *Display*: the anatomy next to its bare minimum, the three sizes including one nested in a `Card`, and a live filter whose no-result state is the announced one.

**Components — `Card` (new)**
- New **`Card`** (`components/Card.jsx`) — the DaisyUI card shell driven by slots (`image`, `title`, children, `actions`), like the rest of the library. Every slot whose prop is falsy is dropped entirely, so an image-less card emits no empty `<figure>` and no phantom actions row.
- **`image` takes a node, not a source.** A `next/image`, a plain `<img>`, an SVG — or our own `Picture`, whose corner and center slots then lay a badge or a play button over the photo without `Card` needing an overlay API of its own.
- **New `titleAs` (default `h2`).** DaisyUI hard-codes its title as an `<h2>`. A card lives inside a list, in the middle of a document outline, so leaving every card at `h2` breaks that outline as soon as one is nested under an existing `h2`. A deliberate divergence from `Modal`, which keeps its `<h3>` hard-coded — a dialog is an isolated heading context, a card is not.
- **`side` accepts a breakpoint, not just a boolean.** `side="lg"` gives the vertical-on-mobile, horizontal-on-desktop layout DaisyUI documents. Whole class literals per breakpoint, and the prop stops at `xl` because DaisyUI ships no `2xl` variant.
- **New `input` slot for selectable cards.** DaisyUI turns a card into a selection control through `:has()` — a checked checkbox or radio lights the card outline, and the input is hidden with `appearance: none`. The rule matches **direct children of the card**, so the input cannot travel through `children`, which lands inside `card-body`. Pair it with `as="label"` to make the whole block clickable.
- **The selection outline is drawn in `currentColor`**, 2px outside the card — so a card with light text gets a light outline, invisible on a light page. Not something the API can hint at and not documented upstream, so the JSDoc gives the fix: drive it with a text colour on the root and restore the body colour through `bodyClassName`.
- **`card-actions` defaults to `justify-end`**, which is what every example in the DaisyUI docs pairs it with — better a default than a class to repeat at every call site. Overridable through `actionsClassName`.

**Themes — `themes/components/card.js` (completed)**
- The generator already existed and, checked against DaisyUI 5.7.4, was **correct and complete on the root class** — it was simply imported by nothing. Completed rather than rewritten: the `after` / `before` parameters the rest of the family takes, the three part generators (`getCardBodyClasses`, `getCardTitleClasses`, `getCardActionsClasses`), and `side` accepting a breakpoint.
- **The default export and the `getCardClassNames` name are unchanged.** It is published through `./themes/*`, and `labelBadge.js` already carries the same suffix — two naming conventions coexist in the codebase and churning one buys nothing.

**Lab**
- New **`/lab/card`** page under *Display*: slots and their empty states, sizes and styles, the figure in its four arrangements, the heading level, and the selectable form with a live checkbox and radio group.
- The demo runs `Picture` in **`fill`** mode. In its default mode `Picture` lays the image out at its intrinsic pixel size inside an `inline-block` over a `bg-base-300`, which in a card figure means an image ignoring the card width and grey bands showing through — and `card-side` stretches the `Picture` container without reaching the `<img>` one level below. Worth knowing before dropping a `Picture` into any fixed-width container.

**Components — `Indicator` (new)**
- New **`Indicator`** (`components/Indicator.jsx`) — anchors a floating item (a counter, a status dot, a "new" flag) on a corner of whatever it wraps. Sits flat next to `Badge` / `Tooltip` / `Status`, the same family of small display primitives. `align` (`start` / `center` / `end`, default `end`) crossed with `position` (`top` / `middle` / `bottom`, default `top`).
- **It is the positioning mechanism, not the content.** The item is any node — typically a `Badge` or a `Status` — so `Indicator` composes with the existing badges instead of competing with them.
- **A falsy `item` renders no `indicator-item` at all**, so a cart at zero shows no pill rather than a "0". `item={ count > 0 && <Badge>{ count }</Badge> }` is the intended shape, and no extra `show` prop was added for it.
- **Placement modifiers belong on the item, not on the container.** They only set the CSS variables `.indicator-item` reads, which is exactly what lets several items sit at different corners of one container — hence the exported **`IndicatorItem`** for that case, alongside the single-item `item` prop.
- **The item is wrapped in `indicator-item` rather than becoming it.** DaisyUI writes `<span class="indicator-item badge">`, which would mean merging class names into the caller's own node through a brittle `cloneElement`. One extra DOM level costs less and accepts any node as an item.
- **Accessibility is documented rather than abstracted.** The item renders before the anchored content, so a screen reader announces "3, Cart" — and a bare number out of context means nothing. The JSDoc spells out the two correct shapes: the control carrying the whole accessible name with an `aria-hidden` pill, or a pill that names itself.
- **Width caveat.** DaisyUI makes the container `inline-flex` at `width: max-content`, so it hugs its child: wrapping a full-width control shrinks it back unless the width is restated on the container.
- **No responsive placement.** DaisyUI ships `sm:indicator-end` and friends, but the case is rare and supporting it would cost a thirty-class `@safelist` — deliberately left out until something asks for it.

**Themes — `themes/components/indicator.js` (new)**
- `getIndicatorClasses` / `getIndicatorItemClasses`, on the same generator shape as the rest of the family. Alignments and positions reuse the existing `enums/alignments` (`start` / `center` / `end`) and `enums/positions` (`top` / `middle` / `bottom`) — those names already match DaisyUI's, so the component introduces no new vocabulary.

**Lab**
- New **`/lab/indicator`** page under *Display*: the nine align × position combinations, a live cart counter demonstrating the empty state, three pills on a single container, and the `max-content` width trap shown side by side with its fix.

**Components — `Tabs` (accessible tabs, new)**
- New **`Tabs`** (`components/tabs/Tabs.jsx`) — data-driven like `Dropdown` (`items` of `{ id, label, icon, content, disabled }`), controlled or uncontrolled through the house `useValue` hook. Styles `box` / `border` / `lift` (or none), sizes `xs`→`xl` including per-breakpoint objects, and `top` / `bottom` placement.
- **Implements the WAI-ARIA tabs pattern**, which is the bulk of the work and the part a screenshot cannot show: `role="tablist"` / `tab` / `tabpanel`, roving tabindex so `Tab` enters on the selected tab and leaves immediately instead of walking the whole row, Left / Right arrows with wrap-around, `Home` / `End`, and disabled tabs skipped. New `activation` prop — `automatic` (default, arrow selects, the WAI-ARIA recommendation for light panels) or `manual` (arrow moves focus, `Enter` / `Space` selects).
- **The selected state is carried by `aria-selected` alone.** DaisyUI styles `[aria-selected=true]` natively alongside `.tab-active`, so one attribute drives both the look and the accessible state — there is no second class to keep in sync with it.
- **Panels interleave with tabs in the DOM.** DaisyUI reveals a panel through `.tab:is(…) + .tab-content`, so each panel is emitted as the immediate sibling of its own tab rather than grouped after the row. The panel element is always rendered, even when `lazy` defers its children: `tabs-lift` corner rules count siblings, and a missing panel would shift them.
- **New `lazy` (default off).** Off reproduces DaisyUI — every panel mounted, inactive ones hidden — which is what preserves a form's state across tab switches. On, a panel's children are mounted at its first selection and stay mounted.
- **No orientation prop.** DaisyUI 5 dropped `tabs-vertical` (`--tabs-direction` is always `row`), so exposing one would only offer a setting that breaks the layout — same call as `PagedMenu` being vertical-only.
- **Icons are spaced.** DaisyUI leaves `.tab` gapless and expects the caller to space an icon by hand, so an icon sat flush against its label. The generator emits `gap-2`, DaisyUI's own `menu` spacing — tabs are navigation, not buttons (`.375rem`). A label-only tab is unaffected, and `className` still wins.

**Themes — `themes/components/tab.js` (new)**
- New `getTabsClasses` / `getTabClasses` / `getTabContentClasses`, built on the same shape as the other generators (`after` / `before` / `beforeClassName` / `className`, exported constants, `sizes` / `styles` / `placements` arrays and typedefs). Responsive sizes go through `getResponsiveDefinition`, hence the `@safelist` block at the top of the module — those classes are assembled at runtime and the scanner would never see them.

**Components — `TextAreaMarkdown` (tab preview rebuilt on `Tabs`)**
- **Fixed — the tab-mode preview had no container styling.** It carried **`tabs-boxed`**, a DaisyUI 4 class the v5 renamed `tabs-box`, so the tab row rendered unstyled. Same leftover as the `menu-active` fix in 0.7.6.
- **The hand-rolled tabs are gone**, replaced by `<Tabs>` — which also means the mode gains keyboard navigation it never had. As a side effect the editor **keeps its caret and scroll position** when switching back from the preview: the previous implementation unmounted the `TextArea` on every switch.

**Lab**
- New **`/lab/tabs`** page under *Navigation*: the four styles, sizes and placement, a keyboard section with a disabled tab and an `activation` switch, a deferred-mount section that stamps each panel with its render order, and tabs composed inside a `SidePanel`.

**Components — `SplitPanel` (the overlay could not be dismissed)**
- **Fixed — on a phone the panel opened and never closed.** The only way out was DaisyUI's `drawer-overlay` strip, but the default `width` was `w-full` below `sm` : the panel covered that strip entirely, leaving nothing to tap. The default now stops at **`w-[85%]`** on the smallest screens so the strip stays reachable, and the JSDoc spells out that a full-width value traps the panel open — it is not something a caller can guess.
- **New `showCloseButton` (default on).** A dismiss button in the panel corner while it overlays, dropped once the panel is pinned and there is nothing left to close. It is a `<label>` pointing at the same checkbox as the overlay, so the component keeps a single dismiss mechanism rather than two to hold in sync.
- **`Escape` now closes the overlay.** The real defect behind the report : the overlay strip and the close button are both pointer affordances, so a keyboard user who opened the panel had no way out at all. The handler stands down when a `<dialog>` or an open popover sits in the top layer above the panel — that surface owns `Escape`, and firing underneath it would dismiss two at once.
- **Lab** — the second `/lab/panels` section no longer passes a full-width panel.

**Components — `charts` (new family, lots C0 + C1)**
- New **`BarChart`** and **`LineChart`** (`components/charts/`), the first two of a nine-chart family (Line, Bar, StackBar, Pie, RadialBar, Radar, Waffle, Calendar, Chord). **StackBar is not a separate component** — it is `<BarChart stacked />`, which maps to nivo's `groupMode="stacked"`.
- **Built on nivo, wrapped rather than re-exported.** The public API is ours (`data`, `height` / `aspect`, `renderer`, `palette`, `legend`, `animate`, `margin`, `theme`, `xAxis` / `yAxis`), with `nivoProps` spread last as the escape hatch. nivo stays an implementation detail we can swap or fork — which matters, because upstream ships releases slowly (0.99.0 dates from May 2025, while `master` is still active).
- **Why nivo and not a hand-rolled engine.** It is the only library covering all nine charts in one visual system — recharts and Observable Plot have no Chord, Waffle, RadialBar or Calendar. Measured with esbuild (minified + gzip, React external): the **eight nivo packages together weigh 142 kB, less than recharts alone at 158 kB**; a single chart costs ~70 kB and each additional one ~5–15 kB, since the d3 / react-spring / lodash core is shared. Rebuilding the equivalent means ~24 700 lines of TypeScript across 271 files (13 300 for the charts, 11 400 for the shared engine — axes, scales, colors, legends, tooltips, arcs, voronoi).
- **`@nivo/bar` and `@nivo/line` are optional peer dependencies**, not hard ones. `peerDependencies` alone would not help — npm ≥ 7, pnpm and bun all auto-install peers — so they are paired with **`peerDependenciesMeta.optional`**, which suppresses both the install and the missing-peer warning, plus `devDependencies` for the lab. The point is less the ~14 MB install than **avoiding a duplicated `@nivo/core`** in a consumer that already depends on nivo: two copies mean two sets of nivo's React contexts, and tooltips and theming break silently.
- **Charts fail at build time, not at runtime, when nivo is absent.** The library publishes raw source, so a consumer's bundler only resolves `@nivo/*` if it actually imports a chart — anyone using only `Button` or `Input` never sees them.

**Themes — `themes/charts/` (chart chrome)**
- New **`useChartTheme`** (`hooks/`) building nivo's `theme` object from the active DaisyUI theme. It targets DaisyUI 5, where `--color-base-content` already holds a complete color — the DaisyUI 4 form (`oklch(var(--bc))`) produces invalid CSS here.
- **Colors are injected resolved (hex), never as `var()`.** nivo emits theme colors two ways: inline styles for texts, where `var()` resolves, but **presentation attributes** (`stroke="…"`) for grid and axis lines, where support is not specified — and canvas renderers cannot resolve `var()` at all. Resolved values keep one code path across SVG and canvas. They come from the existing `extractThemeColorsFromDOM` / `useThemeColors`, so charts follow the light/dark toggle with no work from the caller.
- **The first frame is neutral, not wrong.** Theme colors are read from the DOM in an effect, so they are empty on the first render; every color falls back to `currentColor` or `transparent` instead of nivo's default black.
- New **`useChartPalette`** and `themes/charts/palettes.js`: `nivo` (default, nivo's own scheme), `brand` (derived from the theme's `primary` by hue rotation with lightness/chroma modulation), `theme` (DaisyUI semantics), or an explicit array. **`brand` switches to a hand-tuned palette past 6 series**, with a dev warning: measured minimum ΔE across all pairs drops to 10.0 at 6 series and 10.4 at 8 — and nivo's own scheme is worse (7.4). Distinguishability comes from hue spread, which is exactly what walks away from brand hues, so the two goals cannot both hold past ~5 series. Interpolating `primary → secondary → accent` was measured at ΔE 5 for 8 series and rejected: a smooth gradient is right for *sequential* data, wrong for *categorical*.
- **Marks are separated from the background by their border, not by the palette.** No categorical palette reaches the WCAG 3:1 non-text ratio on these themes — nivo sits at 1.25:1 on a light background, Tableau10 at 1.50:1 — so every mark carries a `darker 0.8` border.
- New **`getChartMargin`** (`themes/charts/margins.js`) computing margins from axis titles, tick rotation and legend side, replacing the hardcoded `margin={{ top: 40, right: 80, bottom: 80, left: 80 }}` that had to be re-tuned by hand on every chart. The `margin` prop still overrides, side by side.
- New **`getChartLegends`** (`themes/charts/legends.js`) reducing nivo's dozen positional fields to `legend={ position }`. Placement is derived from the **already-computed margin**, so the legend always lands in the room reserved for it. Item colors are left unset so nivo inherits `theme.legends` — a hardcoded `itemTextColor: '#999'` disappears in the dark theme.
- New **`getChartAxis`** (`themes/charts/axes.js`) mapping `xAxis` / `yAxis` onto `axisBottom` / `axisLeft` and computing `legendOffset`. `xAxis` is always the bottom axis and `yAxis` the left one, whatever `layout` is. On a time scale, ticks are formatted through `Intl` seeded with the active dayjs locale, so day/month order follows the locale instead of being frozen.

**Components — `ChartFrame`, `ChartTooltip`**
- New **`ChartFrame`** owning the sizing box (`height` or `aspect`): nivo's `Responsive*` components measure their parent, and a parent with no resolved height measures zero — which otherwise means a `<div className="w-full h-[500px]">` around every chart.
- New **`ChartTooltip`**, plain HTML with DaisyUI classes rather than nivo's inline-styled tooltip, so it inherits the design tokens in both themes instead of restating background, border, radius and shadow. `buildChartTheme` neutralizes `theme.tooltip.container` so this component owns the whole look. Takes a single row or several, which is what a stacked bar or a line slice needs.
- **`animate` is forced off under `prefers-reduced-motion`**, and `useMesh` (the voronoi hover mesh) is forced on for `LineChart` — disabling it only degrades hovering.
- **Lab** — new **`/lab/charts`** page (under *Graphiques*): Line with 5 series, Line on a time axis, Bar, StackBar with 6 series and a horizontal Bar, plus a palette selector to compare `brand` / `theme` / `nivo` against the light and dark themes.

**Components — `PieChart`, `RadialBarChart` (lot C2)**
- New **`PieChart`** (SVG and canvas). `innerRadius` drives the hole and **defaults to `0.5`, i.e. a donut** — the middle of a pie carries no information, and slices are compared by angle either way; pass `0` for a full pie. Arc link labels are on by default and read `id (value)`; `arcLinkLabel` overrides the accessor.
- New **`RadialBarChart`**, one ring per serie, for comparing a few series across the same few categories where a grouped bar chart reads as a wall. **SVG only — nivo ships no canvas renderer for it**, so the component has no `renderer` prop. Colors are resolved per *category*, not per serie, which is how nivo assigns them.
- **Arc label colors go through `{ theme: 'labels.text.fill' }`** rather than a hardcoded value, so they follow the DaisyUI theme like the rest of the chrome.
- New **`getRadialMargin`** (`themes/charts/margins.js`) for charts drawn in a circle. `getChartMargin` reasons about axes, which these do not have: here the box is eaten by the arc link labels and the legend. Getting it wrong does not clip a label, it silently shrinks the circle — so link-label room is reserved on all four sides, and turning the labels off reclaims it and grows the chart.
- **New `labelFontWeight`** on `useChartTheme` / `buildChartTheme` (default `500`), applied to `theme.labels.text` — the single path nivo uses for arc labels, pie link labels and bar labels alike. Data labels sit on top of colored marks rather than on the background, so they carry more weight than the chrome, which stays at the normal weight to remain in the background. **The rendered weight depends on what the app font ships**: a family without the requested face snaps to its nearest available one — Lato, for instance, jumps straight from 400 to 700 with nothing in between.
- **Lab** — the charts lab is now split in two pages under *Graphiques*: **`/lab/charts`** (*Lignes & barres*) and the new **`/lab/circulars`** (*Circulaires*, Pie and RadialBar). The palette selector and section header moved to shared `PalettePicker` / `Section` demo components rather than being duplicated per page.

**Components — `RadarChart`, `WaffleChart` (lot C3)**
- New **`RadarChart`**, plotting several series over the same dimensions, one spoke each — for comparing *profiles* rather than magnitudes. **SVG only**, so no `renderer` prop; past a handful of series the polygons stop being readable anyway. Hovering selects a whole spoke rather than one point, so the tooltip lists every series at once through `ChartTooltip`'s multi-row form.
- New **`WaffleChart`**, a grid of `rows × columns` cells, which reads small proportions better than a pie — counting cells beats comparing thin angles. **`total` is deliberately not derived from the data**: values summing below it leave empty cells, which is what lets a waffle show "42 % of a target" instead of only a breakdown. Empty cells take a DaisyUI theme color rather than a fixed grey, so they survive the dark theme. SVG and canvas; nivo's third HTML renderer is not exposed.
- **`getRadialMargin`'s `arcLinkLabels` option is now `outsideLabels`.** The behaviour is unchanged, but the function now serves radar and waffle too, and the old name only made sense for a pie. Unreleased, so no migration.
- **Lab** — Radar joins **`/lab/circulars`** (with a second instance showing `gridShape="linear"`), and a new **`/lab/grids`** page (*Grilles*) hosts Waffle — the page Calendar will join in C4.

**Components — `CalendarChart`, `TimeRangeChart`, `ChordChart` (lot C4)**
- New **`CalendarChart`** (SVG and canvas) — one cell per day between `from` and `to`, the contribution-graph shape — and **`TimeRangeChart`** (SVG only), the same grid over an arbitrary span rather than whole calendar years, for the last few weeks where a year of empty cells would be noise. Both ship in `@nivo/calendar`, so `TimeRangeChart` costs no extra dependency.
- **New sequential palettes.** These charts map a *quantity* to a color, so `getChartColors` is actively wrong for them: a categorical palette maximizes the distance between adjacent entries, which on a quantitative scale destroys the ordering the reader needs. `getSequentialColors` builds an ordered ramp instead, and `useChartPalette` takes a `sequential` flag to pick it. The ramp flips with the theme — pale to deep on a light background, deep to bright on a dark one — so the low end never sinks into the canvas.
- **Day-grid structural colors now come from the theme** (`themes/charts/calendar.js`). `emptyColor`, `dayBorderColor` and `monthBorderColor` are plain nivo props rather than theme paths, and nivo defaults them to `#fff` and `#000` — left alone, the dark theme renders a black grid on a black background. Borders take the *surface* color on purpose: the cells are separated by gaps of background, not by drawn strokes.
- New **`ChordChart`** (SVG and canvas), showing flows *between* entities rather than values *of* entities. **`data` is a square matrix**, the only chart in the family with that shape: `data[i][j]` is the flow from `keys[i]` to `keys[j]`. It has two tooltips because there are two things to hover — an arc (one entity's total) and a ribbon (one flow, listed in both directions).
- New **`getGridMargin`** (`themes/charts/margins.js`) for charts that label their columns *above* the grid and their rows to its *left* — the mirror of `getChartMargin`, which puts them bottom and left. The uniform inset `getRadialMargin` gives suits a pie, whose content is all inside the circle; on a grid it clipped the month labels instead of shrinking the grid. TimeRange reserves 86 px on the left for spelled-out weekday names.
- **Lab** — Calendar and TimeRange join **`/lab/grids`**, Chord joins **`/lab/circulars`**.

**Components — `HeatMapChart` (lot C5)**
- New **`HeatMapChart`** (SVG and canvas) — a matrix of cells colored by value, for spotting where a quantity concentrates across two dimensions at once.
- **Colors are a scale config here, not a list.** nivo takes a continuous color scale for this chart rather than an array of series colors, so the sequential ramp is wrapped in a `quantize` config: discrete buckets, which read better than a smooth gradient when a cell has to be mapped back to a value.
- **New `getContinuousLegends`** (`themes/charts/legends.js`). A quantitative scale has no discrete entries to list, so it needs a gradient bar with ticks — nivo models that as a different shape entirely (`length`, `thickness`, `ticks` instead of `itemWidth` and `symbolShape`), which no amount of sharing with the categorical builder would reconcile. The `legend` prop behaves the same from the outside.
- **`getChartAxis` now handles a top axis.** The axis title always sits further out than the ticks, so its offset points away from the plot area — which means it flips sign on the top side. It was previously computed for bottom and left only, and a heatmap labels its columns on top.
- **Lab** — HeatMap joins **`/lab/grids`**, with a second instance showing `labels={false}` and a right-hand legend.

**Components — `PolarBarChart`, `MarimekkoChart` (lot C6)**
- New **`PolarBarChart`**, taking the same data as `BarChart` — one object per index, one key per series — and laying the bars around a circle instead of along an axis. The rose or coxcomb shape, for cyclical indices where wind directions or months read better wrapped than in a straight line. **Not the same chart as `RadialBarChart`**, which draws one concentric ring per serie; here every bar radiates from the center and the circle is divided by index.
- New **`MarimekkoChart`**, a stacked bar chart where each bar's *thickness* carries a value too, so it shows a breakdown and a weight at once. It takes **three separate accessors** — `id` names each bar, `value` drives its thickness, `dimensions` lists the stacked slices — which is what makes it unusual: a bar can be thin and tall or thick and short, and both readings matter. `offset="expand"` normalizes every bar to the same length, turning the stacks into percentages while thickness keeps the absolute weight.
- Both are **SVG only** — nivo ships no canvas renderer for either.
- **Lab** — PolarBar joins **`/lab/circulars`**, Marimekko joins **`/lab/charts`** (with a second instance showing `offset="expand"`).

**Components — empty and loading states for every chart (lot C7)**
- **`ChartFrame` now owns the empty and loading states**, so all fourteen charts get them at once instead of every call site guarding by hand. A chart fed from an API previously rendered a blank frame while loading and an *indistinguishable* blank frame when the query came back empty. New props, forwarded by every chart: **`loading`** (renders a `Skeleton`), **`emptyLabel`** (text, defaults to `No data`) and **`emptyState`** (replaces the default entirely). The box keeps its size in all three states, so the page does not jump when data lands.
- New **`isChartDataEmpty`** (`helpers/charts/`). The family carries four data shapes and "empty" differs in each — a series chart whose entries all hold empty `data` arrays has plenty of objects and nothing to plot. It recognizes flat lists, nested series and matrices; a matrix of zeros counts as empty, since a chord with no flow anywhere draws nothing.
- **The two fragile shapes are now guarded rather than left to throw.** `ChordChart` takes a square matrix that nivo indexes against `keys` without checking the two agree, and `MarimekkoChart` reads three separate accessors that nivo dereferences without checking they exist — in both cases a malformed input threw mid-render instead of drawing nothing. New `isChordDataValid` and `isMarimekkoDataValid` catch it up front, show the empty state, and warn in development with the specific reason.
- **Fixed a name collision found while wiring this.** The four grid charts held a local `empty` carrying the *color* of empty cells; passing that to the frame's new `empty` flag would have made a colour string act as a truthy "no data", showing the empty state permanently. The colour local is now `emptyCell`.
- **Lab** — a section on `/lab/charts` toggles a loading state and shows an empty chart side by side with a populated one.

**Components — chart accessibility and API sweep (lot C8)**
- **Every chart now takes `ariaLabel`, `ariaLabelledBy` and `ariaDescribedBy`**, and warns in development when it has neither of the first two — an SVG chart without a text alternative is simply absent for a screen reader.
- **The ARIA attributes go on `ChartFrame`, not on the nivo component, because nivo's own support is uneven**: `@nivo/pie`, `@nivo/calendar` and `@nivo/marimekko` accept only `role`, with no `ariaLabel`. Forwarding to nivo would have left four of the twelve charts silently without an alternative. On the wrapper they are uniform and independent of what each package implements. The frame carries `role="img"`, which hides the SVG internals from assistive technology — hundreds of unlabelled paths are noise, and the label is the readable summary that replaces them. It also sets `aria-busy` while loading.
- **API sweep across the twelve charts.** An audit of the destructured props showed most of the variation is legitimate — `radialAxis` only means something on a polar chart, `from`/`to` only on a day grid — and turned up four real gaps, now closed: `valueFormat` was missing from `CalendarChart` and `TimeRangeChart` though nivo supports it; `LineChart` gained `xFormat` and `yFormat`, its equivalent of `valueFormat`; and the day and month border widths on the calendar charts were hardcoded to `2` instead of being exposed. Sixteen props are now common to all twelve.
- **Deliberate differences, for the record**: `renderer` is absent from `MarimekkoChart`, `PolarBarChart`, `RadarChart`, `RadialBarChart` and `TimeRangeChart` because nivo ships no canvas renderer for them; `legend` defaults to `false` on the calendar charts and `'bottom'` elsewhere; `ChordChart` keeps `arcBorderWidth` and `ribbonBorderWidth` rather than one `borderWidth`, since it draws two different borders.
- **Lab** — every chart in the three lab pages now carries a real `ariaLabel` describing what it shows rather than which chart it is.

**Themes — `useChartLayout` (lot C9, internal refactor)**
- New **`getChartLayout`** (`themes/charts/layout.js`) and its hook **`useChartLayout`**, resolving a chart's **margin, legends and axes in one pass**. These three are not neighbouring concerns but dependent ones: the legend is placed from the resolved margin, and each axis derives its title offset from it. That dependency is why the same four memos appeared in every chart, and why the coupling was re-derived by hand each time. A chart now declares *what kind of thing it is* — `'cartesian'`, `'radial'` or `'grid'` — instead of importing the matching margin builder itself.
- **No public API change.** The twelve charts expose exactly the same props; this is internal. Verified by comparing the resolved margin, legends and axes across ten configurations before and after: **29 of 30 outputs identical**, the single difference being the fix below.
- **Fixed — a cartesian chart with no `xAxis` or `yAxis` prop rendered with no axes at all.** An omitted axis resolved to `null`, which tells nivo to draw nothing, so `<BarChart data indexBy />` came out with bars and no tick labels. Axes are now shown by default, matching nivo's own behaviour; hide one explicitly with `xAxis={ false }` or `xAxis={{ hide : true }}`.
- The chart bodies drop from 39 memos to 13 — the remainder being genuinely chart-specific work such as inferring series keys or resolving a scale. The point is less the ~110 lines than the localization: this exact coupling had already changed in three of the previous lots, touching several files each time.

**App — body font moves from Lato to Nunito**
- **Lato ships no weight between 400 and 700.** That is a hard limit of the family, not a loading choice, and it meant chart data labels could not sit one step above the chrome without jumping to full bold. **Nunito** carries 200–900, so `labelFontWeight` at its intended `500` renders as an actual intermediate weight; its rounded terminals also sit closer to the product's identity than a neutral grotesque would. `themes/fonts/lato.js` stays published for consumers — it is simply no longer loaded by the app.
- **Fixed — `global-error.jsx` used a different font from the rest of the app.** It replaces the root layout when that layout throws, so it declares its own fonts, and it was pinned to Inter regardless of what `--font-sans` pointed at. The variable therefore resolved to nothing on that page and the global error screen silently fell back to `sans-serif`. It now loads the same font as the layout.

**Components — `SidePanel` (off-canvas side panel, new)**
- New **`SidePanel`** (`components/panels/SidePanel.jsx`) — a **full-height panel sliding in from the start or end edge** of the viewport, for product carts, invoice details or filter panels. It is a thin preset over **`Modal`** (same shape as `ConfirmModal` / `AlertModal`), because DaisyUI's **`modal-start` / `modal-end`** placements already style a full-height panel with its slide transition — `SidePanel` only fixes their sizing defaults and picks sensible values. Defaults: `placement="end"`, `width="w-full sm:w-[28rem]"`, `fullScreenBreakpoint="sm"` (full-screen sheet on phones). Every other `Modal` prop is forwarded.
- **Built on `<dialog>`, not on the DaisyUI `drawer`.** The panel opens in the browser's **top layer**, so it sits above any page `z-index` — an app-shell `drawer-side` included — and is immune to the `position:fixed` containing block a transformed ancestor would otherwise create. `.drawer-side` is a plain `position:fixed` element with `z-index:10`, so a drawer-based panel would have to arbitrate stacking by hand, and would break inside any animated wrapper.
- **Stacks natively.** A confirmation modal can be opened above the panel by giving the inner one **`portal`** — the existing escape hatch for DOM-nested dialogs, which the browser's native nested-dialog handling would otherwise close together with its ancestor.
- **Modal by design.** The page behind the panel is inert and scroll-locked. A *modeless* panel — one the user keeps open while still working in the page — is deliberately **not** an option here: DaisyUI's `modal` class is a full-viewport overlay that dims the page, catches every click and locks `:root` scrolling through `:root:has()`, which no class on the element can undo. It needs its own shell and will land as its own component.
- **Lab** — new **`/lab/panels`** page (under *Actions*): placement + switchable widths, and a cart with a pinned total and a stacked removal confirmation.

**Components — `SplitPanel` (inline side region, new)**
- New **`SplitPanel`** (`components/panels/SplitPanel.jsx`) — a side region that **shares the width** with its content instead of covering it: an invoice detail next to the invoice list, an inspector next to a canvas, a filter column next to results. At and above `breakpoint` (default `lg`) it is a permanent sticky column and the content shrinks to make room; below it, it folds into a dismissible overlay driven by `open` / `onOpenChange` — or uncontrolled through `defaultOpen`, via the house `useValue` hook. Built on DaisyUI's `drawer` + `drawer-end` + `{bp}:drawer-open`.
- **Complements `SidePanel`, does not replace it.** `SidePanel` is an overlay: it covers the page, makes it inert and locks scrolling — right for a cart or a confirmation flow. `SplitPanel` never covers anything on a wide screen, so the panel and the content it describes can be read together. That distinction is what the removed `modeless` flag was really reaching for.
- **Safe to nest inside an app shell.** DaisyUI scopes every drawer selector to siblings (`.drawer-end > .drawer-toggle ~ .drawer-side`) and the toggle id comes from `useId`, so an inner panel never drives the outer `Dashboard` / `Drawer` one.
- **The toggle is forced unchecked once the panel is pinned.** Above the breakpoint DaisyUI hides the checkbox and shows the panel regardless, but a *checked* toggle inside a `drawer-open` grid still emits `--page-scroll-lock: revert-layer` on `:root`, competing with the lock an open `Modal` sets. Forcing it unchecked keeps the component out of that arbitration.
- **Transitions are frozen for one frame while the breakpoint flips.** Crossing it swaps `.drawer-side` between its overlay and pinned geometry — `translate` 100% ↔ 0, plus `opacity` and `width` — and DaisyUI transitions all three, so resizing past the breakpoint looked exactly like the panel sliding shut on its own. A `matchMedia` listener drops `transition-none` on the two transitioned elements and restores it after a double `requestAnimationFrame`. Done imperatively because a React state update could land after the browser has already painted the new breakpoint, and through a class rather than inline styles so nothing a caller set on its own content is clobbered.
- **The overlay z-index is dropped once pinned.** The panel carries `z-40` while floating (over page content, under the app-shell sidebar and modals) plus a `{bp}:z-auto` that returns it to the normal flow when it becomes a column — otherwise a pinned panel painted over unrelated overlays sitting earlier in the document.
- **Height stays with the caller.** DaisyUI gives `.drawer-side` a `100dvh` height in both states; in a bounded layout override it through `sideClassName` (e.g. `"lg:h-[calc(100dvh-4rem)]"`), which is DaisyUI's own answer for bounded drawers.
- **Lab** — new **SplitPanel** sections on `/lab/panels` (renamed *Panel Components*, the two components separated by a `Divider`): an invoice list with its detail column and a start / end switch, plus a second instance at `breakpoint="md"`.

**Themes — `getModalBoxClasses` (sizing for the `start` / `end` placements)**
- **New `width` option.** DaisyUI sizes side panels `width:auto`, i.e. shrink-to-fit, so a panel would jump in width as its content changed (an emptying cart, a list still loading). `width` pins it. It applies to the `start` / `end` placements only.
- **`h-dvh` replaces DaisyUI's `100vh`** on side placements: `100vh` ignores the mobile URL bar, which pushed the bottom of the panel — a `footerNode` call to action, typically — under the fold on iOS.
- **`maxWidth` is now ignored for side placements**, where it has no meaning, and `width` takes over. Strictly additive otherwise: `getModalBoxClasses` has a single caller (`Modal`) and no existing modal uses `placement="start"` or `"end"`, so every other placement emits exactly the same classes as before.

**Components — `Modal` (new `width` prop, `usePopover` documented)**
- **New `width` prop**, forwarded to `getModalBoxClasses` and honored by the `start` / `end` placements only. Elsewhere `maxWidth` still governs. No behavior change for existing modals.
- **`usePopover` is now documented for what it actually does.** It was introduced as "non-blocking, for light panels", which oversells it: the root keeps the `modal` class, a full-viewport overlay that still dims the page, still catches every click through its backdrop, and still locks `:root` scrolling via `:root:has()` — none of which a class on the element can undo. It also self-closes when a `<dialog>` opens above it in the top layer. The JSDoc says so and points at `SplitPanel` for a panel the user works alongside. Documentation only, no behavior change.

## [0.7.6] — 2026-07-21

**Components — `Dropdown` (generic menu-in-a-dropdown, new)**
- New reusable **`Dropdown`** (`components/dropDowns/Dropdown.jsx`) — composes the DaisyUI `dropdown` shell with a **`<ul class="dropdown-content menu">`** panel, unlike the bespoke `LangDropDown` / `DisplayDropDown` (which render a `card` of buttons). Data-driven items reuse the native menu modifiers: **`menu-active`** for the active row, **`menu-disabled`** for a disabled one, **`menu-title`** for a section heading; a `divider` type draws a separator. An item with `href` renders a `next/link`, otherwise a `<button>`.
- Controlled open state with the proven pattern from `DisplayDropDown` (toggle on trigger, close on outside click / Escape / item select), optional viewport-aware **`autoPosition`** (`useDropdownPosition`), and `placement` / `direction` via `getDropdownClassNames`. Trigger is either the default `btn` (from `label` / `triggerIcon`) or a custom node / render function.
- The root is sized to its trigger (`w-fit`) so the panel anchors on the trigger even inside a stretching flex parent.
- A **custom trigger node is wrapped in a real `<button>`** (not a `role="button"` div): clicking it takes focus, which is what drives DaisyUI's `dropdown-content` reveal — its `@starting-style` opacity transition fires reliably via `:focus` / `:focus-within`, so the panel now opens for custom triggers (e.g. an avatar) too.
- **Lab** — new **« Dropdown (menu-in-a-dropdown) »** section on `/lab/menus`.

**Components — `PagedMenu` (drill-down navigation, new — DaisyUI `menu-paged`)**
- New **`PagedMenu`** (`components/menus/PagedMenu.jsx`) — a **vertical drill-down menu** built on DaisyUI 5.7's **`menu-paged`** modifier: only one level shows at a time, and an open group's `<summary>` turns into a **Back** button. Pure CSS (`:has(details[open])`) — **no JavaScript state**. It reuses the data-driven navigation model (`link` / `collapse` / `divider` / `title` items) and the recursive `Menu` renderer. Usable standalone (`import PagedMenu from 'oihana-next-ui/components/menus/PagedMenu'`).
- **Vertical only** — `menu-paged` is a vertical pattern (horizontal breaks the reveal), so orientation is intentionally not exposed.
- **`getMenuClasses` gains a `paged` flag** (`themes/navigation/menu.js`) → emits `menu-paged`.
- **`Collapse` gains a paged branch.** A new `PagedContext` (`display/ui/navigation/PagedContext.js`, default `false`) tells `Collapse` to render its `<details>` **native and uncontrolled** (starts closed, toggled by the browser) instead of forcing it open or reading the `NavigationProvider`. Additive and opt-in: every existing menu (sidebar, persistence demo) is unaffected.
- **Lab** — new **« Paged menu (menu-paged) »** section on `/lab/menus` (a 3-level drill-down: Produits → Électronique → Téléphones/Ordinateurs).

**Navigation — `menu-title` sections (new item type)**
- **New `title` navigation item type.** The data-driven navigation model now accepts `{ type: 'title', label, Icon?, className? }`, rendered as a non-interactive **`<li class="menu-title">`** section heading, so a menu can group its items under labelled sections alongside `link` / `collapse` / `divider`. New `TITLE` constant in `contexts/navigation/types.js`, new `display/ui/navigation/Title.jsx`, wired into the item registry. Labels are localized automatically through `mapI18nItem` (via the item `id`), like every other item. `menu-title` is a native DaisyUI class — no safelist entry needed.
- **Lab** — new **« Menu sections (menu-title) »** section on `/lab/menus` (a sidebar-style structured menu combining titles, links, a divider and a collapse).

**Dependencies**
- Bumped **DaisyUI 5.6.2 → 5.7.0** (adds the `menu-paged` modifier), Tailwind CSS 4.3.1 → 4.3.3, React / React-DOM 19.2.3 → 19.2.7, motion 12.42.0 → 12.42.2, react-icons 5.6.0 → 5.7.0, sanitize-html 2.17.5 → 2.17.6.

**Components — MenuNavigation (native DaisyUI active state)**
- **Fixed — the active menu item now uses `menu-active`.** `MenuLink` applied the bare `active` class, a DaisyUI 4 leftover that DaisyUI 5's menu no longer styles, so the active item rendered with no highlight. It now emits **`menu-active`**, the correct DaisyUI 5 modifier. No API change.
- **Lab** — new **« État actif (menu-active) »** card on `/lab/menus` (the middle item points to the current route, so the native active style is always visible). The main sidebar (`display/ui/navigation`) is untouched — it keeps its subtle custom active style by design and can still opt into the native look via `activeClassName="menu-active"`.

## [0.7.5] — 2026-07-20

**Components — Drawer (phantom scroll fix)**
- **Fixed — stray scrollable overflow inside a Drawer.** `drawer-content` now carries `relative`, making it the containing block of its absolutely-positioned descendants (e.g. `Pagination`'s `sr-only` live region). Without it, such a descendant anchored on the daisyUI `.drawer` grid instead — which sits *above* the scroll container, so `overflow-y-auto` could not clip it. It settled at its static position (bottom of a long list) and inflated the drawer's scrollable height, letting any outer scroll wrapper drift through empty space. Anchoring on `drawer-content` restores the clip. No API change.

## [0.7.4] — 2026-07-16

**Hooks — `useResetScroll` (instant scroll reset on route change)**
- **Fixed — white band on navigation.** The default `behavior` changed from `'smooth'` to `'auto'`. On a route change the outgoing (longer) page stays mounted while the incoming (shorter) RSC arrives ; a smooth animation therefore ran *during* the page swap and, mid-animation, exposed an unpainted band below the new, shorter content until the scroll landed at the top. An instant reset jumps to the top before the swap, so the content is already aligned — no band. `Drawer` (the only consumer) benefits with no code change. Callers that genuinely want a smooth *intra-page* reset (same content height, no page substitution) can still pass `behavior='smooth'` explicitly.

## [0.7.3] — 2026-07-10

**Hooks — `useServiceWorkerUpdate` (PWA « update available » detection)**
- **New hook** driving the canonical PWA update flow. It registers the Service Worker, watches for a newer worker parking in `waiting` (`updatefound` → `installed` with an existing `controller`), and exposes reactive `updateAvailable` + an imperative `applyUpdate()` that posts `SKIP_WAITING` to the waiting worker and reloads exactly once on `controllerchange`. Optionally reads a `/version.json` manifest (no-store) to surface the *next* version number. Proactively calls `registration.update()` on a timer and on tab refocus so long-lived tabs notice a release without a navigation. Renders no UI — the consuming app owns the modal / banner and its i18n. Exposes a named `SKIP_WAITING_MESSAGE` for the SW contract. `ServiceWorker` stays for register-only use.

**Scaffolds — Service Worker templates + `inject-version`**
- **Update-ready by default.** `sw.minimal.template.js` / `sw.offline.template.js` no longer call `skipWaiting()` unconditionally — the new worker waits and swaps on a `{ type: 'SKIP_WAITING' }` message, which is what `useServiceWorkerUpdate` drives.
- **Injectable cache prefix.** `CACHE_NAME` now uses a `__CACHE_PREFIX__` placeholder instead of a hard-coded `oihana-ui`. `inject-version` reads `package.json` `pwa.cachePrefix` (default `app`) and also emits `public/version.json`. Consuming apps set their own prefix in `package.json` — no more hand-editing the copied template.

## [0.7.2] — 2026-07-10

**Components — Popover (dialog accessibility)**
- **The floating panel is now a proper dialog.** It gets **`role="dialog"`** (plus **`aria-modal="true"`** in the modal / bottom-sheet branch), and new **`ariaLabel`** / **`ariaLabelledBy`** props give it an accessible name. Previously the trigger advertised `aria-haspopup="dialog"` but the panel had no dialog semantics.
- **Focus management.** On open, focus moves **into** the panel (a new **`initialFocusRef`** prop, else the panel itself — `tabIndex={-1}`) ; on close, focus is **restored** to whatever held it when the popover opened (the trigger). In the modal branch, **Tab is trapped** inside the panel (new **`trapFocus`** prop, defaulting to `true` as a modal / `false` as a dropdown).
- Fully backward-compatible — every consumer (`InputDatePicker`, `InputTimePicker`, `InputDateRangePicker`, `InputDateTimePicker`, `Pagination`) benefits without code changes. The pagination « go to page » dialog now passes `ariaLabel` + `initialFocusRef`, replacing its own focus effect.

**Components — Pagination (mobile overflow fix + opt-in compact mode)**
- **Fixed — no more horizontal page scroll on narrow widths.** When the pagination sits inside a flex parent, the `nav` could not shrink (`min-width: auto`), so the `.join` strip + the right-hand `label` (« Page 1 / 214 ») were laid out on a single line that pushed the whole page into a horizontal scroll and sent the label off-screen. The `nav` is now bounded (`w-full min-w-0 max-w-full`), so `flex-wrap` drops the label to its own line instead of overflowing — **no scroll container, no scrollbar**. Desktop is unchanged; the compact mode below is the intended path for genuinely tiny screens.
- **Added — opt-in `compact` layout.** New **`compact`** (force) and **`compactBelow`** (`'sm' | 'md' | … | false`, default **`false`** — the responsive switch is **off by default**) collapse the strip to **`‹ page control ›`** (previous / page control / next) for small screens.
- **Added — jump to page.** In compact mode, **`jumpMode='input'`** (default) shows an inline, clamped number input (Enter / blur commits), and **`jumpMode='modal'`** shows a trigger that opens a `Popover` — a dropdown on desktop, a bottom-sheet on mobile — with a page field and a Go / Cancel footer.
- **i18n** — new keys `cancel`, `go`, `of`, `pageNumber` (fr / en), and the default label separator (« of » / « sur ») is now driven by the `of` key instead of being **hard-coded in English**.
- **a11y — page changes are now always announced.** A single visually-hidden `aria-live="polite"` region announces « Page X of Y » on every change, in **every** layout — including the default (no visible `label`) and compact modes, where screen-reader users previously got **no feedback**. The visible `label` is now purely visual (its own `aria-live` is dropped) so nothing is double-spoken.
- **a11y — the « … » range indicator is now decorative** (`aria-hidden`) instead of a labelled `role="separator"`, so assistive tech skips the noise (the first / last boundary buttons already expose the jump).
- **a11y — the jump dialog focuses the page field on open** (via effect, not `autoFocus`).
- **Added — range summary (`showRange`).** Shows the item range (« 1–48 of 10269 ») as the label instead of « Page X of Y » — the layout / positioning is shared with the existing `label` (a custom `labelFormat` still wins).
- **Added — items-per-page selector (`pageSizes` + `onLimitChange`).** When `pageSizes` (e.g. `[24, 48, 96, 200]`) is passed, a compact `<select>` is rendered ; changing it fires `onLimitChange( limit, paginationData )`. New i18n key `perPage` (fr / en). In compact mode the summary + selector stack on their own row above the controls.
- **Lab** — new **« Compact (mobile-safe) »** and **« Range Summary & Page Size »** sections on `/lab/pagination`.

## [0.7.1] — 2026-07-09

**Components — LabelBadge (accessibility, robustness, truncation)**
- **Empty segment guard** — a side whose content is `null` / `undefined` is **no longer rendered**, so omitting `label` (or `value`) no longer leaves an **empty padded neutral nub** ; the badge now **degrades to a single pill**. The `outline` left divider (`border-l`) is dropped when the value stands alone (new `divider` flag threaded through `resolveSegment` / `getLabelBadgeSegment`).
- **Accessible name** — when `label` and `value` are plain strings, an accessible name (`"<label>: <value>"`) is derived and, on the default (non-interactive) `span`, a **`role="img"`** is set so the badge is announced as a single unit instead of relying on generic-container `aria-label` (which screen readers ignore). A caller-supplied `aria-label` / `role` still wins ; on `as="a"` no `role="img"` is forced (the link already carries the name).
- **Truncation** — new **`maxValueWidth`** prop (number → px, or a CSS width) truncates a long value (`truncate`) and adds a native **`title`** tooltip with the full text — useful for long repo paths / branch names.
- **Docs** — JSDoc now states that **decorative icons** in `label` / `value` should be marked `aria-hidden` (or given a `title`) by the caller ; the lab demo marks its icons accordingly and gains a **« Truncation & Single-sided »** section.

## [0.7.0] — 2026-07-09

**Components — LabelBadge (two-sided « shields.io » badge, new — a neutral label + a colored value)**
- New **`LabelBadge`** (`components/LabelBadge.jsx`) — a **two-sided badge** in the shields.io style : a **label** segment on the left and a **value** segment on the right, each with its own color. Built on the DaisyUI **`.badge` shell** (`p-0 gap-0 overflow-hidden`) so **radius (`--radius-selector`), height, spacing, font-size and border all follow the current theme** ; the two inner segments fill the shell and are **clipped to the theme radius** (flat inner corners, rounded outer corners, no double border). Usable **standalone** (`import LabelBadge from 'oihana-next-ui/components/LabelBadge'`).
- **Colors on both sides** — **`color`** (right) and **`labelColor`** (left, default `neutral`) each accept **either a DaisyUI token** (`primary`, `secondary`, `accent`, `info`, `success`, `warning`, `error`, `neutral` → `bg-*` + `text-*-content`) **or any custom CSS color** (`#cb3837`, `oklch(…)`, …) applied through an **inline style**. **`textColor`** / **`labelTextColor`** force the text color of each segment when needed (e.g. dark text on a light custom fill).
- **Style variants** — **`style`** = `solid` (default), **`soft`** (`/15` tint + colored text, `color-mix` for custom colors) or **`outline`** (transparent fill, colored text, `border-l` divider). **Sizes** `xs → xl` reuse the `badge-*` classes, so the pill scales exactly like `Badge` (segment horizontal padding scales with the size).
- **Content & element** — `label` and `value` (or `children`) accept any **ReactNode**, so an icon fits naturally on either side ; each segment carries a `gap-1` so an **icon + text** label is spaced correctly (flex collapses a literal whitespace node). **`as`** / `href` render the badge as a link (`<LabelBadge as="a" …>`), plus `className` / `labelClassName` / `valueClassName` escape hatches (merged through `tailwind-merge`).
- **No wrap** — like `Badge` (see 0.6.1), the shell inherits **`whitespace-nowrap`** from the shared `getBadgeClassNames`, and since `white-space` cascades, **both segments stay single-line** even at `size="xs"` with a multi-word label — the pill keeps its natural width instead of wrapping and overflowing its fixed height.
- New generator **`themes/components/labelBadge.js`** — `getLabelBadgeClassNames` (the shell), `getLabelBadgeSegment` (per-segment className + inline style) and `resolveSegment` (DaisyUI token → classes / custom CSS color → `style`). Color/size class names are kept as **full literals** so Tailwind's scanner picks them up.

**Lab**
- New **« LabelBadge Examples »** section on `/lab/badges` (below the existing `Badge` demo, split by a `Divider`) : a shields.io recreation (GitHub / Demo links with icons, npm / downloads / license), the full **size** and **DaisyUI color** matrices, **custom CSS colors** (hex + `oklch`), the three **style variants**, and **custom label colors** (token vs CSS, forced `labelTextColor`, combined with `soft` / `outline`).

## [0.6.1] — 2026-07-09

**Fixed**
- **Badge** — a badge no longer **wraps and overflows** its fixed-height pill. `.badge` (daisyUI v5) has a fixed `height` and no `white-space`, so a multi-word label (e.g. « Sur commande ») in a narrow container (a mobile table cell) wrapped to a second line that spilled outside the pill. `getBadgeClassNames` now adds a base **`whitespace-nowrap`** — kept single-line by default and **overridable** (`className='whitespace-normal'` wins through `tailwind-merge`).

## [0.6.0] — 2026-07-08

**Components — Range / DualRange (dual-thumb range, new — pick a start and an end)**
- New **`DualRange`** (`components/ranges/DualRange.jsx`) — a **dual-thumb range** : two draggable handles pick a **start** and an **end** value. `value` / `defaultValue` are a **`[start, end]`** tuple and **`onChange` receives a `[start, end]`** pair (always ordered). Controlled (`value` + `onChange`) or uncontrolled (`defaultValue`) on the existing pattern. **Horizontal only** for now (the `orientation` / `height` / marker props of the single-thumb mode do not apply). Usable **standalone** (`import DualRange from 'oihana-next-ui/components/ranges/DualRange'`) or through `Range`.
- **`Range`** gains a **`range`** prop (default `false`) that **delegates to `DualRange`** — a convenience switch on the existing component. The single-thumb mode is **strictly unchanged**.
- **The handles cannot cross** — the start is clamped to the end (`Math.min`) and the end to the start (`Math.max`), so they may **touch but never swap**, and the internal state stays an ordered `[start, end]` pair. When both handles jam together the **z-index of the start handle is raised in the upper half of the track** so it never stays trapped under the end handle — the pair can always be pulled apart again from either extremity.
- Built as **two stacked DaisyUI `range` inputs** : DaisyUI's own progress fill is neutralised (`--range-fill: 0`) and its track background removed, then a **rail + a colored selection bar** are drawn behind, keeping the **native (accessible) thumbs** on top. The full DaisyUI vocabulary still applies — **`color`** (via `getBackgroundColor` for the selection bar), **`size`** (`xs → xl`, thumb + track sized accordingly), **`min` / `max` / `step`**, **`disabled`**, plus the shared chrome (`label`, `helper` / `error`, `showValue` with `top` / `inline` / `bottom`, `formatValue` applied to both bounds and joined as « start – end »).
- New co-located **`components/ranges/styles/Range.module.css`** holding the dual-thumb overrides (neutralised fill / track, pointer-events scoped to the thumbs).

**Components — DualRange (accessibility, `minGap`, `onChangeEnd`, click-to-move)**
- **Accessibility** — each handle now gets a **distinct accessible name** and a **formatted value** for assistive tech (the two overlapping `<input type="range">` were previously announced as two identical, unlabeled sliders reading the raw number). Each thumb gets an **`aria-label`** (`« <label> — start »` / `« <label> — end »`, or `« Range start »` / `« Range end »` without a label) and an **`aria-valuetext`** built from `formatValue` (e.g. « €250 » instead of « 250 »). Two optional props, **`startAriaLabel`** / **`endAriaLabel`**, override the names (useful for i18n). Native keyboard support (arrow keys) was already there ; this only adds the announced semantics.
- **`minGap`** (default `0`) — the minimum distance kept between the two handles. The non-crossing clamp is extended so the start stops at `end - minGap` and the end at `start + minGap` : useful for a price filter that must not let start and end collapse onto the same value. Assumes `max - min >= minGap`.
- **`onChangeEnd`** — called once with the ordered `[start, end]` when the interaction **ends** (pointer up / touch end / key up), alongside `onChange` which keeps firing on every drag tick. Lets consumers run expensive work (an API-backed filter, a heavy recompute) on release instead of on every pixel.
- **Click on the rail** — clicking / tapping the rail (or the selection bar) now moves the **nearest handle** to that position, matching the native single-thumb range behaviour that the two-input trick had removed (the inputs are `pointer-events:none` except for their thumbs). A pointerdown that lands on a thumb is still handled by the native drag ; only clicks on the track jump the closest handle (snapped to `step`, clamped by `minGap`), firing `onChange` + `onChangeEnd`. The track shows a `cursor-pointer` when enabled.

**Lab**
- New **« Dual Range (start + end) »** section on `/lab/ranges` : a simple uncontrolled range, a **controlled** price range (with a live `Badge` readout and a reset button), an inline-value year range, the full **color** and **size** matrices, `helper` / `error` states, and a disabled example.

## [0.4.0] — 2026-07-05

**Components — Trees (SortableTree / SortableTreeItem, new — multi-level drag-and-drop reorder)**
- New **`SortableTree`** (`components/trees/SortableTree.jsx`) — a multi-level list whose nodes can be **reordered among siblings** and **reparented** (indent / outdent) by drag and drop (pointer and touch ; keyboard reparenting is planned). Dragging a row **vertically** reorders it ; dragging it **horizontally** projects its target depth from the pointer's position, and the target parent is derived from it. Dragging a folder moves its **whole subtree** (collapsed during the drag), which also makes it structurally impossible to drop a node into its own descendants. The depth at any position is clamped so the tree stays valid (you cannot go deeper than one level below the row above, nor shallower than the row below). The whole tree is **one value** — a nested array `[ { id , children : [...] } ]` — controlled (`items` + `onChange`) or uncontrolled (`defaultItems`) ; a move produces a single `onChange( nextTree , change )` with `change = { item , fromParent , toParent , fromIndex , toIndex }`, and in uncontrolled mode a rejected promise **restores the previous tree** (optimistic revert). Nodes are declared through `renderNode( item , { depth , collapsed , childCount } )` returning a `SortableTreeItem`. Props : `indent` (px per level, default 24), `defaultCollapsed`, `handle`, `disabled`, `getItemId`. The DnD engine (`@dnd-kit/react`) stays fully encapsulated.
- New **`SortableTreeItem`** (`components/trees/SortableTreeItem.jsx`) — the draggable row : a drag handle (default), an automatic expand/collapse chevron when the node has children, and arbitrary content. The whole card is indented per depth via `margin-inline-start` (no wasted left gutter), and follows the projected depth live while dragged. Lifted style while dragged (`TREE_ITEM_DRAGGING`).
- **Nesting rules** — **`maxDepth`** caps the nesting depth (a dragged folder counts its own subtree height against the limit, so its children never overflow), and **`canNest( draggedItem , parentItem | null )`** decides whether a node may become a child of a given parent (`null` = top level, e.g. « only folders accept children » or type rules) : when it rejects the projected parent the drop **walks up to the nearest valid ancestor**, and if none is valid at that position the drop is refused.
- **Drop indicator** — a horizontal insertion **line** now shows where the node will land **and at which depth** (indented to the projected depth), rendered above/below the hovered row depending on drag direction ; it turns **red** when the drop is forbidden by `canNest`. The dragged card dims slightly (`opacity-80`) while in transit. (This feedback matters because tree rows deliberately do not visually reshuffle during the drag.)
- **Collapse control** — new **`collapsible`** prop (default `true` ; `false` hides the chevrons and keeps every node expanded — combine with `disabled` for a fully static, read-only tree) and **controlled collapse** via **`collapsed`** + **`onCollapsedChange`** (on the `useValue` pattern, alongside the existing `defaultCollapsed`), enabling expand-all / collapse-all from the parent.
- New **`useSortableTree`** hook (`hooks/useSortableTree.js`) — the tree-state plumbing : nested tree controlled/uncontrolled on the `useValue` pattern, with the optimistic apply-then-revert commit.
- New **`helpers/treeUtils.js`** — pure `flattenTree` / `buildTree` / `removeChildrenOf` / `getProjection` (depth + parent projection, with the `maxDepth` / `canNest` rules) powering the flatten → project → rebuild cycle (a single sortable container of indented rows, rebuilt into a nested tree on drop).
- New **`helpers/trees/insertNode.js`** & **`helpers/trees/removeNode.js`** — immutable helpers for the controlled `items` : `insertNode( tree , parentId , node )` inserts a node under a given parent id (or at the top level when `null`), `removeNode( tree , id )` removes a node and its subtree. Both take optional `getId` / `getChildren` / `setChildren` accessors (defaulting to `id` / `children`).
- Theme — new **`themes/components/tree.js`** module : `getTreeClasses` / `getTreeItemClasses` / `getTreeToggleClasses` / `getTreeHandleClasses` / `getTreeDropIndicatorClasses` generators + `TREE*` constants.

**Lab**
- New **« Arbre » / « Tree »** entry (`/lab/tree`, list-tree icon) in the Layouts section (nav + fr/en labels) with `SortableTreeDemo` : a file-tree example (reorder + indent / outdent + collapse), a **controlled** tree with a live structure preview, an **async change** simulating an API call with a « Simulate API failure » toggle showing the optimistic revert, a **max-depth** example, a **`canNest` (folders-only)** example, an **expand-all / collapse-all** example (controlled collapse), a **frozen tree** (`disabled` + `collapsible={false}`), and an **add / remove** example (a « + » per folder inserts a child into it via `insertNode`, a « × » deletes any node via `removeNode`, reordering still works). Full alphabetical props reference.

**Components — Modal (portaled-descendant lifecycle fix)**
- Fix — **a `Modal` rendered inside another `Modal` through a *portaled* child** (the `InputColor` picker, a date-picker `Popover`, a nested `<Modal portal>`) **no longer closes its ancestor** when the inner one is dismissed (Apply / Cancel / backdrop / Escape). A portaled child is a DOM **sibling** but stays a **React-tree descendant**, so React bubbles its `<dialog>` `close` / `cancel` (and popover `toggle`) events up to the **ancestor** modal's handlers — firing the ancestor's `onClose` and dismissing it. The lifecycle handlers wired to the dialog (`onClose`, `onCancel`, `onKeyDown`) and the popover `onToggle` are now **scoped to the modal's own node** : an event whose target is not this modal's own `<dialog>` is ignored via a plain `return` (never `stopPropagation`, so the event keeps bubbling — composable with 3+ nested modals and blocking no third-party listener). `handleKeyDown` uses DOM **containment** (`currentTarget.contains(target)`) since a keydown targets a child input, not the dialog. The host's `disableEscapeKeyDown` no longer swallows the **inner picker's** Escape either. This was latent because the demos' host modals carried an inert `onClose` (`onClose?.()` = no-op) — any consumer with a real `onClose` triggered it. The cascade « closing a child modal closes its parent » was an accidental side effect, never an API : wire it explicitly in the child's `onClose` if you actually want it.
- **`onClose` / `onAgree` / `onCancel` now receive the originating `event`** (previously called with no argument), so consumers can inspect it — non-breaking (the extra argument is simply ignored by existing callbacks). JSDoc for the three callbacks documented accordingly.

## [0.3.0] — 2026-07-04

**Components — Kanban (Kanban / KanbanColumn / KanbanCard, new — drag-and-drop board)**
- New **`Kanban`** (`components/kanban/Kanban.jsx`) — a kanban board : cards **reorder within a column and move across columns** by drag and drop (pointer, touch and keyboard), columns accept cards **even when empty** (highlighted while hovered). The whole board is **one value** — an array of columns `[ { id , title , items : [...] } ]` — controlled (`columns` + `onChange`) or uncontrolled (`defaultColumns`). Any move produces a **single `onChange( nextColumns , change )`** call with `change = { item , fromColumn , toColumn , fromIndex , toIndex }` : pose `nextColumns` as-is, and/or use `change` for a targeted API call ; in uncontrolled mode a rejected promise **restores the previous board** (optimistic revert). Cards are declared through `renderCard( item , column , index )` returning a `KanbanCard` (`id` / `index` / `group` / `disabled` injected) ; `renderHeader` / `renderFooter` customize columns ; stable ids via `item.id` / `column.id` or `getItemId` / `getColumnId`. While a card is dragged the board keeps a **live snapshot in sync with the engine** (`onDragOver` + `@dnd-kit/helpers`'s `move`) and the consumer state is committed **once, on drop** — the commit is computed by diffing the committed state against the final snapshot by card id, making it immune to React remounts when a card crosses columns.
- New **`KanbanColumn`** (`components/kanban/KanbanColumn.jsx`) — droppable column : default header (title + count `Badge`), card body accepting drops even when empty (visual `ring` feedback), optional `footer` slot (e.g. an « add card » button).
- New **`KanbanCard`** (`components/kanban/KanbanCard.jsx`) — the draggable card (whole-card drag) : `title` or arbitrary `children`, lifted style while dragged.
- Theme — new **`themes/components/kanban.js`** module : `getKanbanClasses` / `getKanbanColumnClasses` / `getKanbanColumnBodyClasses` / `getKanbanCardClasses` generators + `KANBAN*` constants.

**Hooks — useKanban (new)**
- New **`useKanban`** (`hooks/useKanban.js`) — the board-state plumbing : columns controlled/uncontrolled on the `useValue` pattern, `moveItem( fromColumn , toColumn , fromIndex , toIndex )` handling intra- and cross-column moves immutably (reuses `arrayMove`), optimistic apply-then-revert around `onChange`.

**Dependencies**
- New runtime dependency **`@dnd-kit/helpers`**, **pinned exactly to `0.5.0`** (aligned with `@dnd-kit/react`) — its `move()` helper keeps the live board snapshot in sync with the engine during cross-column drags.

**Lab**
- New **« Kanban » section** in the navigation (fr « Kanban » / en « Kanban ») with a **« Tableau » / « Board »** entry (`/lab/kanban`, kanban icon) : `KanbanDemo` with a basic uncontrolled board (4 columns, « Done » starting empty), a **controlled** board with live per-column counts, an **async change** simulating an API call with a « Simulate API failure » toggle showing the full-board optimistic revert, and a props reference table.

**Components — Kanban (reorderable columns)**
- **`Kanban`** gains a **`reorderableColumns`** prop (default `false`) : when enabled, the **columns themselves can be reordered by dragging their header** (grab cursor, `touch-none`), while their body stays reserved for card drags. Off by default — existing boards are strictly unchanged.
- **`onChange` change payload now carries a `type` discriminant** (non-breaking addition) : `{ type : 'card' , item , fromColumn , toColumn , fromIndex , toIndex }` for a card move, `{ type : 'column' , column , fromIndex , toIndex }` for a column move — both with the same optimistic apply-then-revert contract. `useKanban` gains the matching **`moveColumn( fromIndex , toIndex )`**.
- Under the hood, **`KanbanColumn`** switches from a plain droppable to a unified sortable (type `'column'`, accepting cards and columns, low collision priority, dragging disabled unless `sortable`) — card-drop behaviour is unchanged, and a dragged column keeps its lifted style (`KANBAN_COLUMN_DRAG`).

**Lab**
- Three new examples on `/lab/kanban` : **Reorderable Columns** (with a live readout of the last `change`, discriminating card vs column moves), **Project Board** (rich cards composed with `Avatar`, tags and due-date `Badge` — showcasing `renderCard` freedom), and **Editable Board** (an « Add a card » button per column via `renderFooter` and a remove button on each card — plain `setState`, the board is your data).

**Components — Layouts (SortableMasonry, new — drag-and-drop masonry)**
- New **`SortableMasonry`** (`components/layouts/SortableMasonry.jsx`) — a masonry layout whose items can be **reordered by drag and drop** (pointer, touch and keyboard), **including across columns**. `Masonry` itself is untouched : its round-robin distribution (`index % columns`) cannot round-trip an arbitrary drop back to a flat order, so the sortable variant distributes **sequentially** (the first ⌈N/C⌉ items fill the first column, and so on) — the flat order is the concatenation of the columns, and any drop translates into a single `onReorder( items , { from , to , item } )` with **flat indexes**. **The invariant is the order, not the column assignment** : after a drop the list is recomposed then evenly redistributed, so an item close to a column boundary may shift to the neighbouring column (documented in the JSDoc and the demo). Same API and optimistic-revert contract as `SortableGrid` (`items` / `defaultItems`, `renderItem` returning a **`SortableGridItem`** — reused as-is, no new item component — `getItemId`, `disabled`, `handle`), plus the Masonry props (responsive `columns`, `gap` / `gapX` / `gapY`, `columnClassName`). Cross-column mechanics inherited from Kanban : live snapshot synced on `onDragOver` via `@dnd-kit/helpers`' `move()`, commit on drop computed by **diffing flat orders by item id** (immune to React remounts), internal droppable columns accepting items even when empty (highlighted while hovered, `SORTABLE_COLUMN_OVER` / `getSortableColumnClasses` added to `themes/components/sortable.js`).
- Refactor — the responsive column-count resolution of `Masonry` (cascade `xxl → xs`) is extracted into a shared **`resolveColumnCount`** helper (`themes/helpers/resolveColumnCount.js`), consumed by both `Masonry` (behaviour strictly unchanged) and `SortableMasonry`.

**Lab**
- New `SortableMasonryDemo` on `/lab/masonry` (below the Masonry demo) : a **variable-heights** sortable masonry (responsive 2/3 columns) with an explanatory note about rebalancing, a **controlled** variant with the live flat order readout, a **Disabled Dragging** example (global « Disable all dragging » toggle via the container `disabled` prop + per-item 🔒 locks showing that an explicit item `disabled` wins over the injected one — and a note that disabled ≠ pinned), an **async reorder** with a « Simulate API failure » toggle showing the optimistic revert, and a props reference table.

**Components — Layouts (SortableTable / SortableTableRow, new — drag-and-drop row reorder)**
- New **`SortableTable`** (`components/layouts/SortableTable.jsx`) — a `Table` whose **rows reorder by drag and drop** (pointer, touch and keyboard), closing the wave-2 sortable family. **Data-driven** : rows are declared through `renderRow( item , index )` returning a `SortableTableRow` (`id` / `index` / `handle` / `disabled` injected, stable ids via `item.id` / `getItemId`) — the raw free-markup `Table` stays unchanged. **`head` / `foot` are arrays of column contents** : the component renders the `<thead>` / `<tfoot>` rows itself and **automatically prepends the empty `<th>`** matching the drag-handle column. Controlled (`items` + `onReorder`) or uncontrolled (`defaultItems`) with the same `onReorder( items , { from , to , item } )` optimistic-revert contract as the rest of the family. Every other prop is forwarded to `Table` (`zebra`, `pinRows`, `pinCols`, `size`, `scrollable`, `containerClassName`, …).
- New **`SortableTableRow`** (`components/layouts/SortableTableRow.jsx`) — the draggable `<tr>` : children are the `<td>` cells ; **`handle` defaults to `true`** (like `SortableListRow` — table rows usually hold interactive content) with an auto-prepended handle cell (keyboard-focusable button, `touch-none`) ; `handle={false}` makes the whole row draggable with no extra cell. Lifted style while dragged (`SORTABLE_TABLE_ROW_DRAG` — background + shadow, suited to a `<tr>`) via the new `getSortableTableRowClasses` generator in `themes/components/sortable.js`.

**Lab**
- Fix — the **« Table » navigation entry was missing** : the `/lab/table` page and its fr/en labels existed, but the link was absent from the Layouts section of the navigation registry — the page was only reachable by direct URL. Added (`LuTable` icon).
- New `SortableTableDemo` on `/lab/table` (below the Table demo) : sortable table with drag handles (avatars), **whole-row dragging** on a controlled `zebra` table with live order readout (with a note that zebra stripes follow DOM positions), a **sticky-header** example (`pinRows` + vertical scroll container), an **async reorder** with a « Simulate API failure » toggle showing the optimistic revert, and a props reference table.

## [0.2.17] — 2026-07-04

**Components — Popover (nested-in-Modal fix) & date / time pickers**
- Fix — **the Popover-based pickers (`InputDatePicker`, `InputDateRangePicker`, `InputTimePicker`, `InputDateTimePicker`) now work inside a `Modal`**. The Popover panel was portaled to `document.body` : under an open modal `<dialog>` that subtree is **inert** and paints **below the top layer**, so the calendar / time columns opened invisible and unclickable. The panel now portals **into the ancestor `dialog[open]`** of its anchor when one exists (children of a modal dialog stay interactive and paint within its top-layer entry — same technique as the toast provider) ; standalone usage still portals to `document.body`, strictly unchanged. The panel being `position: fixed`, it stays out of the `.modal` grid flow and its viewport coordinates remain valid. **No API change** — the four pickers are fixed at once.
- Fix — **`Popover`** : the `Escape` handler now **consumes the key** (`preventDefault`) — without it, once the panel is reachable inside a modal, `Escape` closed the picker **and** triggered the host dialog's native cancel (both surfaces closed). `Escape` now dismisses the topmost surface only : the picker when open, then the host modal.
- **`InputModal`** now accepts and forwards the **`portal`** prop to its `Modal` (it passes an explicit prop list, so `portal` could not reach the dialog before) — enabling `InputModal`-in-`Modal` usage, like `AlertModal` / `ConfirmModal` which already forward every prop.
- Lab — new **`PickersInModalDemo`** regression demo on `/lab/dates` (« Pickers inside a Modal ») : an « Éditer » host modal containing an `InputDatePicker`, an `InputTimePicker` and a deferred-commit `InputDateTimePicker` (`footer`, French labels), with the acceptance checklist (panel above the modal and clickable, picks update the fields, `Escape` ordering, outside-click, standalone unchanged).

**Components — Modal (rules-of-hooks fix)**
- Fix — **`Modal`** called `useBreakpoint` **conditionally** (`fullScreenBreakpoint ? useBreakpoint( … ) : true`) : if `fullScreenBreakpoint` appeared or disappeared between two renders of the same instance, the hook order broke (React crash). The hook is now called unconditionally with a fallback key, its result ignored when no breakpoint is requested — behaviour strictly unchanged.

**Components — Popover / Modal / InputModal (cleanups)**
- **`Popover`** : the host lookup now also recognises an **open popover element** (`dialog[open], [popover]:popover-open`) — a picker anchored inside a `usePopover`-mode `Modal` portals into that top-layer host too (same invisibility issue as the modal-dialog case). Guarded with a fallback to the dialog-only selector on browsers without `:popover-open` support.
- A11y — `Modal` : the header close button carries an explicit `type="button"` (inside a `<form>` it could submit the form) ; the `usePopover` variant carries `role="dialog"` (it already had `aria-labelledby`). The backdrop click-to-dismiss surfaces (`Modal`, `Popover`) are documented as decorative via targeted `biome-ignore` justifications — `Escape` is the keyboard equivalent.
- Cleanup — `InputModal` : dropped an unused `close` binding. **`biome lint` is now clean** on `Modal` / `Popover` / `InputModal`.

**Components — Pickers (localizable aria-labels / labels)**
- The icon buttons of the picker family now expose **localizable labels** instead of hardcoded English, in the spirit of the existing `applyLabel` / `cancelLabel` : `InputDatePicker`, `InputDateRangePicker`, `InputTimePicker`, `InputDateTimePicker` and `InputColor` gain **`clearLabel`** (clear button aria-label) and the four date/time pickers gain **`triggerLabel`** (open-picker button aria-label). `ColorPicker` gains **`eyeDropperLabel`** (eyedropper aria-label) and **`presetsLabel`** (the visible « Presets » heading). All default to their previous English strings — **every existing usage is unchanged**.
- Refactor — **`InputDateTimePicker`** drops its local `daysInMonth` copy and delegates to **`vegas-js-core`**'s `daysInMonth` (a thin adapter bridges the arg order / 0-based month, and keeps a leap-year fallback so February stays permissive while the year is still being typed). Verified identical on 96 cases (null/undefined/leap/century years × 12 months) — **behaviour unchanged**.

**Components — Layouts (SortableGrid / SortableGridItem, new — drag-and-drop reorder)**
- New **`SortableGrid`** (`components/layouts/SortableGrid.jsx`) — a `Grid` whose items can be **reordered by drag and drop** (pointer, touch and keyboard), the 2D sibling of `SortableList` with the **same API** : controlled (`items` + `onReorder`) or uncontrolled (`defaultItems`) with **optimistic revert** when `onReorder( items , { from , to , item } )` returns a rejected promise ; `renderItem( item , index )` returning a `SortableGridItem` (`id` / `index` / `handle` / `disabled` injected, explicit props win) ; stable ids via `item.id` or `getItemId`. Every other prop is forwarded to `Grid` (responsive `cols`, `gap`, alignment, …) and items **FLIP-animate** across rows and columns. Built on the same encapsulated engine and the shared `useSortableList` hook. Designed for grids of **uniform cells** flowing in DOM order — `col-span` / `row-span` items and `flow="dense"` are documented as not guaranteed.
- New **`SortableGridItem`** (`components/layouts/SortableGridItem.jsx`) — the draggable cell (`as` configurable, default `div`) : renders its children in a positioned wrapper with a lifted style while dragged (`SORTABLE_ITEM_DRAGGING`), plus an optional **overlay drag handle** (translucent button in the top-right corner, keyboard-focusable, `touch-none`). **Unlike `SortableListRow`, `handle` defaults to `false`** — grabbing the whole card is the natural grid UX ; enable `handle` for cards holding interactive content (buttons, links).
- Theme — new **`themes/components/sortable.js`** module shared by the sortable layout components : `getSortableItemClasses` / `getSortableItemHandleClasses` generators + `SORTABLE_ITEM` / `SORTABLE_ITEM_DRAGGING` / `SORTABLE_ITEM_HANDLE` constants (the list generators stay in `themes/components/list.js`).

**Components — Layouts (Grid — ref fix + doc fix)**
- Fix — **`Grid`** destructured its `ref` prop but **never attached it** to the rendered element : any `ref` passed to a `Grid` was silently swallowed. The ref now reaches the root element — required by the DnD layer and useful everywhere.
- Doc — the responsive `cols` JSDoc example showed an **array** (`cols={[1, 2, 3]}`), a format `getGridCols` silently ignores (no `grid-cols-*` class emitted) ; the documented responsive form is an **object** — `cols={{ xs: 1, md: 2, xl: 3 }}`.

**Lab**
- New `SortableGridDemo` on `/lab/grid` (below the Grid demo) : responsive sortable photo gallery (`cols={ { xs : 2 , md : 3 , xl : 4 } }`, whole cards draggable, images `draggable={false}`), **controlled** grid with live order readout, **overlay drag handles** variant (cards with a favorite button), **async reorder** with a « Simulate API failure » toggle showing the optimistic revert, and a props reference table.

**Components — Layouts (SortableFlex / SortableFlexItem, new — drag-and-drop reorder)**
- New **`SortableFlex`** (`components/layouts/SortableFlex.jsx`) — a `Flex` whose items can be **reordered by drag and drop** (pointer, touch and keyboard), completing the wave-1 sortable family (`SortableList` / `SortableGrid`) with the **same API** : controlled (`items` + `onReorder`) or uncontrolled (`defaultItems`) with **optimistic revert** on rejected `onReorder` promise, `renderItem` returning a `SortableFlexItem` (`id` / `index` / `handle` / `disabled` injected), stable ids via `getItemId`. Every other prop is forwarded to `Flex` (`direction`, `wrap`, `gap`, alignment, …) — suited to **reorderable tags, chips, pills and toolbars**, horizontal, vertical (`direction="col"`) or wrapping rows. Same encapsulated engine, same shared `useSortableList` hook.
- New **`SortableFlexItem`** (`components/layouts/SortableFlexItem.jsx`) — the draggable item (`as` configurable) : lifted style while dragged, and an optional **inline drag handle** rendered as the first child in the flow (`btn-xs`, keyboard-focusable, `touch-none`) — suited to compact chips where the grid's overlay handle would cover the content. Like `SortableGridItem`, `handle` defaults to `false` (whole items draggable).
- Theme — `themes/components/sortable.js` gains the **`getSortableInlineHandleClasses`** generator and the `SORTABLE_ITEM_HANDLE_INLINE` constant.

**Lab**
- New `SortableFlexDemo` on `/lab/flex` (below the Flex demo) : **wrapping reorderable tags** (whole chips draggable), **controlled pills** with live `A → B → …` order readout and index-aware rendering, a **vertical `direction="col"`** stacked example, **inline drag handles** on removable chips (the `×` button stays clickable, dragging only from the handle), **async reorder** with a « Simulate API failure » toggle showing the optimistic revert, and a props reference table.

## [0.2.16] — 2026-07-04

**Components — Lists (SortableList / SortableListRow, new — drag-and-drop reorder)**
- New **`SortableList`** (`components/lists/SortableList.jsx`) — a `List` whose rows can be **reordered by drag and drop** (pointer, touch and keyboard). Works **controlled** (`items` + `onReorder`) or **uncontrolled** (`defaultItems`) ; in uncontrolled mode reorders are **optimistic** : `onReorder( items , { from , to , item } )` may return a promise, and a rejection (e.g. a failed API call) **restores the previous order** automatically. Rows are declared through `renderItem( item , index )` returning a `SortableListRow` — `SortableList` injects `id` / `index` / `handle` / `disabled` into it (explicit props win). Items need a **stable unique id** (`item.id` by default, customizable via `getItemId`). Other props (`className`, `as`, …) are forwarded to `List`. The DnD engine (`@dnd-kit/react`, new dnd-kit architecture) is **fully encapsulated — it never appears in the public API**, so the foundation can evolve without breaking consumers.
- New **`SortableListRow`** (`components/lists/SortableListRow.jsx`) — the draggable row : accepts **all `ListRow` props**, plus `handle` (default `true` — renders an accessible **drag-handle button** (`aria-label` via `handleLabel`, keyboard-focusable, `touch-none` so mobile scroll and drag don't fight) injected before `leading` ; `handle={false}` makes the **whole row draggable**), `handleClassName` and `group`. While dragged, the row gets a lifted style (shadow + ring, `LIST_ROW_DRAGGING`) and items **FLIP-animate** into their new positions (provided by the engine). Keyboard reordering works out of the box (Tab to a handle, Enter to lift, arrows to move, Enter to drop).
- Theme — `themes/components/list.js` gains the **`getSortableListRowClasses`** / **`getSortableHandleClasses`** generators and the `LIST_ROW_DRAGGING` / `SORTABLE_HANDLE` constants.

**Hooks — useSortableList (new)**
- New **`useSortableList`** (`hooks/useSortableList.js`) — the order-state plumbing of sortable collections, following the `useValue` controlled/uncontrolled pattern : `{ defaultItems , items , onReorder }` → `{ items , reorder( from , to ) , isControlled }`, with the optimistic apply-then-revert behaviour described above. Also exports a pure **`arrayMove`** helper. Designed to be reused by the upcoming `SortableGrid` / `SortableFlex`.

**Components — Lists (List / ListRow — ref + rest props)**
- **`List`** and **`ListRow`** now accept a **`ref`** (React 19 ref-as-prop) and **forward arbitrary props** (`...rest`) to their root element — required by the DnD layer (node refs, ARIA attributes, sensor listeners) and useful for any integration. **All existing usages unchanged.**

**Dependencies**
- New runtime dependency **`@dnd-kit/react`**, **pinned exactly to `0.5.0`** (the actively-developed new dnd-kit architecture ; pinned deliberately while it is 0.x semver — bumps are reviewed manually).

**Lab**
- New `SortableListDemo` on `/lab/lists` (below the List demo) : uncontrolled list with drag handles, **controlled** list with whole-row dragging and live order readout, **async reorder** simulating an API call with a « Simulate API failure » toggle showing the optimistic revert, and a props reference table.

**Components — Modal (`portal` prop, new) & Inputs (InputColor — nested-modal fix)**
- Fix — **`InputColor` used inside another `Modal` no longer closes the host modal** when the picker is used (saturation / hue drag, presets, hex field, eyedropper) or dismissed (Apply / Cancel / ×, backdrop, `Escape`). The picker `<dialog>` was a DOM descendant of the host `<dialog>` — two DOM-nested modal dialogs trigger the browser's **native** nested-dialog handling, which closes the ancestor and cannot be intercepted from JS. The picker modal is now **portaled to `document.body`** : the two dialogs are siblings in the top layer, `Escape` closes the topmost first (the picker when open, then the host), and only the picker's own dismissals close it. `ColorPicker` / `Interactive` are untouched and standalone `InputColor` behaviour is strictly unchanged.
- New — **`Modal`** accepts an optional **`portal`** prop (default `false`) : renders the modal through the existing `Portal` component onto `document.body`, detached from the parent DOM subtree, after mount (SSR / hydration-safe — until mounted the dialog renders in place, closed and invisible ; `useModal`'s ref setter re-attaches its listeners on the node swap). Works in `usePopover` mode too. **Reusable for any modal-in-modal** (`InputModal`, edit forms…) — `InputColor` passes it by default (overridable via `modalProps`).
- Fix — **`useModal`** : the `toggle` listener now ignores `<dialog>` nodes — modern browsers fire `toggle` on dialogs too (not only on popover elements), so `onOpen` / `onClose` were called **twice** per open / close.
- Lab — new **`InputColorInModalDemo`** regression demo in `ColorDemo` (`/lab/colors`, « InputColor inside a Modal ») : an « Éditer » host modal containing a live `InputColor` and a deferred-commit one (`footer` + `clearable`, French labels), covering the full acceptance checklist (drag, presets, hex, every dismissal path, `Escape` ordering, clear, live vs deferred commit).

## [0.2.15] — 2026-07-04

**Components — Inputs (InputColor — Apply / Cancel footer, deferred commit)**
- **`InputColor`** now accepts an optional **`footer`** prop (default `false`) : when enabled, the picker modal gains an **Apply / Cancel footer** and switches to a **deferred commit** — the picker edits a draft seeded from the current value when the modal opens ; **Apply** commits the draft to the value, while **Cancel**, the backdrop, `Escape` or the header close button all discard it (the draft is re-seeded on the next open). Without `footer`, the live behaviour is strictly unchanged (every drag / pick updates the value immediately).
- The buttons are **localizable** via **`applyLabel`** / **`cancelLabel`** (defaults `'Apply'` / `'Cancel'`) — same prop names as the date / time pickers (`InputDateTimePicker`…), mapped onto the existing standard footer of the `Modal` (`agree` / `disagree` / `onAgree`) : no new UI, no change to `Modal` / `ColorPicker`, **all existing usages unchanged**.
- Lab — new « Deferred commit (footer) » example in `ColorDemo` (`/lab/colors`) : a controlled `InputColor` with `footer`, French labels (`Appliquer` / `Annuler`), localized modal title and live selected-value readout.

## [0.2.14] — 2026-07-04

**Components — Inputs (InputColor — `clearable` prop)**
- **`InputColor`** now accepts an optional **`clearable`** prop (default `false`) : when enabled and the field has a value, a ghost `×` button appears **left of the picker trigger** (same pattern and placement as `InputDatePicker` / `InputTimePicker` / `InputDateTimePicker`). Clicking it resets the value to `''` — the button then disappears, the preview swatch falls back to the neutral state, and the button follows the `disabled` state. Implemented through the existing `actions` array slot of the base `Input` (`actions = [ clearButton , trigger ]`) — no change to `Input` / `InputHexColor` and **all existing usages are unchanged**.
- Lab — new « Clearable color » example in `ColorDemo` (`/lab/colors`) : a controlled `InputColor` with `clearable`, live selected-value readout.

## [0.2.13] — 2026-07-03

**Components — I18n (I18nTextAreaMarkdown, new)**
- New **`I18nTextAreaMarkdown`** (`components/i18n/I18nTextAreaMarkdown.jsx`) — a single Markdown editor for a multi-language rich-text field, third member of the I18n family (`I18nInput` / `I18nTextArea`). The value is a `{ [lang]: string }` map ; a `FlagMenu` above the editor swaps **both the editor content and the Markdown preview** to the active language, and each language with non-empty content carries a dot indicator. The whole map is **one value** (single dirty signal for the parent form). Built on the shared `useI18nField` hook. Forwards every other prop to `TextAreaMarkdown` (`showPreview`, `previewPosition`, `markdownProps`, helper, error, autosize, minRows, maxRows, …).
- Lab — new `I18nTextAreaMarkdownDemo` (controlled `{ fr, en }` « Description » with side-by-side preview + live JSON preview, `previewPosition="tab"` variant, disabled variant), wired into the TextArea lab « I18n Markdown » tab (`/lab/textareas`).

**Components — TextArea (TextAreaMarkdown — controlled mode fix)**
- Fix — **`TextAreaMarkdown`** is now truly controllable : `defaultValue` / `value` / `onChange` are managed through the `useValue` hook instead of a local `useState` frozen on `defaultValue`. Previously a parent-provided `value` was silently overridden by the internal state — the change handler bubbled up but an external value push (e.g. an I18n wrapper swapping languages, a form reset) never reached the editor nor the preview. Uncontrolled usages (`defaultValue` only) are strictly unchanged.
- Fix — the Write / Preview tab buttons now carry `type="button"` : inside a `<form>`, clicking a tab used to **submit the form** (a button's default type is `submit`).
- Fix — the « Preview » heading of the split view renders as a styled `<span>` instead of a `<label>` without `htmlFor` (same a11y fix as `I18nTextArea` in 0.2.11) ; the `ref` is now forwarded in split view too (it only reached the textarea in tab mode) ; added the missing `displayName`.

**Components — I18n (I18nInput, new)**
- New **`I18nInput`** (`components/i18n/I18nInput.jsx`) — a single `Input` for a multi-language text field, the input twin of `I18nTextArea`. The value is a `{ [lang]: string }` map ; a `FlagMenu` above the input swaps the edited language, and each language with non-empty content carries a dot indicator so the user sees at a glance which translations are filled. The whole map is **one value** (single dirty signal for the parent form). Languages default to the `useLang` context (`['fr', 'en']`), the active language to the current UI language ; both overridable via `languages` / `defaultLang`. Forwards every other prop to `Input` (icon, helper, error, placeholder, color, size, actions, maxLength, transform, …). Note : HTML5 validation props (`required`, `pattern`, `minLength`, …) only apply to the **currently visible language** — the flag indicators carry the overall completeness (documented in the jsdoc).
- Lab — new `I18nInputDemo` (controlled `{ fr, en }` « Titre » field with live JSON preview, « Slogan » with icon + `maxLength`, disabled variant), wired into the Inputs lab « I18n » tab (`/lab/inputs`, Text category).

**Hooks — useI18nField (new)**
- New **`useI18nField`** (`hooks/useI18nField.js`) — the shared plumbing of multi-language fields, extracted from `I18nTextArea` : language-list resolution (props → `useLang` context → `['fr','en']`), initial active language (`defaultLang` → current UI lang → first), per-language « filled » indicators for the `FlagMenu`, active-language value extraction and `{ ...value , [lang] : text }` merge. The change handler accepts either a raw value or a DOM change event, so it plugs directly onto any field component (`Input` emits raw values, a native `<textarea>` emits events).
- Refactor — **`I18nTextArea`** now consumes `useI18nField` (behaviour and API strictly unchanged) ; `I18nInput` and `I18nTextArea` share the exact same logic, and future I18n fields (`I18nTextAreaMarkdown`, …) will build on the same hook.

**Components — Menu (FlagItem — indicator alignment fix)**
- Fix — **`FlagItem`** now always renders the daisyUI `indicator` wrapper and only toggles the dot inside it, so every flag shares the same DOM structure. Previously the wrapper was conditional : flags **with** a dot (`inline-flex`, baseline-aligned) sat a few pixels lower than flags **without** one (plain block `<li>`), visibly misaligning the `FlagMenu` as soon as a single language was filled. Also keeps the DOM stable while typing (no re-mount when a language flips empty ↔ filled). Benefits every `FlagMenu` with indicators (`I18nInput`, `I18nTextArea`, …).

## [0.2.12] — 2026-07-02

**Components — FAB / Speed Dial (new)**
- New **`Fab`** (`components/menus/Fab.jsx`) — a Floating Action Button that sticks to a corner of the screen (daisyUI `.fab`, `position: fixed` by default) and reveals its Speed Dial buttons on focus/hover. The open/close behaviour is **pure CSS — no client state**. The trigger is rendered as a focusable `<div tabindex="0" role="button">` (not a `<button>`) to work around a Safari focus bug, per daisyUI's recommendation. Built on top of `Button`, so every sub-button inherits icon / color / shape / tooltip / i18n support. Data-driven via an `actions` array (`{ id, icon, text, label, color, circle, onClick, tooltip, tooltipPosition }`) or fully composable via `children`. Props: `icon` / `label` / `color` / `size` (trigger, default `lg`), `flower` (quarter-circle arc, up to 4 actions), `position` (default `fixed`; `absolute` / `relative` to embed), `mainAction` **or** `closeButton` (mutually-exclusive slot shown when open), `className` / `actionClassName`. In vertical mode an action's `label` is a side label; in `flower` mode it becomes the button's tooltip.
- Theme generator **`themes/components/fab.js`** (`getFabClasses`) — `fab` base + optional `fab-flower` modifier + position (via `getPosition`, default `fixed`). Exports the `FAB` / `FAB_FLOWER` / `FAB_CLOSE` / `FAB_MAIN_ACTION` constants. **No new runtime dependency.**
- Lab — new **FAB** tab (`/lab/fab`, Actions section) with `FabDemo` (vertical, icons, labels, rectangle buttons, close button, main action, single FAB, flower, flower + icons/tooltips — each in a `relative` frame so the FAB sits in the corner instead of floating over the page); navigation + locale (fr/en « FAB ») entries.

**Components — Skeleton (new)**
- New **`Skeleton`** (`components/Skeleton.jsx`) — a placeholder for a component's loading state (daisyUI `.skeleton`). Shape, size and radius come from utility classes passed via `className` (`h-32 w-32`, `rounded-full`, `h-4 w-28`…), mirroring the daisyUI usage. Props: `as` (element type, default `div`), `text` (bool → adds `skeleton-text`, animating the text color instead of the background — the "AI is thinking…" case), `children`; forwards every other prop. Renders as plain markup with no client state.
- Theme generator **`themes/components/skeleton.js`** (`getSkeletonClasses`) — `skeleton` base + optional `skeleton-text` modifier (via `text`). Exports the `SKELETON` / `SKELETON_TEXT` constants. **No new runtime dependency.**
- Lab — new **Skeleton** tab (`/lab/skeleton`, Feedback section) with `SkeletonDemo` (basic square, circle-with-content avatar, rectangle-with-content card, animated gradient text, custom element); navigation + locale (fr/en « Skeleton ») entries.

## [0.2.11] — 2026-07-02

**Components — Menu (FlagMenu — `languages` prop)**
- **`FlagMenu`** now accepts an optional **`languages`** prop to override the rendered language list. When omitted it falls back to the `useLang` context languages, so **all existing usages are unchanged** (fully backward-compatible). This makes the flag list the single source of truth for callers that need a custom set independent of the global context.
- **`I18nTextArea`** now forwards its `languages` prop to `FlagMenu`, so the rendered flags, the filled-indicators map and the initial active language all derive from the **same** list (fixes the earlier mismatch where `languages` drove only the indicators).
- Cleanup — `FlagMenu` items are now keyed by their language code instead of the array index (`noArrayIndexKey`), which is stable now that the list can vary.
- Lab — new « Langues custom » example in `FlagMenuDemo` (`/lab/menus`) rendering `['fr','en','es','de','it']` regardless of the context.

**Components — I18n (I18nText, new)**
- New **`I18nText`** (`components/i18n/I18nText.jsx`) — resolves ONE locale string client-side via `useI18n`, so it reacts instantly to a language switch (no navigation, no frozen server-resolved prop). Renders as plain text (a JSX child). Props: `path` (locale bundle), `field` (dot-path within the bundle), `fallback` (rendered when the field is missing), `args` (positional values for `fastformat` interpolation `{0}`, `{1}`, …). Returns `null` when the field is missing and no `fallback` is given.
- Lab — new `I18nTextDemo` in the Typography tab (`/lab/typography`) showing a plain string, `args` interpolation and a `fallback` case ; values update live when the app's global language is switched (no in-demo toggle needed — it reacts to the existing flag menu).
- New **`app.lab.i18n`** demo locale bundle (`@locale/app/lab/i18n.js`, fr/en: `title` / `intro` / `count` pattern) registered in the lab locale index.
- Cleanup — removed a dead `BadgeDemo` import from the Typography lab page (never rendered).

**Components — I18n (I18nTextArea, new)**
- New **`I18nTextArea`** (`components/i18n/I18nTextArea.jsx`) — a single `TextArea` for a multi-language text field. The value is a `{ [lang]: string }` map ; a `FlagMenu` above the textarea swaps the edited language, and each language with non-empty content carries a dot indicator so the user sees at a glance which translations are filled. The whole map is **one value** (single dirty signal for the parent form). Languages default to the `useLang` context (`['fr', 'en']`), the active language to the current UI language ; both overridable via `languages` / `defaultLang`. Forwards every other prop to `TextArea` (label, helper, error, autosize, minRows, maxRows, placeholder, disabled, …).
- Lab — new `I18nTextAreaDemo` (controlled `{ fr, en }` field with live JSON preview + a disabled variant), wired into the TextArea lab « I18n » tab (`/lab/textareas`).
- The `languages` prop drives the rendered flags, the filled-indicators map and the initial active language consistently (it is forwarded to `FlagMenu` — see the FlagMenu entry above).
- Fix — the group heading now renders as a styled `<span>` instead of a `<label>` without `htmlFor` (it labels the flags + textarea group, not a single control), fixing the `noLabelWithoutControl` a11y lint.

**Components — Input (InputAction, new)**
- New **`InputAction`** (`components/inputs/InputAction.jsx`) — a text input with a single trailing action button, built on the `Input` `actions` slot (daisyUI `.join`, `btn-square`). Typical use : a `+` button to commit the current draft into a parent collection (tags, allowed IPs, …). Pressing **Enter** fires `onAction` (cancellable via `submitOnEnter={false}`); the button carries an optional daisyUI tooltip, colour/style (`actionColor` / `actionStyle`), `actionDisabled`, `actionType` and an a11y `actionAriaLabel` (falls back to `actionTooltip`). Inherits the input's `error` (button turns `btn-error`) and `disabled` state. Forwards every other prop to `Input` (label, helper, placeholder, masks, …).
- Lab — new `InputActionDemo` (tag-list builder: commit on `+`/Enter, `actionDisabled` while empty, coloured/custom-icon action, Enter-disabled variant, error state, disabled field), wired into the Inputs lab « Action » tab (`/lab/inputs`, Text category).
- Fix — jsdoc `@module` corrected from `components/inputs/ActionInput` to `components/inputs/InputAction`.

**Components — Button (RevokeButton, new)**
- New **`RevokeButton`** (`components/buttons/RevokeButton.jsx`) — a *soft-cancel* affordance mirroring `RemoveButton` but with semantics for actions that flip a document to a `cancelled` state while keeping the audit trail (invitation / session / policy-assignment revoke), where `RemoveButton` would be misleading because the row stays in the database. Pre-configured `MdRemoveCircle` icon + `Jump` motion; forwards every `MotionButton`/`Button` prop (`color`, `shape`, `size`, `motion`, `motionProps`, …). Defaults: `color="primary"`, `shape="circle"`, `size="md"`, i18n `path="components.buttons.revoke"`.
- New **`revoke`** locale (`@locale/components/buttons/revoke.js`, fr « Révoquer » / en « Revoke ») registered in the buttons locale index — resolves the button's label / title / tooltip.
- Lab — `RevokeButton` added to `ButtonDemo` (Buttons tab, `/lab/buttons`), one instance per daisyUI color.
- Fix — `RevokeButton` now imports `Jump` / `MotionButton` via **relative paths** (like its sibling buttons) instead of the `oihana-next-ui/…` self-package specifier.

## [0.2.10] — 2026-07-01

**Components — Button / IconBox (inline icon style)**
- **`IconBox`** accepte désormais une prop **`style`** (`React.CSSProperties`) appliquée à la `<div>` conteneur ; le SVG hérite de la couleur via `currentColor`. Utile pour un réglage ponctuel (taille, marge, couleur inline) sans passer par une classe.
- **`Button`** expose une prop **`iconStyle`** transmise à `IconBox` (`style`), pour styliser le wrapper de l'icône en inline sans toucher au `iconClassName`.

## [0.2.9] — 2026-07-01

**Components — Accordion (new)**
- New **`Accordion`** (`components/layouts/Accordion.jsx`) — a data-driven wrapper over `Collapse` for show/hide lists. Takes an `items` array (`{ id, title, content, defaultOpen, disabled, className }`) and renders one `Collapse` per item. Exclusive by default (`mode="radio"` with a shared **auto-generated `name`** via `useId`, so multiple accordions on a page never clash); `allowMultiple` switches items to independent `checkbox` mode (several open at once). Props: `icon` (`arrow` / `plus`, applied to every item), `join` (items joined with shared border radius), `name` override, plus `className` / `itemClassName` / `titleClassName` / `contentClassName`. Sensible daisyUI defaults (item border, `font-semibold` title, `text-sm` content), all overridable. **No new theme generator** — reuses `themes/components/collapse.js`.
- Lab — new **Accordion** tab (`/lab/accordion`, Layouts section) with `AccordionDemo` (arrow / plus / allowMultiple / join / disabled item); navigation + locale (fr « Accordéon » / en « Accordion ») entries.
- Note: the searchable `details` variant (exclusive `<details name>`) is intentionally out of scope for now (would require `Collapse` to forward `name` to `<details>`); the radio/checkbox modes cover the common cases.

**Components — Dock (new)**
- New **`Dock`** (`components/menus/Dock.jsx`) — daisyUI `dock` (bottom navigation / bottom bar). Data-driven `items` array (`{ id, label, href, icon, onClick, active }`) or composable `DockItem` children. Items with an `href` render as Next links with active state auto-detected from the pathname (override via `active`); items with only `onClick` render as `<button>`. Props: `size` (`xs` / `sm` / `md` / `lg` / `xl`, responsive object supported), `position` (default `fixed`; pass `relative` / `static` to embed), `showLabel`, plus `itemClassName`. Custom colours via `className` (e.g. `bg-neutral text-neutral-content`).
- New **`DockItem`** (`components/menus/DockItem.jsx`) — single link/button entry with `icon` + optional `.dock-label`, usable standalone.
- Theme generator **`themes/components/dock.js`** (`getDockClasses` / `getDockItemClasses`) — `dock` base + responsive size (via `getResponsiveDefinition`, safelisted) + `position` (via `getPosition`, default `fixed`) + `dock-active` modifier. **No new runtime dependency.**
- Lab — new **Dock** tab (`/lab/dock`, Navigation section) with `DockDemo` (contained in a mobile-like `relative` frame: sizes / labels off / custom colours / composable + action button); navigation + locale (fr / en « Dock ») entries.
- Note: for iOS add `<meta name="viewport" content="viewport-fit=cover">` to the root layout, and pad the page bottom so content is not hidden behind the fixed dock.

**Components — Breadcrumbs (new)**
- New **`Breadcrumbs`** (`components/menus/Breadcrumbs.jsx`) — daisyUI `breadcrumbs` wrapper rendered as a semantic `<nav aria-label="breadcrumb"><ul>`. Two usage modes: **data-driven** via an `items` array (`{ id, label, href, icon }`) — the common case — or **composable** `BreadcrumbItem` children. Items with an `href` render as clickable links (through the existing `Link`, so `aria-current` / active state come for free); items without one render as a plain `<span>` (the current page). Props: `size` (`xs` / `sm` / `md` / `lg`, default `sm`), `maxWidth` (e.g. `max-w-xs`) to enable horizontal scrolling, plus `itemClassName` / `linkClassName` pass-throughs.
- New **`BreadcrumbItem`** (`components/menus/BreadcrumbItem.jsx`) — single `<li>` entry with optional leading `icon` (wrapped `inline-flex items-center gap-2`), usable standalone for custom breadcrumbs.
- Theme generator **`themes/components/breadcrumbs.js`** (`getBreadcrumbsClasses`) — `breadcrumbs` base + size map + optional `maxWidth`. **No new runtime dependency.**
- Lab — new **Breadcrumbs** tab (`/lab/breadcrumbs`, Navigation section) with `BreadcrumbsDemo` (items / icons / composable / sizes / max-width scroll); navigation + locale (fr « Fil d'Ariane » / en « Breadcrumbs ») entries.

**Components — Modal popover mode (new)**
- **`Modal`** gains an opt-in **`usePopover`** prop — the modal renders through the native HTML Popover API (`popover` element) instead of `<dialog>`. It can be opened **declaratively** (a `<button popovertarget={id}>`, no JavaScript — new `id` prop) or through `useModal`, closes on `Escape` and backdrop click, and is **non-blocking** (it does not trap focus or block the page — for light panels, not for blocking confirmations). Default (`usePopover={false}`) is unchanged: still a `<dialog>`. daisyUI 5.6 already styles `.modal:popover-open`, so no theme change was needed.
- **`useModal`** auto-adapts to the element kind (reads its `popover` attribute): `open` / `close` call `showPopover()` / `hidePopover()` for popovers and `showModal()` / `close()` for dialogs, syncing `isOpen` from the `toggle` event (popover, including declarative opens) or the `close` event (dialog). Fully backward compatible.

**Fixes — InputModal**
- `openOnFocus` no longer gets stuck reopening : closing the modal returned focus to the input, which re-fired `focus` and reopened it. Guarded on `isOpen` (still true at the focus-return moment) so the auto-reopen is skipped; a deliberate re-focus still opens it.
- The action button (Browse / Clock…) now matches the field height — it dropped the forced `size="sm"`, takes the input `size` and a `join-item` class so it sits flush with the field (like the date / time pickers). New `size` prop forwarded to both the field and the button.

## [0.2.8] — 2026-06-29

**Components — Date-time picker (new)**
- New **`InputDateTimePicker`** (`components/inputs/InputDateTimePicker.jsx`) — a single masked `JJ/MM/AAAA HH:MM` field paired with a popover that hosts the `Calendar` **and** `TimeColumns` side by side. Combines the building blocks of `InputDatePicker` and `InputTimePicker`. The value is the combined string (e.g. `"25/12/2026 14:30"`, or with a trailing `AM` / `PM` when `ampm`) with the parsed `Date` via **`onDateTime`**. The popover stays open (date + time take several picks) and closes on outside-click / `Escape`, or via the optional Apply / Cancel **`footer`** (deferred commit). `ampm` adds an AM/PM toggle + column; `useSeconds`, `minuteStep` / `secondStep`, `min` / `max` (date bound), `mode` / `separator`, `calendarProps`, and the responsive `display` are all supported.
- The combined field mask enforces the segment ranges — first digits constrained while typing (month `0-1`, day `0-3`, hour `0-2` / `0-1` in 12h, minute / second `0-5`) and a postprocessor clamps complete segments (month ≤ 12, hour ≤ 23 / 12, minute / second ≤ 59). The day is clamped to the **days-in-month** once day + month are entered (28 / 29 / 30 / 31 — February uses the year for the leap check), for any mode order. The hour bounds follow `ampm` (1–12) vs 24-hour (0–23).

**Components — Time picker (new, dependency-free)**
- New **`TimeColumns`** (`components/times/TimeColumns.jsx`) — a self-contained, column/list time picker built on the existing `Time` class + `useTime` hook (no analog clock). Hours and minutes, with optional **seconds** and an **AM/PM** column (`ampm`), stepped by `minuteStep` / `secondStep`, bounded by `min` / `max` (24-hour), plus a **Now** shortcut. Controlled / uncontrolled, sharing the value semantics of `InputTime` (`value` / `onChange` string + `onTime` `Time`). The selected value is brought into view only when off-screen, so clicking a visible value never moves the column and a manual scroll is not undone.
- Column subcomponent `components/times/timecolumns/TimeColumn.jsx` (presentational scroll column) + helper `helpers/time/getTimeColumns.js` (pure column descriptors with per-option `selected` / `disabled`, bounds checked against 24-hour `min` / `max`). Theme generator `themes/components/timePicker.js` (`getTimeColumnsClasses` / `getTimeColumnClasses` / `getTimeOptionClasses`). **No new runtime dependency.**
- New **`InputTimePicker`** (`components/inputs/InputTimePicker.jsx`) — the masked `InputTime` paired with `TimeColumns` in the responsive `Popover` (the time mirror of `InputDatePicker`). The field and the columns share one value; unlike the date picker the popover does **not** close on each pick (time needs several taps) — it closes on outside-click / `Escape`, or via the optional Apply / Cancel **`footer`** (`'never'` default / `'always'` / `'mobile'` / `'desktop'`, deferred commit like `InputDateRangePicker`). `ampm` keeps the field's AM/PM toggle in sync with the picker's AM/PM column; clear `×`, `min` / `max`, `minuteStep` / `secondStep`, `useSeconds`.
- `InputTime` gains an `actions` prop — extra action button(s) appended **after** the AM/PM toggle (used by `InputTimePicker` for its clear / trigger buttons; backward compatible).
- Lab — new **Time** tab (`/lab/times`, Form section) with `TimeDemo` (`TimeColumns` + `InputTimePicker`); navigation + locale (fr / en) entries. The temporary time demos were removed from the `inputs` tab.

**Changed — generic `Popover`**
- Extracted the date pickers' responsive host into a generic **`Popover`** (`components/Popover.jsx`) — same Portal + dropdown / modal + viewport-clamped positioning + optional Apply / Cancel footer, now reusable by any picker (the upcoming time picker included). `InputDatePicker` / `InputDateRangePicker` retargeted to it, no behaviour change. **Breaking (path):** `components/dates/CalendarPopover` is removed — import `components/Popover` instead (`DROPDOWN` / `MODAL` / `RESPONSIVE` exports unchanged).
- `Popover` dropdown no longer closes on a scroll that happens **inside** the panel — only a page scroll (which would detach it from the anchor) dismisses it. Fixes the time picker closing instantly when scrolling a column or auto-centering (and a latent issue for any scrollable popover content).

## [0.2.7] — 2026-06-28

**Components — Color picker (new, dependency-free)**
- New **`InputColor`** (`components/inputs/InputColor.jsx`) — a hex field with a live colour preview that opens a visual picker inside a `Modal` (centered, responsive, works on mobile). Controlled / uncontrolled, `alpha`, sizes, and every `InputHexColor` prop forwarded. The modal picker opens in the **horizontal** layout by default (square left, controls right) and folds back to vertical on small screens; new `orientation` / `collapse` props are forwarded to the `ColorPicker` and the modal width adapts (`max-w-md` horizontal / `max-w-xs` vertical). Set `orientation="vertical"` for the stacked layout.
- New **`ColorPicker`** (`components/colors/ColorPicker.jsx`) — a self-contained, hand-rolled picker: saturation/brightness square + hue (+ optional alpha) tracks, an editable hex field, an eyedropper (native EyeDropper API — progressive, auto-hidden where unsupported, e.g. mobile) and a preset palette. Mouse, touch and keyboard. Keeps HSVA as the source of truth, so dragging into black/grey never loses the hue. Toggles: `alpha` / `showInput` / `showPresets` / `showEyeDropper` / `presets`.
- `ColorPicker` **layout** — new `orientation` prop (`vertical` default / `horizontal`, reusing `HORIZONTAL` / `VERTICAL` from `enums/orientations`). Horizontal puts the square on the left and the tracks / input / presets in a right-hand column. A `collapse` prop controls the responsive fold back to vertical: `viewport` (default, the `sm` 640px breakpoint), `container` (a `@container` query reacting to the picker's own width, folds < `@md` 448px), or `never`. CSS-only (no JS / no `matchMedia`), SSR-safe. The interactive sub-controls are untouched; the default vertical layout is byte-for-byte unchanged.
- New **`ColorIndicator`** (`components/colors/ColorIndicator.jsx`) — a presentational colour swatch (xs–xl, with an empty state), used by the picker presets.
- Picker internals under `components/colors/picker/` (`Interactive`, `Saturation`, `Hue`, `Alpha`, `Pointer`) — pointer geometry adapted from react-beautiful-color (MIT).
- New colour helpers `helpers/colors/{rgbToHsv,hsvToRgb,hexToHsva,hsvaToHex}.js` (HSV ↔ RGB ↔ hex), composing with `vegas-js-core` hex↔rgb. **No new runtime dependency.**
- Theme generator `themes/components/colorPicker.js` (`getColorPickerClasses` — now `orientation` / `collapse`-aware, `getColorPickerSurfaceClasses` for the square + column structural classes, `getColorIndicatorClasses`, `DEFAULT_PRESETS`, and the `VIEWPORT` / `CONTAINER` / `NEVER` collapse constants). Responsive / container-query classes shipped via a `@safelist` block.
- Lab — new **Colors** tab (`/lab/colors`, Form section) with `ColorDemo`; navigation + locale (fr / en) entries.

**Components — Calendar (new, dependency-free, dayjs)**
- New **`Calendar`** (`components/dates/Calendar.jsx`) — a self-contained, dayjs-based month calendar. **Single** date or **range** selection (`mode="single" | "range"`), one or **two** months (`months={1 | 2 | 'auto'}` — `'auto'` shows 2 on `md`+ screens, 1 on mobile), with a live hover preview while picking a range. Controlled / uncontrolled via `useValue` (single → `Date`, range → `{ from, to }`), `min` / `max` bounds, and an opt-in **`clearable`** (re-click the selected day / a range endpoint, or press `Escape`, to clear). **Locale-aware** via `useLang()`: month / weekday names and the **first day of week** follow the active language (fr / en), reusing the dayjs locale set by the LangProvider. Selected / today / range / out-of-range days use daisyUI **theme** colours (out-of-range = readable muted + line-through, inert). The input pickers land next.
- **Shortcuts** (opt-in `shortcuts`) — a presets list (Today, Last 7 days, This month… in range mode; Today / Yesterday / Tomorrow in single mode), or a custom array. On `sm`+ it is a vertical column with a divider; on **mobile** it collapses to a single-row, finger-swipeable strip (native scroll + edge fade) that scrolls *within* the calendar's width without widening it. The shortcut matching the current selection is highlighted; labels are overridable for i18n (the demo localizes them via `useLang`). Custom items may carry an **`Icon`** (shown before the label) and **`{ divider: true }`** separators (a vertical rule in the mobile strip, a horizontal one in the column).
- **Quick month / year navigation** — the header month / year label is now clickable : the month opens a 4×3 grid of the 12 localized months, the year opens a 4×3 grid of 12 years paged ±12 (years → month → day chaining), so a far date is a few clicks away instead of dozens of month steps. `min` / `max` disable out-of-range months / years. In the **dual-month** view each column is independent — opening the picker in one column keeps the other on its days, and picking keeps the two months consecutive. New **`defaultMonth`** prop sets the month shown on first render when there is no value.
- **Blackout dates** — new **`disabledDates`** prop blocks specific days (holidays / unavailable dates) : a `Date`, a `{ from, to }` range (inclusive, open-ended if `from` or `to` is omitted), an array of those, or a predicate `(date) => boolean` (e.g. disable weekends). Blocked days render struck-through and inert and can't be range endpoints. By default a range **stops before** the first blocked day (the hover preview is capped and the selection commits exactly what is previewed); new **`allowDisabledInRange`** lets a range span blocked days. New helper `helpers/date/matchDisabledDate.js` (`createDisabledMatcher`). Pass it to the field pickers via `calendarProps`.
- **Week start override** — new **`weekStartsOn`** prop forces the first day of week (a number `0`–`6` with `0` = Sunday, or `'sun'`…`'sat'`) independently of the locale (which still drives it by default). `getMonthMatrix` / `getWeekdayLabels` take the new argument and a `normalizeWeekday` helper is exported.
- Calendar internals under `components/dates/calendar/` (`Header`, `Weekdays`, `Day`, `MonthGrid`, `MonthsGrid`, `YearsGrid`, `Shortcuts`) + helpers `helpers/date/{configureDayjs,getMonthMatrix,shortcuts}.js` (6×7 month grid + localized weekday labels + default presets). dayjs plugins `localeData` / `weekday` / `isBetween` are registered once in `configureDayjs`. **No new runtime dependency** (no react-day-picker / date-fns).
- Theme generator `themes/components/calendar.js` (`getCalendarClasses` + `getCalendarDayClasses` + `getCalendarCellClasses` for the month / year cells, covering the selected / today / outside / disabled / range modifiers).
- Lab — new **Dates** tab (`/lab/dates`, Form section) with `DateDemo`; navigation + locale (fr / en) entries.

**Components — Date input pickers (new)**
- New **`InputDatePicker`** (`components/inputs/InputDatePicker.jsx`) — the masked `InputDate` paired with the visual `Calendar` in a responsive popover. The field and the calendar share one value (typing updates the calendar; picking a day fills the field and closes), a clear `×` button shows when the field has a value, and `min` / `max` flow to both. Popover via `display`: a **dropdown** anchored to the field on `md`+ screens, a centered **modal** on mobile — force either with `display="dropdown" | "modal"`. `calendarProps` forwards shortcuts etc.
- New **`InputDateRangePicker`** (`components/inputs/InputDateRangePicker.jsx`) — the range mirror: the masked `InputDateRange` paired with the `Calendar` in `range` mode (dual-month `months="auto"`, single on mobile). Maps the field's `{ start, end }` ↔ the calendar's `{ from, to }`, builds the string as `formatDateForMode(from) + rangeSeparator + formatDateForMode(to)`, and **only closes once the range is complete** (both endpoints). A partial first-day pick keeps the calendar as the source of truth without touching the field (no re-parse wipe). Forwards `dateSeparator` / `rangeSeparator` / `minLength` / `maxLength` / `allowReversedRange` to the field and `min` / `max` / `calendarProps` (shortcuts…) to the calendar; clear `×` and the same responsive `display` modes. The dropdown panel is wider (~620px) for the dual-month view.
- **Apply / Cancel footer** (`InputDateRangePicker`) — opt-in **`footer`** prop (`'never'` default / `'always'` / `'mobile'` / `'desktop'`, plus `true` / `false` aliases) renders a confirm footer and switches to **deferred commit**: picking only updates a draft, the field commits on **Apply** and reverts on **Cancel** / `Escape` / outside-click (a snapshot is taken when the popover opens). `'mobile'` / `'desktop'` toggle on the `md` breakpoint so the behaviour matches what is shown. Labels via `applyLabel` / `cancelLabel`.
- New **`CalendarPopover`** (`components/dates/CalendarPopover.jsx`) — the responsive host shared by both pickers: a portaled `position: fixed` dropdown whose direction / placement come from `useDropdownPosition` (viewport-aware) and which is clamped on-screen (dismissed on outside-click / `Escape` / scroll), or a portaled **centered modal** (`w-fit`, hugging the calendar). Optional **Apply / Cancel footer** (`showFooter` + `onApply` / `onCancel` / `applyDisabled` / `applyLabel` / `cancelLabel`), rendered in both the modal and dropdown. New helper `helpers/date/formatDateForMode.js` (`Date` → the input's formatted string).

---

## [0.2.6] — 2026-06-27

**Components — Tooltip alignment forwarded by wrappers**
- The daisyUI 5.6 tooltip `align` (added on `Tooltip` in 0.2.5) is now reachable through every component that wraps a `Tooltip`, via a new `tooltipAlign` pass-through prop: `Button`, `LinkButton`, `LangDropDown`, `MenuLink`, `MenuNavigation`, `FlagItem`, `FlagMenu`, `InputTime`. `SwapButton` already forwarded it transparently through `...rest`.
- Lab — `/lab/tooltips` gains a wrapper example (Button, wide trigger) demoing `tooltipAlign` start / center / end.

**Fixes — FlagMenu / FlagItem (tooltip)**
- `FlagItem` — the tooltip text and colour were forwarded as `label` / `level`, but `Tooltip` only reads `tip` (sets `data-tip`) and `color`. Both were dropped, so every flag tooltip was empty and uncoloured. Same class of bug as the earlier `MenuLink` fix. Now forwarded as `tip` / `color`.
- `FlagMenu` — `tooltipColor` was never wired through to `FlagItem` (absent from the props and the JSDoc). Added the pass-through so the flag tooltips can be coloured.

---

## [0.2.5] — 2026-06-27

**Navigation — active link (longest match wins)**
- The active sidebar / menu link is now resolved as the **single longest matching path**, so a destination nested under another no longer lights up its parent. On `/me/customers`, only `/me/customers` is active — `/me` is not. Matching is **segment-aware** (`/me` no longer matches `/menu`), and a nested detail route keeps its parent link active (`/me/customers/137` → `/me/customers`).
  - `contexts/navigation/helpers/isPathMatch.js` *(new)* — segment-aware matcher, the single source of truth for "active" (`/` only matches `/`).
  - `contexts/navigation/helpers/findActiveLinkPath.js` *(new)* — walks the tree and returns the longest matching `LINK` path (`null` when nothing matches).
  - `contexts/navigation/provider.js` — derives `activePath` (memoised on the navigation tree + pathname) and exposes it on the navigation context.
  - `display/ui/navigation/Link.jsx` — active state is now `path === activePath`, with a defensive fallback to a local `isPathMatch` when a `Link` is rendered without a `NavigationProvider`.
  - `contexts/navigation/helpers/containsActivePath.js` — collapses now use the same segment-aware matcher, so open / active-ancestor stays consistent with the link highlight.
- No API change and no breaking change for consumers — navigation trees need no new field (no `exact` / `excludes`); the resolution is fully automatic.

**Components — Tooltip (alignment)**
- Added the daisyUI 5.6 tooltip **alignment** modifiers (`tooltip-start` / `tooltip-center` / `tooltip-end`), independent from the position axis.
  - `themes/components/tooltip.js` — new `align` parameter in `getTooltipClassNames()`, reusing the shared `START` / `CENTER` / `END` constants from `enums/alignments` (re-exported).
  - `components/Tooltip.jsx` — new `align` prop.
- Lab — new `/lab/tooltips` showcase (Feedback → Tooltips) demoing positions, alignments, colours and rich content.

**Components — Range (vertical)**
- Added the daisyUI 5.6 **vertical range** (`range-vertical`).
  - `themes/components/range.js` — new `orientation` parameter in `getRangeClasses()`, reusing `HORIZONTAL` / `VERTICAL` from `enums/orientations` (horizontal stays the default, no modifier).
  - `components/ranges/Range.jsx` — new `orientation` prop ; in vertical mode the input drops `w-full` and is wrapped in a height container (new `height` prop, default `h-64`) so the CSS `clamp()` height resolves. Markers are not rendered in vertical mode (documented).
- Lab — `/lab/ranges` showcase gains a vertical section (colours, sizes, custom height, value).

**Components — Rating (responsive size)**
- The Rating `size` now accepts a responsive breakpoint→size object (daisyUI 5.6 made `rating-*` size modifiers responsive).
  - `themes/components/rating.js` — `size` resolved through `getResponsiveDefinition(create('rating-'))` (same helper as menu / gap), replacing the static map ; `xs` is the prefix-less default. A `@safelist` ships the responsive `sm:rating-*` … `2xl:rating-*` classes.
  - `components/rating/Rating.jsx` — `size` prop widened (scalar or responsive object). Scalar usage is unchanged (no breaking change).
- Lab — `/lab/rating` showcase gains a responsive-size example.

**Fixes**
- `MenuLink` — the tooltip text was forwarded as `label`, but `Tooltip` only reads `tip` (which sets the required `data-tip`). The text was dropped, so the bubble was empty wherever `MenuLink` / `MenuNavigation` enabled `showTooltip`. Now forwarded as `tip`.

---

## [0.2.4] — 2026-06-26

**Components — Aura (new)**
- New **Aura** component (daisyUI 5.6) — a border light effect that wraps any content.
  - `themes/effects/aura.js` — `getAuraClasses()` generator following the library conventions (`after` / `before` / `beforeClassName` / `className`), with exported constants for every variant, size and trigger (no magic strings).
  - `components/Aura.jsx` — wrapper exposing `variant` (`dual` / `rainbow` / `holo` / `gold` / `silver` / `glow`), `size` (`xs`–`xl`), `color` and `background` (resolved from the colour constants via `getTextColor` / `getBackgroundColor`).
  - **`trigger="hover"`** (extension over daisyUI, which is always-on) — the aura stays dark at rest and only lights up / animates on hover. Built on `currentColor`, so the wrapped content must set its own text colour. A Tailwind safe list ships the dynamic `hover:text-*` classes.
  - **`duration`** is driven by the `--tw-duration` CSS variable applied inline, which is JIT-proof (a runtime `duration-[Nms]` class would never be emitted by Tailwind).
- Lab — new `/lab/effects` showcase (Display → Effects) demoing variants, custom colours, the hover trigger, sizes and durations.

**Components — Megamenu (new)**
- New **Megamenu** component (daisyUI 5.6) — a large navigation bar where each item opens a native popover.
  - `themes/navigation/megamenu.js` — `getMegamenuClasses()` generator (library conventions + exported constants for `width`, `size`, vertical) with a Tailwind safe list for the static modifiers.
  - `components/menus/Megamenu.jsx` — data-driven (`items`, max 10), each entry rendering a trigger + popover. Unique HTML ids are derived from `useId()` (no manual wiring), content via `items[].content` (ReactNode) or the `items[].links` sugar (renders a `menu`).
  - Modifiers : `width` (`wide` / `full`), `size` (`xs`–`xl`), `responsive` (mobile trigger button + `max-sm:megamenu-vertical`), `vertical`.
  - **Multiple megamenus coexist on a page** — basic ones anchor each popover to its own trigger (DOM-order anchor resolution), and `wide` / `full` get a **unique per-instance anchor name** (inline `anchor-name` / `position-anchor`, JIT-proof), instead of daisyUI's shared `--megamenu` which would collide.
  - Requires a browser with popover + CSS anchor positioning support (progressive enhancement, no polyfill).
- Lab — new `/lab/megamenu` showcase (Navigation → Megamenu) demoing responsive small menus, wide, full-in-navbar and the five sizes coexisting.

---

## [0.2.3] — 2026-06-24

**Packaging (fix)**
- The published surface now uses **relative imports everywhere** instead of the `@/` alias. The `@/` alias is only resolved inside this repo (via `jsconfig.json`) — an external consumer importing the package could not resolve those modules, which broke at runtime. Fixed across every module reachable from a published entry point:
  - `components/layouts/InfiniteScroll` and `hooks/useInfiniteScroll` (introduced with the `@/` alias in 0.2.2).
  - Pre-existing cases surfaced while auditing: `display/Application` (`@/@configs`, `@/@locale`, …), `@configs/index`, `@configs/navigation`, `@configs/ui/splashScreen` (`@/version`, `@/contexts/...`) and `@locale/index`.
  - `src/app` and `src/demo` keep the `@/` alias on purpose : they are dev / showcase code, never imported by a consumer, and run inside this repo.

**Hooks**
- `useInfiniteScroll` — JSDoc now documents that `onLoadMore` must be **re-entrancy safe**. Because the `loading` state is asynchronous, React StrictMode's double-invoke and IntersectionObserver bursts can call it again before `loading` flips ; guard with a synchronous ref to avoid loading the same page twice (which produces duplicate React keys).

**Lab / Demo (fix)**
- InfiniteScroll demo — both loaders (forward list and reverse chat) now use a synchronous `useRef` re-entrancy guard instead of relying on the async `loading` state. Fixes the *"Encountered two children with the same key"* warnings caused by the initial page being loaded twice under React StrictMode.

---

## [0.2.2] — 2026-06-24

**Components**
- `InfiniteScroll` (`components/layouts`) — New headless wrapper that loads more content as the user scrolls towards the edge of a list. Renders its `children` then watches a sentinel element via `IntersectionObserver`. Props: `hasMore`, `loading`, `onLoadMore`, `loader`, `endMessage`, `rootMargin`, `threshold`, plus `scrollable` (the container becomes the scroll viewport and the observer root) and `reverse` (chat-like mode). In `reverse` mode the container is laid out bottom-to-top (`flex flex-col-reverse`) so older items load when scrolling up while the scroll stays anchored at the bottom — no scroll jump on prepend ; children are expected newest-first. Loading is paused while `loading` is true and stops once `hasMore` is false. `onLoadMore` should be stable (`useCallback`).

**Hooks**
- `useInfiniteScroll` — New hook backing `<InfiniteScroll>`. Attaches a continuous `IntersectionObserver` to a sentinel `ref` and calls `onLoadMore` when it enters view, with `hasMore` / `loading` guards and a custom `root` (ref or element) for scrollable containers. Exports `DEFAULT_ROOT_MARGIN` (`'200px'`) and `DEFAULT_THRESHOLD` (`0`).

**Helpers**
- `resolveRefElement` (`helpers/react`) — New utility that resolves a DOM element from either a React ref object or a raw element (or `null`). Useful for any observer / focus API that expects a DOM node.

**Lab / Demo**
- New « Infinite Scroll » page on `/lab/infiniteScroll` (under *Layouts*) with two demos: a forward scrollable container lazily loading 75 items by pages of 15 (loading indicator + end-of-list message), and a `reverse` chat panel (DaisyUI `chat` bubbles) that loads older messages by pages of 8 when scrolling up, keeping the latest message pinned at the bottom.
- Navigation entry and locale labels added (`fr` : « Scroll infini », `en` : « Infinite Scroll »).

---

## [0.2.1] — 2026-05-09

**Components**
- `Modal` — New `footerNode` prop for the « sticky custom footer + scrollable content » layout. When set, the modal-box switches to a vertical flex column: the header stays at the top, the content area grows and scrolls internally, and `footerNode` is rendered in a dedicated `shrink-0` slot pinned at the bottom (with `border-t` and `bg-base-100`). No more `!important` overrides on `contentClassName` / `modalBoxClassName` to achieve this pattern. The standard `agree` / `disagree` footer path is unchanged when `footerNode` is not provided.
- `Modal` — `footerNode` has full precedence over the standard footer props. When `footerNode` is set, the following props are ignored: `agree`, `disagree`, `agreeColor`, `disagreeColor`, `agreeIcon`, `disagreeIcon`, `showAgree`, `showDisagree`, `showFooter`, `footerReverse`, `footerClassName`, `footerOptions`, `onAgree`, `onCancel`. A `console.warn` is emitted in development if any of them are passed alongside `footerNode`.
- `Modal` — Tighter vertical padding on the `modal-box` (`px-4 py-1` instead of DaisyUI's default `padding: 1.5rem`). Removes ~20px of dead space above the header and below the footer for every modal in the library, which previously stacked with the header / footer wrapper paddings.
- `Modal` — Full JSDoc block added at the top of the file (description, two `@example` blocks, prop table for the most relevant props).

**Themes**
- `getModalBoxClasses` — New `flexLayout` boolean option that adds `flex flex-col overflow-hidden` to the modal-box. Used internally by `<Modal>` when `footerNode` is provided.

**Lab / Demo**
- New « Custom Footer Node » section on `/lab/modals` with three explanatory sub-blocks (when to use, precedence rules, before/after recipe in `mockup-code`) and a live example: a 25-input form inside a `<Modal footerNode={...}>` with a status text + Cancel + Save footer that stays pinned while the form scrolls.

**Migration note for consumers**

If you were using the manual recipe to get a sticky custom footer:

```jsx
// Before — 5 ! markers, fragile
<Modal
    contentClassName  = "!overflow-hidden !p-0 flex flex-col flex-1 min-h-0"
    modalBoxClassName = "!overflow-hidden flex flex-col"
    showFooter        = { false }
>
    <div className="flex-1 min-h-0 overflow-y-auto px-4 py-4 ...">
        { /* form fields */ }
    </div>
    <div className="shrink-0 flex border-t bg-base-100 ...">
        { /* status + Cancel + Save */ }
    </div>
</Modal>
```

…you can now collapse it to:

```jsx
<Modal
    title      = "Edit profile"
    footerNode = { <FormFooter ... /> }
>
    <form className="flex flex-col gap-4">
        { /* form fields */ }
    </form>
</Modal>
```

The library handles the flex column layout, the internal scroll on the content area, and the sticky footer slot. `AlertModal`, `ConfirmModal` and `InputModal` are intentionally **not** extended with `footerNode` for now — their value lies in the standardised footer.

---

## [0.2.0] — 2026-05-08

**Contexts**
- `NavigationProvider` — Add collapse state persistence. Three new props: `defaultMode` (`'open'` | `'closed'` | `'auto'`, default `'open'` — preserves the legacy behaviour) and an opt-in `storageKey` that mirrors per-id collapse state to `localStorage` (versioned payload, SSR-safe hydration, never throws on storage failures). The context value is extended, not replaced; existing `useNavigation()` consumers keep working untouched.
- `NavigationProvider` — Follow-the-route behaviour in `'auto'` mode: real pathname transitions force-open every collapse whose subtree contains the new path and persist the change. Initial mount and reload still respect the persisted choice, so a manually closed branch stays closed on the page it was closed on.
- `mapI18nItem` — Propagate `defaultOpen` so per-item open/closed overrides on `COLLAPSE` items reach `<Collapse>` instead of being silently dropped.

**Display**
- `Collapse` — New props `id`, `open`, `defaultOpen`, `onToggle`, `activeAncestorClassName`. Three usage modes: legacy (no props ⇒ `<details open>` strict), provider-managed (`id` + `NavigationProvider`), or fully controlled (`open`). Summaries whose subtree contains the current pathname get a `font-semibold` weight bump (overridable). Exposes `data-nav-id` and `data-active-ancestor` for consumer styling.
- `Link` — Replace the DaisyUI `active` class with a softer default (`bg-base-content/10 font-medium`) that works in both light and dark themes and stays visually quieter next to the new ancestor marker. Add `activeClassName` prop for custom overrides.

**Hooks**
- `useNavigationCollapse(id, item?)` — Public hook exposing `{ open, toggle, set }` for a single collapse, useful for custom UIs (expand-all controls, alternative skins) without depending on `<Collapse>` directly.

**Lab / Demo**
- New `CollapsePersistenceDemo` on `/lab/menus` — three side-by-side `NavigationProvider` cards covering the feature matrix (`'open'` without storage, `'closed'` with storage, `'auto'` with storage and a per-item `defaultOpen=false` override) and a live `localStorage` inspector per card.
- Lab sidebar — Wired with `defaultMode='auto'` and `storageKey='oihana-next-ui:lab:nav'` so the persistence and follow-the-route behaviours are exercised end-to-end on the live navigation tree.

**Follow-ups (not in this release)**
- Cross-tab synchronisation via the `storage` event.
- Public `expandAll` / `collapseAll` action on the provider.
- Custom open/close animation beyond the native `<details>` toggle.

---

## [0.1.47] — 2026-04-27

**Contexts**
- `ToastProvider` — Toasts now reliably render above any open native `<dialog>` modal, including stacked modals. The implementation was reworked from a popover-based top-layer trick to a stable React portal whose target DOM node is moved imperatively into the topmost open `<dialog>` (or back to `document.body` when none is open). This sidesteps Chromium's ranking of modal `<dialog>` above manual popovers and avoids the modal-inertness rule that was blocking toast clicks.

**Display**
- `SplashScreen` (in `Application`) — Add `pointer-events-none` on the splash overlay so the page underneath stays interactive (scroll, clicks) during the splash fade-in / fade-out (~1.4 s on every refresh). The splash has no interactive content, so blocking input was pure UX friction.

**Lab / Demo**
- New `ToastOverModalDemo` in the modals showcase (`/lab/modals`) with a 9-position alignment switcher (top / middle / bottom × start / center / end) and a stress-test sub-section that fires a toast then auto-stacks 3 modals to validate the topmost-dialog portal behavior end-to-end.

**Docs / Tooling**
- `package.json` — `version` script now also stages `public/sw.js` (rewritten by `inject-version`) and `package.json` (rewritten by `generate-exports`), so the release commit is complete.
- `README` — Drop the dead `build:lib` / `build:lib:watch` sections (no such scripts exist; the package publishes raw `src/`). Restructure the Release section with a step-by-step patch release walkthrough and clearer pre-release docs.

---

## [0.1.46] — 2026-04-22

**Components**
- `InputHexColor` — Fix double `#` prefix displayed when used in controlled mode (`format` and `process` are now idempotent).
- `InputHexColor` — Add `length` prop (3, 4, 6 or 8) to constrain input length; overrides the default derived from `alpha` and, when set, validation requires the exact length.

**Chore / Security**
- Dependencies bump: `next` 16.2.3, `@maskito/*` 5.2.2, `motion` 12.38, `dayjs` 1.11.20, `react-is` 19.2.5, `sanitize-html` 2.17.3, `validator` 13.15.35, `tailwindcss` 4.2.4, `@tailwindcss/postcss` 4.2.4, `@types/node` 25.6, `@types/sanitize-html` 2.16.1.
- `jsconfig.json` — Add `"jsx": "react"` compiler option.

---

## [0.1.35] — 2026-03-06

**Hooks**
- hooks/useDisplayPreference : Persists the display mode preference for a given page key.

## [0.1.32] — 2026-03-06

**Components**
- components/dropDowns/DisplayDropDown

## [0.1.32] — 2026-03-06

**Components**
- components/headers/PageHeader

## [0.1.31] — 2026-03-06

**Components**
- PictureFix the priority property

## [0.1.30] — 2026-03-06

**I18n**
- Adds a metadatas injector engine based on the i18n helpers. 

## [0.1.28] — 2026-03-05

**Layouts**
- `Themes` — Add the DaisyUI 'card' component helper.~~

## [0.1.27] — 2026-03-05

**Layouts**
- `Layout` — Add the 'masonry' display mode.

#### Components

## [0.1.13] — 2026-03-04

Remove the index.js files in the contexts.

## [0.1.12] — 2026-03-04

Refactoring and optimization.

#### Hooks

- `useInView` — Hook that detects when an element enters the viewport.

## [0.1.0] — 2026-02-27

### Added

#### Components

- `Alert` — Alert component with DaisyUI styles
- `Arrow` — Positioned arrow indicator
- `Badge` — Badge component
- `Button` — Base button component
- `Divider` — Horizontal/vertical divider
- `Loading` — Loading indicator wrapper
- `Logo` — Logo display component
- `Portal` — React portal wrapper
- `Status` — Status indicator component
- `Tooltip` — Tooltip component

**Avatars**
- `Avatar` — Single avatar component
- `AvatarGroup` — Avatar group with overflow count

**Buttons**
- `AddButton`, `ClearButton`, `CopyButton`, `DownloadButton`, `FullscreenButton`
- `InputButton`, `InputClearButton`, `LessButton`, `MoreButton`, `MotionButton`
- `RefreshButton`, `RemoveButton`, `SaveButton`, `SwapButton`, `ThemeButton`

**Checkboxes**
- `Checkbox` — Checkbox input component
- `Toggle` — Toggle switch component

**Dropdowns**
- `LangDropDown` — Language selector dropdown

**Icons**
- `Flag` — Country flag icon
- `IconBox` — Icon container with sizing and color props

**Images**
- `Picture` — Next.js Image wrapper with loading state and dark mode support (lazy mode in options)
- `ThemedImage` — Image with automatic light/dark source switching

**Inputs**
- `Input` — Base input component
- `InputCardCVV`, `InputCardExpiry`, `InputCardNumber` — Credit card inputs with masking
- `InputClear` — Input with clear button
- `InputCounter` — Numeric counter input
- `InputCurrency` — Currency formatted input
- `InputDate`, `InputDateRange` — Date picker inputs
- `InputEmail` — Email input with validation
- `InputHexColor` — Hex color input
- `InputPassword` — Password input with show/hide toggle
- `InputPercentage` — Percentage input
- `InputPin` — PIN code input
- `InputSearch` — Search input
- `InputTime` — Time picker input
- `InputUrl` — URL input with validation
- `TextArea`, `TextAreaCode`, `TextAreaMarkdown` — Textarea variants

**Labels**
- `DescriptionLabel`, `ErrorLabel`, `HelperLabel`

**Layouts**
- `Collapse` — Collapsible panel
- `Flex` — Flexbox layout helper
- `Grid` — CSS Grid layout helper
- `Layout` — Page layout wrapper
- `Masonry` — Masonry grid layout
- `Table` — Table layout component

**Links**
- `BackLink`, `Link`, `LinkButton`

**Lists**
- `List`, `ListRow`

**Menus**
- `FlagItem`, `FlagMenu`, `MenuLink`, `MenuNavigation`

**Modals**
- `AlertModal`, `ConfirmModal`, `InputModal`, `Modal`

**Network**
- `NetworkState` — Network connectivity indicator

**Paginations**
- `Pagination`, `PaginationRange`

**Progress**
- `Progress` — Linear progress bar
- `RadialProgress` — Circular progress indicator

**PWA**
- `SplashScreenLinks` — PWA splash screen link tags

**Radios**
- `Radio`, `RadioGroup`

**Ranges**
- `Range` — Range slider component

**Rating**
- `IconRating`, `NumberRating`, `Rating`

**Selects**
- `Select` — Select dropdown component

**Spinners**

40+ animated spinner components — Battery, Bear, Bike, Book, Bounce, BouncingBlocks, Chase, Circle, CircleFade, Clock, Coffee, Corners, Down, Flow, Fold, FourSquares, Grid, IceCream, Image, Kit, MagnifyingGlass, MatrixRain, MouseWheel, Notes, Pacman, Padlock, Plane, Pulse, Quote, Speak, Spin, Spot, Swing, Up, Wave, Wifi — each with its own CSS stylesheet.

**Typography**
- `Blockquote`, `CodeBlock`, `CodeBlockWithToast`
- `H1`–`H6` — Heading components
- `Markdown` — Full Markdown renderer with custom renderers
- `Paragraph`, `Typography`

---

#### Contexts

- `ApplicationContext` — Global application state provider
- `ConfigContext` — Application configuration provider
- `FullscreenContext` — Fullscreen mode provider
- `LangContext` — Language selection provider
- `LoadingContext` — Global loading state provider
- `LocaleContext` — i18n / localization provider
- `NavigationContext` — Navigation state provider
- `SelectContext` — Select state provider
- `ThemesContext` — Dark/light theme provider with flash-free switching and CSS variable extraction
- `ToastContext` — Toast notification provider

---

#### Hooks

- `useActiveLink` — Active navigation link detection
- `useArray` — Array state management utilities
- `useCallbackState` — State with callback on change
- `useClipboard` — Clipboard read/write
- `useDebouncedValue` — Debounced value hook
- `useDelayedState` — State with delay
- `useDisclosure` — Open/close state management
- `useEvent` — Stable event handler
- `useForceUpdate` — Force component re-render
- `useIsMounted` — Mount state detection
- `useMediaPermission` — Media device permission handling
- `useMergeRefs` — Merge multiple React refs
- `useObjectState` — Object state with partial updates
- `usePointerInteractions` — Pointer event interactions
- `useRatingValue` — Rating value management
- `useResetScroll` — Scroll position reset on navigation
- `useSanitize` — HTML sanitization hook
- `useTimeout` — Timeout with automatic cleanup
- `useTransformValue` — Value transformation hook
- `useValue` — Controlled/uncontrolled value management
- `useVersionCheck` — App version update detection

---

#### Motion Components

- `FadeIn` — Fade in animation wrapper
- `Jump` — Jump animation wrapper
- `LetterReveal` — Letter-by-letter reveal animation
- `Motion` — Base motion wrapper
- `ScrollReveal` — Scroll-triggered reveal animation
- `SlideDown`, `SlideUp`, `SlideLeft`, `SlideRight` — Directional slide animations
- `StaggerList` — Staggered list animation
- `Tilt` — 3D tilt effect on hover
- `WordReveal` — Word-by-word reveal animation

---

#### Themes

- Complete Tailwind CSS v4 class name helper system covering colors, borders, spacing, layout, typography, positioning, sizing, and effects
- DaisyUI component class name helpers for all DaisyUI components
- Catppuccin DaisyUI theme (`themes/daisyui/catppuccin.css`)
- Background patterns Tailwind plugin with 80+ patterns
- PatternCraft Tailwind plugin
- Font helpers for Bitter, Cinzel, Courier Prime, Inter, Lato, Merriweather, Montserrat, Nunito, Open Sans, Poppins, Raleway, Red Hat Mono, Roboto
- `cn` — Class name merge utility (clsx + tailwind-merge)
- `extractThemeColorsFromDOM` — Runtime CSS variable color extraction
- Theme hooks: `useBreakpoint`, `useBreakpoints`, `usePrefersDark`, `useThemeColor`, `useThemeColors`

---

#### Helpers

- Date utilities — `parseISO`, `dateModes`
- Time utilities — `Time`, `formatTime`, `parseTime`, `convertTo12Hour`, `convertTo24Hour`
- Color utilities — `validateHexColor`
- Promise utilities — `delay`, `postpone`
- HTML utilities — `parseHtml`
- Storage utilities
- Validator utilities — `isLink`, `isMailTo`, `isTelLink`
- React utilities — `isElementType`
- Format utilities — `formatByName`, `formatWithValue`