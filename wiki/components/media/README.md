# `media`

Files and photos coming into an application : chosen, dropped from the desktop, or taken on the
spot — checked, shrunk and stripped **before** they leave the page. And, once they are there,
[one viewer for all of them](#looking-at-a-file).

```jsx
import FileInput    from 'oihana-next-ui/components/inputs/FileInput'
import FileDropzone from 'oihana-next-ui/components/media/FileDropzone'
import PhotoCapture from 'oihana-next-ui/components/media/PhotoCapture'
import resizeImage  from 'oihana-next-ui/helpers/images/resizeImage'
```

Nothing to install, except to [cut a sound](#cutting-a-sound) : the browser does the decoding, the canvas the encoding. Sending the files,
keeping them while the network is away, and their upload progress are the application's.

## Which one to reach for

| Need | Component |
|---|---|
| A file field in a form, the native look | `FileInput` (daisyUI's `file-input`) — `onChange( files )` receives the files, not the event |
| Files dragged from the desktop, checked before they are taken | `FileDropzone` |
| A picture of the page, to report a problem | [`FileDropzone screenCapture`](#capturing-the-page) |
| Several files to send, each with its progress | `UploadQueue`, with `useUploadQueue` |
| The length, an image, the waveform of a file you hold | [`readMediaInfo`](#before-a-file-is-sent) |
| The image that stands for a video, chosen by the reader | [`VideoFramePicker`](#choosing-an-image-of-a-video) |
| A photo taken now, on a phone or with a webcam | `PhotoCapture` |
| A voice note | [`AudioRecorder`](#recording-a-voice) |
| An extract of a sound, its start and its end cut | [`AudioTrimmer`, `AudioTrimmerModal`](#cutting-a-sound) |
| Shrinking an image you already hold | `resizeImage` |
| An arrow, a text or a mask on an image | [`ImageAnnotator`, `ImageAnnotatorModal`](#annotating-an-image) |
| Looking at a file, whatever it is, alone or in an album | `MediaViewer`, `MediaViewerModal` |
| The photos and the videos of a product, in its page | [`MediaGallery`](#the-photos-of-a-product) |

## The photos of a product

```jsx
import MediaGallery from 'oihana-next-ui/components/media/MediaGallery'

<MediaGallery items={ product.image } priority schema title={ product.name } />
```

A large image, thumbnails, and the viewer when the image is pressed. `items` and `schema` are those of
[`MediaViewer`](#looking-at-a-file) : photos and videos together.

- **A video plays in the viewer**, not in the gallery : its time bar and the swipe would fight for the same finger. Pressing the
  poster opens the viewer and starts it. Closing the viewer leaves the gallery on the last file seen.
- **`thumbnails`** : `"bottom"`, `"start"` (beside the image) or `false`. In a gallery narrower than 28 rem — its own width, not the one of the
  screen — a counter takes their place. Past `maxThumbnails` (8), the last one says « +5 » and opens the viewer.
- **`priority`** for a gallery at the top of the page : its first image is read before the others. Tell `sizes`, the width it takes.
- **Give each image in several sizes**, in `copies` (`{ src , width , height }`) or in the `thumbnail` of a schema.org image, with their widths :
  otherwise a thumbnail reads the large file.
- **Another version of the product** : give other `items`. The gallery stays on the file shown if it is still there, by its `id` or its address,
  else it goes back to the first. Name the views in `id` (`front`, `side`) and it stays on the same view.
- **`index` and `onIndexChange`** let the page choose. `viewerProps` sets the viewer (`info`, `actions`, `embedProps`…), `viewer={ false }` takes it away :
  a video is then only its poster.
- `aspectRatio` (`1/1`) keeps the room, `fit="cover"` fills it and crops the image.
- The gallery fills the width of its parent, whose width must not depend on it.

## Looking at a file

```jsx
import MediaViewerModal from 'oihana-next-ui/components/media/MediaViewerModal'

const { modalRef , open } = useModal() ;

<MediaViewerModal
    actions      = { item => <Button as="a" download href={ item.src }>Download</Button> }
    items        = { [
        { id : 1 , src : '/a.jpg' , title : 'The harbour' , type : 'image/jpeg' } ,
        { id : 2 , poster : '/b.jpg' , src : '/b.mp4' , title : 'The film' , type : 'video/mp4' } ,
        { id : 3 , src : '/c.pdf' , title : 'The plan' , type : 'application/pdf' } ,
    ] }
    navigation
    presentation = "fullscreen"
    ref          = { modalRef }
/>
```

`MediaViewer` is the same in the page : set its height. The `type` decides, else the extension of `fileName` or of `src` ;
`kind` when you know better (`helpers/files/mediaKind`). An image goes to `ImageViewer`, a PDF to `PdfViewer`, a text
(Markdown, CSV, JSON, log…) to [`TextViewer`](../documents/README.md#a-text-file), a video and a sound to
[their players](../players/README.md) ; anything else has a card with its name and your `actions`.

A video or a sound of another site has a `url` in place of `src` — `{ poster , title , url : 'https://youtu.be/…' }` — and
[`MediaEmbed`](../players/README.md#from-another-site) shows it : nothing is asked of the site before Play.

- **Per file** : `poster`, `tracks`, `duration`, `startTime`, `resumeKey`, `caption`, and `source` for a PDF or a text that needs headers.
  **For all of them** : `videoProps`, `audioProps`, `pdfProps`, `textProps`, `embedProps`. The rest goes to `ImageViewer`.
  `textProps={ { displayKey : 'reading' , showContrast : true , showTextSize : true } }` lets the reader enlarge the texts, and keeps the size from one to the next.
  `pdfProps={ { toolbarProps : { showInvert : true } } }` adds the inverted colours to the PDFs.
- **Only the file shown is mounted.** Leaving a video stops it. The images next to the one shown are read ahead ; when
  the server writes down who opened a file, `preload={ 0 }` keeps it true.
- **← and → always change the file** in an album, a video being played included : J and L skip in it, and the time bar has
  its arrows once it has the focus. In the browser's full screen, the video is alone and takes them back. A file shown
  alone keeps its own.
- **The keys of a player need no click in it** : Space, K, M, F, C work once the viewer has the focus. So do those of
  a PDF : its pages, + and −, R, and Ctrl or ⌘ F, which searches the document. A text scrolls with ↑ and ↓, Page Up and Page Down, Home and End.
- **Previous and next are in the toolbar**, around the counter, and large ones are on the sides, except over a PDF
  or a text, whose words they would hide, and over the player of another site. `navigationPosition="toolbar"` takes the large ones away, `"sides"` leaves them alone.
- ⚠️ **The player of another site keeps the keyboard** once it has started, ← → and Escape included. The buttons still work.
- **`skipUnsupported` passes over the files that only have a card.** The counter knows the others alone, but `index` and
  `onIndexChange` stay those of `items`.
- **A PDF and a text leave their own download button out** when you give `actions`, whose place is the same for every file.
  `pdfProps={ { toolbarProps : { showDownload : true } } }` and `textProps={ { showDownload : true } }` put it back.
- **What is being shown** : `onIndexChange( index , item )` is called for each file, and `mediaKind( item )` tells which viewer it has —
  `image`, `pdf`, `text`, `video`, `audio`, `embed`, or `file` for a card. It is not called for the first one.
- **An address without an extension nor a type** cannot be told : the file gets the card. Give the `type`.

### The medias of an API

`schema` reads schema.org medias — `ImageObject`, `VideoObject`, `AudioObject`, `MediaObject` or a class of your own :

```jsx
<MediaViewerModal items={ medias } navigation ref={ modalRef } schema />
```

- **It reads properties, never `@type`** : `encodingFormat` chooses the player, `contentUrl` is the file, `duration` is `PT1M30S`
  or a number of seconds. `helpers/media/fromSchema` is the reader, to be used alone.
- **An image shows its largest copy** (`thumbnail`), since the original is often kept from most readers.
  `schema={ { prefer : 'original' } }` shows `contentUrl` ; without a copy it is shown anyway.
- **An address of your own** : a tag sends no token. `schema={ { addressOf : ( url , media ) => … } }`, declared outside the
  component, gives the one of your relay.
- `viewable : false` gives the card, and the file can still be downloaded.
- `nature : 'embedded'` : the player of the service found in `embedUrl`, with `thumbnail` as its image. For a site that is not
  known, the card and a link to its page.
- The captions of a video are read in `subtitles`, else among the `caption`.
- The pages of a PDF are read in `numberOfPages`.
- `actions( item )` and `onIndexChange( index , item )` have the media, untouched, in `item.record`.

### What is known of the file

`info` (off) adds a band under the file — its name, its caption, « JPEG · 4000 × 3000 · 471 kB » or « PDF · 4 pages · 1.1 MB » — and a button, or the I key,
for a panel with the rest : beside the file, below it where there is no room. It stays open from one file to the next.

```jsx
<MediaViewer
    info  = { { fields : { image : [ 'dimensions' , 'dateCreated' ] , video : [ 'duration' ] } } }
    items = { medias }
    schema
/>
```

- `fields` replaces the list of a kind of file (`audio`, `embed`, `file`, `image`, `pdf`, `text`, `video`). A field of your own is
  `{ key , label , value : item => … }`. What is not known has no row.
- `render : item => …` draws the whole panel ; `strip : false`, `panel : false` take one of the two away. In a dialog the name is
  in the title, not in the band.
- 🔑 **Where a photo was taken is never shown unless asked for**, with `contentLocation` in `fields`.
- Without `schema`, the items carry the same facts : `size`, `width`, `height`, `pages`, `keywords`, `author`, `created`…

### The keys

`shortcuts` (off) adds a button, or the ? key, for the list of the keys that do something **for the file shown** : no captions
for a video without any, no arrows in an album of one file. It takes the place of the panel of `info`. The button is not there on
a touch screen. `helpers/media/viewerShortcuts` gives the list, `components/media/MediaShortcuts` draws it.

F covers the window with the viewer, as its button does, and nothing when `toolbarProps={ { showFullscreen : false } }`. A video
keeps its own F, the full screen of the browser.

In a page of your own : `components/media/MediaInfo`, or `helpers/media/mediaRows` for the rows alone.

For another viewer of your own, `components/modals/ViewerDialog` is the dialog alone, in its three presentations.

## Taking a photo

`PhotoCapture` is a large button that opens the back camera of a phone at once — on a
desktop, the file chooser, or [the webcam](#with-a-webcam) — and thumbnails of what was taken, each with its weight and a remove
button. `max` sets how many ; `allowGallery` (off) adds a button for a photo already taken.

```jsx
<PhotoCapture label="Damage" max={ 3 } onChange={ setPhotos } resize={ { maxSize : 1200 } } />
```

Every photo goes through `resizeImage` before it reaches `onChange` : a 5 MB photo leaves as a few
hundred KB.

### With a webcam

`webcam` (off) gives a computer what a phone has : the button opens the camera in a dialog. The photo
stays on the screen, to take it again or to keep it, then follows the way of the others.

```jsx
<PhotoCapture label="Avatar" onChange={ setPhotos } webcam />

// Three seconds to get ready, on a phone too
<PhotoCapture onChange={ setPhotos } webcam={ { always : true , countdown : 3 } } />
```

- **A phone and a tablet keep the camera of their system** : its photos are much better. `webcam="always"`
  opens the dialog everywhere, for a touch screen that has no camera application.
- With `max`, the dialog stays open until there are enough photos. With `crop={ { required : true } }`, it
  closes after each one, for the crop to open.
- « Choose a file » is always there, for a computer without a camera.
- What faces the reader is shown as in a mirror, and the photo is not : a text can be read in it.
  For a document or an object, `webcam={ { mirror : false } }` shows it as it is.
- The camera films only while the dialog is open and the page shown. Nothing leaves before « Keep ».
- The photo is an image of the video, 1920 × 1080 at most : no metadata, so no position either.

🚨 **HTTPS only**, `localhost` aside. And a site may forbid the camera to its own pages : with the header
`Permissions-Policy: camera=()`, a browser answers « refused » whatever the reader wants. It takes
`camera=(self)`.

`CameraCapture` is the same in a page of your own, `CameraCaptureModal` in a dialog of your own :
`onCapture( { file , height , width } )`. For anything else, `hooks/useMediaStream` opens the camera or the
microphone, closes it, and says where it stands.

## Recording a voice

`AudioRecorder` is a field with three moments : a button, the voice being recorded, and the note to be
listened to, done again or removed — and cut, with [`trim`](#in-the-lists-and-in-the-recorder).

```jsx
<AudioRecorder label="Voice note" name="note" onChange={ setNote } />
```

`onChange` gets `{ duration , file , peaks }`, or `null` once the note is removed.

- **The waveform is drawn while one speaks.** It comes from the microphone, not from the file : flat for
  three seconds, a sentence says « You cannot be heard ». At the end, it becomes `peaks`, 200 values from
  0 to 1, and the file is not read again.
- **Nothing leaves by itself.** With `name`, the file goes with the form. Doing it again keeps the former
  note until the new one is finished.
- **`onStatus( status )` says where it stands**, each time it changes : `idle`, `starting`, `recording`, `paused`, or why the
  microphone did not open (`RECORDER_STATUS`, in `hooks/useAudioRecorder`). Keep the window open while it is `starting`,
  `recording` or `paused`. At the end of a note, `onChange` comes first, then `idle`.
- `maxDuration` is 300 seconds by default : the note ends there, and is kept. `null` for no end.
- 64 kbit/s, half a megabyte for each minute (`bitrate`).

**The file depends on the browser** : an MP4 (`.m4a`) when it records one, else an Ogg, else a WebM. Allow
the three on the server. ⚠️ Many tools take a WebM for a video, whatever it holds.

🔑 **Send `duration` with the file.** A file written by a browser does not always say its length.

🚨 HTTPS only, `localhost` aside, and never with `Permissions-Policy: microphone=()`. **A phone may cut the
microphone** when its screen goes off or when another application opens : the screen is kept on while it
records, and what was said is kept if it is cut. A page closed in the middle loses the note.

For a drawing of your own, `hooks/useAudioRecorder` gives `start`, `pause`, `resume`, `stop`, `cancel`, the
`status`, the `elapsed` seconds and the last `levels`.

## Cutting a sound

`AudioTrimmer` keeps an extract of a sound **as a new file : the original is not touched**.
`AudioTrimmerModal` is the same in a dialog, with its buttons ; on a phone, it sits at the bottom of the screen.
It needs `mediabunny`, loaded when it cuts :

```bash
bun add mediabunny
```

```jsx
import AudioTrimmerModal from 'oihana-next-ui/components/media/AudioTrimmerModal'

const { modalRef , open } = useModal()

<AudioTrimmerModal
    file   = { note }
    onTrim = { ( { duration , end , file , peaks , start } ) => save( file ) }
    ref    = { modalRef }
/>
```

`src` takes an address in place of `file` : the server of another site has to allow the page (CORS).

- **Nothing is encoded again** : no quality is lost, and it takes an instant.
- 🔑 **What is cut is gone** : it is not in the new file. The extract is never longer than asked, and a
  little shorter, for a sound is cut between two of the pieces it is made of : a few hundredths of a second, a tenth
  or two in a FLAC, nothing in a WAV.
- **Without dragging** : « Start here » and « End here » put an edge where the listening is, the two fields take a
  time (`1:03.2`), and the arrows move a handle by a tenth of a second, by a second with Shift.
- When nothing was cut, `file` is the original.
- MP4 (`.m4a`), Ogg, WebM, MP3, WAV, FLAC and AAC. A video is refused, and a sentence says so.
- `minDuration` is the shortest extract, 1 second by default. Past 30 minutes, a plain bar takes the place of the
  waveform. With `duration` and `peaks`, the ones `AudioRecorder` gave, the sound is not read again.
- The title, the artist and the cover written in the file stay in the extract.

**To cut again later**, keep the original with `start` and `end`, and give them back : `defaultValue={ { start , end } }`.
Cut from the original each time, not from the extract.

### In the lists, and in the recorder

`AudioRecorder`, `FileDropzone` and `UploadQueue` take `trim` (off) : a « Cut » button on the note, or on each
sound of the list, and the new file takes the place of the other. `true`, or the props of the dialog :

```jsx
<AudioRecorder label="Voice note" onChange={ setNote } trim />

<FileDropzone accept="audio/*" onChange={ setSounds } trim={ { minDuration : 5 } } />
```

- `onChange` of the recorder gets the note once cut, with its own `duration` and `peaks`. `onStatus` does not move :
  cutting is not recording.
- **A sound cut again opens from the whole one**, with its extract, as long as the page is there.
- The rules of `FileDropzone` are checked again on the new file, `minSize` aside.
- **In a queue, only before the file is asked to leave.**
- The button shows on the formats above. A WebM or an MP4 named as a video gets it once `prepare` has found that it
  holds a sound alone.

### Offline, and without a screen

**Offline**, a sound is cut on the device, but `mediabunny` is fetched at the first cut. To have it there before the
network goes, call `preloadTrimmer()` ( `helpers/audio/preloadTrimmer` ) while online : the offline service worker
keeps it. A new version of the application fetches it again.

`helpers/audio/trimSound( file , { start , end } )` does it without a screen, and gives `{ duration , file }`. It
throws a `SoundTrimError`, whose `reason` is `engine` (`mediabunny` is missing), `format`, `decode` or `range`.

## Shrinking, and what goes with it

`resizeImage( file , { maxSize , quality , type } )` — 1600 pixels, 0.8 and JPEG by default —
decodes the image, draws it no larger than `maxSize` on a canvas (never enlarged) and encodes it
again.

🔑 **The metadata always goes.** Encoding from a canvas writes the pixels and nothing else : the
EXIF of the original — camera, date, **position** — is not in the result. A property, not an
accident : it holds for every image, a small JPEG included, which makes it a privacy guarantee
rather than a side effect.

🚨 **The photo is turned before its EXIF goes.** A phone often stores its pixels unrotated and
says how to turn them in the EXIF. Remove the EXIF without applying it, and the photo comes out
lying on its side. The image is decoded with `imageOrientation : 'from-image'`, which applies the
turn to the pixels first.

Two more things the helper handles :

- a browser that cannot encode the asked type — WebP in an older Safari — silently gives a PNG ;
  the result is then encoded again as JPEG ;
- a transparent PNG turned to JPEG gets a white background, not a black one.

A HEIC photo cannot be decoded by Chrome on a desktop : `ImageResizeError` with `reason`
`'decode'`, which the components turn into a message rather than a crash.

### Keeping the position anyway

`PhotoCapture`'s `readLocation` (off) reads the position from the original **before** it is
shrunk and gives it apart, as data : `location : { latitude , longitude , elevation? }` — the
names of schema.org's `GeoCoordinates`, so it can be sent as is. ⚠️ Most photos have none : iOS
takes the position out before a page sees the file, and an Android camera only records one when
its own setting says so. When the position matters, ask the browser for it at the moment of the
photo instead.

`helpers/images/exif` — `hasExif` and `readGpsLocation` — read only what is needed from the
first 128 KB of a file, never write, and treat anything malformed as nothing there.

## Dropping files

`FileDropzone` is a zone files are dragged onto, and also a button : a click, Enter or Space
opens the chooser, and on a phone — where nothing can be dragged onto a page — a tap does.

```jsx
<FileDropzone
    accept   = ".pdf,application/pdf"
    helper   = "PDF, 5 MB at most"
    maxFiles = { 3 }
    maxSize  = { 5 * 1024 * 1024 }
    onChange = { setDocuments }
    onReject = { rejections => console.log( rejections ) }
/>
```

🔑 **Every file is checked before it is taken** : `accept` (the syntax of a file input),
`maxSize` / `minSize`, `maxFiles`, the dimensions of an image (decoded only when such a rule is
set) and `validate( file )`, a rule of your own. A file refused never enters the list : it shows
under the zone with its reason, worded with its weight and the limit, and `onReject` is called.
`resize` (off) passes the images through `resizeImage`.

While files hover the zone, the browser tells their types but not their names nor weights : the
zone says « refused » only for a type it is sure of, and checks everything else on the drop.

🚨 **A file dropped beside the zone does nothing.** Left alone, a browser opens a file dropped on a
page — and the page, with whatever was typed in it, is gone. While a zone is mounted, a file
dropped anywhere it does not take is ignored.

### Pasting

`paste` (off) takes a screenshot, or a file copied from the desktop, pasted anywhere in the page,
under the same checks as a drop.

- **A text is left alone** : in a field, a clipboard that holds a text goes to the field, even with
  an image beside it, as a word processor copies both. An editable text always keeps its paste.
- With several zones, the paste goes to the one that holds the keyboard, or else to the first of the
  page. A hidden one takes nothing, nor does one behind an open modal.
- A screenshot has no name of its own : it becomes `image-2026-12-23-140509.png`.

For a screen of your own, `hooks/useFilePaste( { accept , disabled , onPaste } )` returns the `ref` to
set on its element.

### Capturing the page

`screenCapture` (off) adds a button that takes a picture of the page, to report a problem for instance.

```jsx
<FileDropzone accept="image/*" onChange={ setImages } paste resize={ { maxSize : 2000 } } screenCapture annotate />
```

`resize` makes it lighter, as any image of the zone : the largest side in pixels (`maxSize`), `quality`, and `type`,
`image/webp` for instance. Without it, the picture has the real pixels of the page.

- The browser asks each time what to share. Chrome and Edge put the page itself first ; Safari and Firefox
  give a window or the whole screen, with the bar of the browser in the picture.
- **The dialog the zone is in is not in the picture** : it goes out of sight for an instant, and keeps its focus
  and what was typed.
- 🔑 **The picture opens over the whole page before it is taken** : the reader crops it, keeps it or gives it up.
  With `annotate`, a second button draws on it first : an arrow, a text, or an area to hide.
  `crop={ { presentation : 'modal' } }` opens it in a smaller dialog. The shape of `crop` (`aspect`, `round`) is only
  imposed on it with `required`. The whole
  screen is left out of the choice in Chrome and Edge ; elsewhere a reader may share it without meaning to.
  `screenCapture={ { wholeScreen : true } }` proposes it.
- No button when the browser cannot do it (Android), when `accept` refuses a JPEG, nor on a touch screen :
  Safari has it since iOS 27, `always` shows it there.

It needs HTTPS. 🚨 In Chrome and Edge, a `Permissions-Policy` with `display-capture=()` forbids it : write
`display-capture=(self)`, or leave it out. With a Content Security Policy, the picture needs `blob:` in `img-src`.

For a screen of your own, `hooks/useScreenCapture` gives `{ capture , capturing , error , supported }` :
`await capture( event )` is a JPEG `File`, or `null` when the reader refused. Show it before it is sent.
Out of a component, `helpers/media/canCaptureScreen()` says `true` or `false`, and asks nothing.

### Folders

**A folder dropped is refused, with a sentence** : in the list a browser gives, nothing tells it from
a file, and its upload would fail. `folders` (off) takes its files instead, those of its own folders
included, and adds a button to choose one. Each file keeps where it was : `path : 'Harbour/2026/boat.jpg'`.

- The hidden files of the system are passed over : `.DS_Store`, `Thumbs.db`, whatever is in `.git`.
- 1000 files at most, or `maxFiles` when it is more ; past that, the zone says that it stopped.
- An empty folder and a file that cannot be read are said too, in `onReject` as well.
- On a phone, choosing a folder asks for Chrome 132 on Android and iOS 18.4 on an iPhone.

`useFileDrop` has the same `folders`. The files come with their paths, a little later than the drop
(`reading` meanwhile), and what was not taken goes to `onReject` :

```jsx
const { dropProps , reading } = useFileDrop(
{
    folders  : true ,
    onDrop   : ( files , { paths } ) => queue.add( files.map( file => ( { file , path : paths.get( file ) } ) ) ) ,
    onReject : rejections => console.log( rejections ) ,
} ) ;
```

`useUploadQueue` keeps the path in `item.path`, for `send` to give it to the server.

🚨 **A path comes from the reader's device** : a server never writes a file at that place as it is.

The checks are pure functions, usable without the component : `helpers/files/matchAccept`,
`checkFiles` with its reasons (`FILE_REFUSALS`), and `formatFileSize` — `7,2 Mo`, `7.2 MB`.

## Before a file is sent

A server often has nothing to open a video with. The browser has : `readMediaInfo` reads what it
can of a file, on the device, to join it to the upload.

```js
const { duration , height , peaks , playable , poster , width } = await readMediaInfo( file ) ;
```

| File | What is read |
|---|---|
| An image | `width`, `height` |
| A video | `duration`, `width`, `height`, `poster` |
| A sound | `duration`, `peaks` — the waveform, up to 30 minutes of sound (`peaksMaxDuration`) |
| A PDF | `pages`, `poster` — its first page. Give the reader : `{ pdf : readPdfInfo }` |

- **What cannot be read is left out**, and nothing is thrown : only `signal` rejects. A video that
  does not answer is given up after 15 seconds.
- **`playable : false`** : this browser cannot show the video or play the sound. Another may.
- **`kind : 'audio'`** : a WebM or an Ogg named as a video, that holds no image. A voice recorded by a browser is one.
- `poster` is a JPEG `File`, 1280 px at most, taken at one second — farther while the image is
  black — or at `posterTime`.
- `read : [ 'duration' , 'poster' ]` asks for less. An address does in place of a file ; the one of
  another server has to allow this page (CORS).

🚨 **A server decides nothing with these facts.** They come from the reader's device, as anything a
form sends.

`helpers/pdf/readPdfInfo` needs `react-pdf`, which is why it is given and not imported. When the first page
cannot be drawn, `pages` is still there, without `poster`.

### In the queue

```jsx
import filesViewer   from 'oihana-next-ui/components/media/preview/filesViewer'
import readMediaInfo from 'oihana-next-ui/helpers/media/readMediaInfo'

const queue = useUploadQueue(
{
    prepare : readMediaInfo ,
    send    : ( { file , info } , options ) => upload( file , info , options ) ,
} ) ;

<UploadQueue preview={ filesViewer } queue={ queue } />
```

`prepare` (off) reads each file before it is sent, one at a time : it is `preparing`, then `ready`,
or it leaves if `start()` was called meanwhile. The result is `item.info` ; a failure leaves it
empty and stops nothing, and `retry` does not read the file again. The list shows the image in
place of the icon, and the length after the weight. `FileDropzone` takes `prepare` too, for a
screen without a queue : `onChange` then gives `{ file , info }`, once every file is read.

`preview` (off), on both, opens a file in the viewer when its line is pressed, the others beside it
as an album. **Nothing is sent for that.** The viewer is only loaded at the first press ; it is given
rather than built in because it brings the PDF reader, and `react-pdf` with it.
`helpers/files/fileItem` makes the item of a `MediaViewer` from a file, for a list of your own.

With a Content Security Policy, a file of the device needs `blob:` in `img-src` and `media-src`.

### Captions

A browser only reads WebVTT. `helpers/players/toVttFile` turns an `.srt` into a `.vtt` file ready to
be sent, and gives `null` when it holds no caption ; `srtToVtt` does it from a text. Bold, italic and
underline stay, colours and places do not.

## Choosing an image of a video

`VideoFramePicker` proposes a few images spread over the video, and a slider for any other instant.
What is seen is what is given : a JPEG `File`, 1280 px at most (`size`), whole, named after the video.

```jsx
import VideoFramePicker , { VIDEO_FRAME_STATUS } from 'oihana-next-ui/components/media/VideoFramePicker'

const [ cover  , setCover  ] = useState( null ) ;
const [ status , setStatus ] = useState( VIDEO_FRAME_STATUS.LOADING ) ;

<VideoFramePicker
    file     = { video }        // or src
    onChange = { setCover }     // { file , time , width , height }
    onStatus = { setStatus }
/>

<Button disabled={ !cover || status !== VIDEO_FRAME_STATUS.READY } onClick={ save }>Save</Button>
```

- **Nothing is chosen at first**, and `onChange` only speaks for a choice of the reader. `defaultValue={ { time } }`
  opens again at an instant, shown as chosen, without a call.
- 🚨 **Wait for `ready` before keeping the choice.** Between the slider let go and the file, there is a moment :
  `capturing` lasts from the first move until `onChange` has given the new image. A « Save » button that does
  not wait keeps the image of before.
- `unreadable` : a format this browser does not know, an address that fails, or 15 seconds without an answer
  (`timeout`). The component says it in a sentence ; offer another way beside it.
- **On a phone**, a video of its own camera is slow to move. It then waits for the finger to rest, and the nearest
  of the proposed images stands in its place meanwhile. A video whose decoder stops is opened again at the same
  instant, once. Several of these components in a page at once are several videos open : show one at a time.
- An image that is almost black is not proposed, unless they all are. The slider still goes there.
- The video is opened twice, for the slider not to wait for the images : from an address, a part of it is
  fetched twice. `count={ 0 }` leaves the slider alone, and one opening.
- An address has to be served in pieces (`Range`) ; the one of another site has to allow this page (CORS). The
  cookies of the same site are sent.

Without a screen, `readVideoFrames` opens the video once and gives the images as they come :

```js
import readVideoFrames from 'oihana-next-ui/helpers/media/readVideoFrames'

await readVideoFrames( video , { count : 6 , onFrame : ( { dark , file , time } ) => add( file , time ) , signal } ) ;
```

`times` gives the instants in place of `count`, and `size` their largest side, 320 px by default. It rejects for a
video that cannot be read, where `readMediaInfo` leaves out what it cannot say.

## Cropping an image

`ImageCropper` keeps a part of an image, turned and mirrored if needed, **as a new file : the original is not
touched**. `ImageCropperModal` is the same in a dialog, with its buttons.

```jsx
import ImageCropperModal from 'oihana-next-ui/components/media/ImageCropperModal'

const { modalRef , open } = useModal() ;

<ImageCropperModal
    file   = { avatar }
    onCrop = { ( { file } ) => setAvatar( file ) }
    ref    = { modalRef }
    resize = { { maxSize : 512 } }
    round
/>
```

- **The frame moves, the image does not** : what is taken away is always seen.
- `aspect` imposes the proportions (`1`, `16 / 9`), `aspects` gives a list to choose from in the bar :
  `[ { label : 'Free' } , { label : '1:1' , value : 1 } ]`.
- `round` shows a round frame, for an avatar. The file stays square, the screen rounds it.
- `minWidth` and `minHeight`, in pixels of the image, keep the result from being too small.
- `file`, or `src` for an address : the server of another site has to allow the page (CORS).
- **Without dragging** : the arrows move the frame or the corner that has the focus, faster with Shift, and a
  button of the bar opens four fields, in pixels.

In a page, the button is yours : `await ref.current.crop()` gives what `onCrop` gets.

| | |
|---|---|
| `file` | The new file. A PNG and a WebP stay what they are, anything else is a JPEG |
| `crop` | `{ x , y , width , height }`, in the pixels of the image **once turned** |
| `rotation`, `flip` | `0`, `90`, `180` or `270` clockwise ; mirrored, after the turn |
| `width`, `height` | The size of the file, smaller than `crop` with `resize` |

Keep `crop`, `rotation` and `flip` beside the original to open the same frame again with `defaultValue`, or
for a server to crop by itself.

- The size is the one of the original, never enlarged, and never above 16.7 million pixels : an iPhone that is
  not up to date writes nothing past it.
- **The metadata goes**, the position included. 🚨 When nothing was changed, the original is given as it was,
  with its metadata : use `resizeImage` to take them out in any case.
- An animated GIF and an SVG are refused with a sentence.

### Before it is sent

`FileDropzone`, `PhotoCapture` and `UploadQueue` take `crop` (off) : each image has a button to crop it, and
the new file takes its place. `true`, or the props of the dialog :

```jsx
<FileDropzone accept="image/*" crop={ { aspect : 4 / 3 } } onChange={ setPhotos } />

// An avatar : the dialog opens as soon as the image is chosen
<FileDropzone accept="image/*" crop={ { required : true , round : true } } maxFiles={ 1 } onChange={ setAvatar } />
```

- **`required`** : giving up does not take the image. Several images come one after the other. For the files
  of a queue, set it on the zone that feeds it.
- **An image cropped again opens from the original**, with its frame, as long as the page is there.
- The rules of `FileDropzone` are checked on the file chosen, then on the file cropped : its dimensions as
  cropped, its weight as it will be sent. `minWidth` and `minHeight` hold the frame too.
- **In a queue, only before the file is asked to leave.** `queue.replace( id , file )` does it from your own
  code, and answers `false` when it was too late.

`helpers/images/cropImage( file , { crop , rotation , flip , maxSize , quality , type } )` does it without a screen.

## Annotating an image

`ImageAnnotator` shows something on an image : an arrow, a text, a shape, a line drawn by hand, a stamp, or
an area to hide. It gives **a new file : the original is not touched**. `ImageAnnotatorModal` is the same in a dialog
that covers the window, with its buttons.

```jsx
import ImageAnnotatorModal from 'oihana-next-ui/components/media/ImageAnnotatorModal'

const { modalRef , open } = useModal() ;

<ImageAnnotatorModal
    file   = { capture }
    onSave = { ( { file } ) => setCapture( file ) }
    ref    = { modalRef }
    resize = { { maxSize : 2000 } }
/>
```

- **The first tool takes what is drawn** : moved, pulled by its points, given another colour, removed. A second
  press on a text types in it again. Every step can be undone.
- **Zoom** : it opens on the whole image. ⌘ or Ctrl with the wheel, or a pinch, zooms where the pointer is ; a press
  on the percentage gives the real size. On a phone, one finger draws and two zoom. The file does not change.
- **The shapes** are a rectangle, a circle and a line, drawn as a contour or filled. Shift makes a square, a true
  circle, a straight line. A shape that is selected can become another.
- **The pen and the highlighter** draw by hand, and Shift makes the line straight. The highlighter goes
  under the rest, and starts in yellow whatever `defaultColor` is, unless `colors` has none.
- **A stamp** is put by a press ; a drag turns its point. It says ✓, ✕, ?, ! or a number : 1, 2, 3, one after the
  other, and a number that was removed is given again.
- `tools` chooses the tools and their order, among `'arrow'`, `'text'`, `'shape'`, `'pen'`, `'marker'`, `'stamp'` and
  `'hide'` ; `shapes` the shapes, among `'rectangle'`, `'ellipse'` and `'line'` ; `stamps` the stamps, among
  `'check'`, `'cross'`, `'question'`, `'exclamation'` and `'number'` ; `defaultTool`,
  `defaultColor` and `defaultSize` (`'thin'`, `'medium'`, `'thick'`) what it opens with.
- `colors` replaces the seven colours : `[ { label : 'Purple' , value : '#7c3aed' } ]`. The outline around a drawing
  is white, or dark around a light colour : it reads on any image.
- `file`, or `src` for an address : the server of another site has to allow the page (CORS).
- Once something is drawn, Escape and a press beside the dialog do not close it. « Cancel » and the cross do.

In a page, give it a height, 28rem at least, and the button is yours : `await ref.current.save()` gives what `onSave`
gets.

| | |
|---|---|
| `file` | The new file. A PNG and a WebP stay what they are, anything else is a JPEG |
| `annotations` | What was drawn, as plain data in pixels of the image |
| `width`, `height` | The size of the file, smaller with `resize` |

Keep `annotations` beside the original to open them again with `defaultValue`.
`helpers/images/annotateImage( file , annotations , { maxSize , quality , type } )` draws them without a screen.

### In the drop zone

`FileDropzone` takes `annotate` (off) : each image of its list has a button to draw on it, and the new file takes its
place. `true`, or the props of the dialog :

```jsx
<FileDropzone accept="image/*" annotate={ { tools : [ 'arrow' , 'hide' ] } } onChange={ setImages } />
```

An image annotated again opens with what was drawn, as long as the zone is there. Cropped after that, it is drawn for
good.

### Hiding something

The pixels under `'hide'` are written over in the file. The squares are drawn at random between two tones
taken around the area : a usual mosaic can sometimes be read again, not this one. `defaultLook="plain"` starts with one plain colour.

🚨 `annotations` with the original shows it again. **For something private, keep the file only**, and not the original.
And with nothing drawn, `file` is the original as it was, with its metadata.

### With the keyboard

| | |
|---|---|
| `V` `A` `T` `M` | Select, arrow, text, hide |
| `P` `H` `S` | Pen, highlighter, stamp |
| `R` `O` `L` | Rectangle, circle, line |
| `Enter` on the image | Puts the chosen tool in the middle |
| `Tab` | From an annotation to its points, then to the next one |
| The arrows | Move the annotation or the point, faster with Shift. They turn a stamp by its point |
| `Delete` | Removes the annotation |
| `⌘Z` `⇧⌘Z`, `Ctrl+Z` `Ctrl+Y` | Undo, redo |
| `+` `−` `0` `1` | Zoom in, zoom out, the whole image, the real size |

## In a form

`PhotoCapture` and `FileDropzone` both take `name` : the files they hold — the **shrunk** ones —
are then sent by a plain `<form>`, through a hidden file input filled with `DataTransfer`. No
JavaScript upload is needed for a classic form.

Both give each file a preview `url` that lives as long as the component : it is released when the
file is removed and on unmount. Keep the `file`, not the `url`.

## Seeing it run

`/components/fileInput`, `/components/dropzone`, `/components/photo` and `/components/sounds` in the demo app — the
photo page compares an original and its shrunk copy, EXIF present then gone, and the drop zone page
reads its own examples before sending them. In the scenarios,
the CRM's customer sheet takes documents, and the receiving and picking screens take photos.
