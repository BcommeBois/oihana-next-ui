# Oihana Next UI — Changelog

A modular Next.js UI component library built with React 19, Tailwind CSS v4 and DaisyUI v5.

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](http://keepachangelog.com/) and this project adheres to [Semantic Versioning](http://semver.org/).

## [Unreleased]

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

## Older versions

- [0.40 to 0.49](https://github.com/BcommeBois/oihana-next-ui/blob/main/changelog/0.40-0.49.md)
- [0.30 to 0.39](https://github.com/BcommeBois/oihana-next-ui/blob/main/changelog/0.30-0.39.md)
- [0.20 to 0.29](https://github.com/BcommeBois/oihana-next-ui/blob/main/changelog/0.20-0.29.md)
- [0.10 to 0.19](https://github.com/BcommeBois/oihana-next-ui/blob/main/changelog/0.10-0.19.md)
- [0.1 to 0.9](https://github.com/BcommeBois/oihana-next-ui/blob/main/changelog/0.1-0.9.md)
