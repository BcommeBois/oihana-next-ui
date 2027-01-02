# Oihana Next UI — wiki

The long-form documentation : what a family of components is for, which one to reach for,
and the compositions that only make sense across several of them.

It lives here rather than in `src/` on purpose. **The source stays code** — the JSDoc in
each file is the API reference, and it is the only place props, defaults and examples are
written, since a second copy diverges within two commits. This wiki holds what no single
file can say : the shape of a group, and the recipes.

## Contents

### Setting up

- [`display/application`](display/application/README.md) — what an application does once, at its
  root : `ApplicationProviders` apart from the `Dashboard` chrome, the configuration imported on
  the client, the order of the stack, the theme and the language agreed before the first frame,
  the keys kept on the device — and the release that empties them.

### Accessibility

- [`accessibility`](accessibility/README.md) — what the library does for everyone, in one page : what the
  reader may set, the colours, the keyboard, screen readers, motion, what stays in your hands, and
  the known limits.
- [`accessibility/standards`](accessibility/standards.md) — WCAG, EN 301 549 and the RGAA : which one applies to
  whom, and each criterion of WCAG 2.2 AA with what is done, what is missing and what is yours.

### Components

- [`components/barcodes`](components/barcodes/README.md) — QR codes and linear barcodes drawn
  by the library (Code 128, EAN, UPC-A, GS1-128, ITF-14), exported as SVG or PNG ; codes read
  with the camera — the browser's own detector or ZXing in WebAssembly, served by your
  application and kept offline — or typed at the keyboard, all normalized to one reading, GS1
  elements included.
- [`components/charts`](components/charts/README.md) — the twelve nivo charts, fitted to the
  DaisyUI theme : which one answers which question, **what to install for each**, the legend
  drawn in HTML under the frame, palettes, SVG against canvas, and what a page pays to carry
  the first one. Plus [adding a chart](components/charts/adding-a-chart.md) — for the
  thirteenth, and the traps that cost the most.
- [`components/filters`](components/filters/README.md) — the filters above a list : `FilterBar`
  draws them from their description, whatever holds their values ; the address of the page, the
  criteria a reader hides, the filters that depend on each other, and a panel of your own.
- [`components/maps`](components/maps/README.md) — maps on MapLibre GL, fitted to the theme :
  what to install and why version 5, markers and clusters, popups, routes and zones, searching
  an address, the user's position, and coordinates named everywhere.
- [`components/documents`](components/documents/README.md) — a PDF in the page, every page in
  a scrolling column, only the near ones drawn : zoom, search, thumbnails, rotation, printing
  from the page, download, full screen, a password asked, the viewer in a side panel — on a
  phone as on a desktop, which an `<iframe>` cannot do ; the engine served by the application,
  offline included. A PDF made from data — an invoice, a sheet of labels — as a React
  component : previewed as it is typed, downloaded, uploaded, or rendered by the server. And
  a PDF received and touched : merged, cut, turned, numbered, signed, watermarked, its form
  filled — functions on pdf-lib, the result in the viewer.
- [`components/media`](components/media/README.md) — files and photos coming in : the native file
  field, the drop zone that checks before it takes, the photo taken on the spot, and the
  shrinking that strips the metadata — position included — without leaving a photo on its side. And
  `MediaViewer`, one viewer for an image, a PDF, a video or a sound, alone or in an album.
- [`components/metrics`](components/metrics/README.md) — compact dashboard readings meant
  to sit inside a card or a table cell : category bar and bullet graph, bar list, tracker,
  sparkline, delta, legend.
- [`components/panels`](components/panels/README.md) — content beside, over or around the page :
  which panel to reach for, and `SplitView`, two areas with a separator to move.
- [`components/players`](components/players/README.md) — playing a video or a sound on the browser's
  own tag : `VideoPlayer`, `AudioPlayer` and their controls, one player at a time, the state and the actions in one hook, what an error does not say, the iPhone, and
  serving the files — by pieces, the security policy, the service worker.
- [`components/scheduler`](components/scheduler/README.md) — events on a time axis : agenda,
  day and week grid, month, resource timeline, the panel that reads and edits one, and the
  gestures that move them. Plus [schema.org, on the wire](components/scheduler/schema-org.md)
  — reading JSON-LD payloads and writing patches back.

### Contexts

- [`contexts/locale`](contexts/locale/README.md) — translations : bundles whose leaves carry the
  languages, reading them with `useI18n` and `NO_LOCALE`, merging the labels the library ships,
  the server side, numbers and dates by locale, and content written in several languages.
- [`contexts/navigation`](contexts/navigation/README.md) — the menu as data, its labels by id,
  the groups that stay open, the one active link ; links, `LinkPending` and the screen-wide
  transition of `BusyNavigationProvider` ; state in the URL, with or without the server ; and
  `BackLink smart`, which brings a list back as it was left.
- [`contexts/feedback`](contexts/feedback/README.md) — a sound and a vibration that tell what
  just happened without looking : `useFeedbackSignal`, what browsers allow, and the
  `FeedbackProvider` master switch kept on the device, with `SoundButton`.

### Offline

- [`offline`](offline/README.md) — everything the library does offline, at a glance, then writing without a network : the outbox keeps each action on
  the device and sends it in order when the server answers, never twice (`Idempotency-Key`) ;
  the transport is the application's (an HTTP API, or Server Actions by kind) ; dependencies and
  their results, replacement, accounts, files ; what the server has to do ; the banner, the list,
  and what a failure becomes. And reading without a network : the reserve of records seen or
  prepared, swept by age and size, and searched offline — a simpler search that says what it
  reads. And the shell a failed navigation is sent to, kept by the service worker at install.

## Conventions

- **One folder per group**, mirroring the path under `src/` — `components/metrics` here
  documents `src/components/metrics` there.
- **A `README.md` per group**, which GitHub renders on opening the folder. A group large
  enough to need it adds a page beside it for a subject that would otherwise swallow the
  guide — `scheduler` does, for schema.org, and `charts` for adding a thirteenth. **A page per component, on the other hand, would
  only be the JSDoc copied**, and a copy is a thing that goes stale.
- **English**, like the JSDoc and the changelog.
- **No props tables.** They are a copy of the JSDoc, and a copy is a thing that goes stale.
  Link to the source instead, and spend the space on the *why*.

## See also

- [`README.md`](../README.md) — install, requirements, Tailwind and DaisyUI setup, release.
- [`CHANGELOG.md`](../CHANGELOG.md) — what changed, and why it went that way. The older versions
  are in [`changelog/`](../changelog), one file for ten minor versions.
- `/components` and `/modules` in the demo app — every component, running ; `/scenarios` —
  screens of use that bring several together : a CRM, dashboards, a checkout, logistics.
