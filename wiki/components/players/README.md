# Players

Playing a video or a sound. **The engine is the browser's own tag** : `<video>` and `<audio>` decode,
buffer, read a file by pieces and draw the captions. The library adds what a tag does not have, a
state to draw from and actions that behave the same everywhere. Nothing to install.

| | |
|---|---|
| `components/players/VideoPlayer` | a video in the page, with its controls |
| `components/players/VideoPlayerModal` | the same in a dialog, a panel or over the whole window |
| `components/players/AudioPlayer` | a sound, complete or in one row of a list |
| `components/players/MediaEmbed` | a video or a sound of YouTube, Vimeo, SoundCloud, Dailymotion |
| `components/players/controls` | those controls one by one, to lay them out yourself |
| `hooks/useMediaElement` | the state of a tag and the actions that drive it, for a video as for a sound |
| `helpers/players/createMediaStore` | the same without React, for a tag that lives outside of a component |
| `helpers/players/mediaErrors` | `MEDIA_ERRORS`, the four reasons a tag gives |
| `helpers/fullscreen` | the browser's full screen : `requestFullscreen`, `exitFullscreen`, `canRequestFullscreen`, `getFullscreenElement`, `subscribeFullscreen` |

The texts are under `components.player`, in French and in English.

For a video or a sound among images and PDFs, in one album, see [`MediaViewer`](../media/README.md#looking-at-a-file).

To **receive** files rather than play them — a drop zone, a photo — see [`media`](../media/README.md).

## VideoPlayer

```jsx
import VideoPlayer from 'oihana-next-ui/components/players/VideoPlayer'

<VideoPlayer
    poster = "/films/harbour.jpg"
    src    = "/films/harbour.mp4"
    title  = "The harbour at dawn"
    tracks = { [ { default : true , label : 'English' , src : '/films/harbour.en.vtt' , srcLang : 'en' } ] }
/>
```

| Prop | Default | |
|---|---|---|
| `src` | | an address, or a list of `{ src , type }` : the browser takes the first it can read |
| `title` | | the name of the video, for a screen reader |
| `poster` | | the image before the first play |
| `tracks` | `[]` | the captions, in WebVTT : [an `.srt` is converted](../media/README.md#captions) |
| `controls` | `true` | `false`, or those to take away : `{ rate : false , pictureInPicture : false }` |
| `actions` | | your own buttons ; `controls/MediaButton` has the look of the others |
| `aspectRatio` | `"16/9"` | the room kept before anything is loaded |
| `fit` | `"contain"` | `"cover"` fills the frame and crops |
| `duration` | | in seconds, when you know it : used until the file gives its own |
| `startTime` | | in seconds |
| `resumeKey` | | see [where it was left](#where-it-was-left) |
| `exclusive` | `true` | see [one at a time](#one-at-a-time) |
| `volumeKey` | `"player__volume"` | where the volume is kept on the device ; `null` keeps nothing |
| `ref` | | the actions of the hook, and `element`, the tag |

Everything else goes to the `<video>` : `loop`, `crossOrigin`, `onEnded`…

- **A control that is of no use is not drawn** : no volume slider on an iPhone, no captions button for a
  video that has none.
- **`duration` with `preload="none"`** : the length shows and the time bar works before the first play, and nothing is asked of
  the server. A position chosen then is where it starts. A wrong length is replaced by the one of the file.
- **The time bar jumps when it is let go**, not while it is dragged : each jump asks the server for
  another piece of the file.
- **Captions are drawn by the browser**, so they are in Apple's full screen too. They are lifted while the
  controls are shown, except those whose file asks for a place. A file on another domain needs `crossOrigin`.
- **`actions` are offered again when the video cannot be played** : a download is then the way out.

### The keyboard

Once the player has the focus : `Space` or `K` plays, `←` `→` skip 5 seconds, `J` `L` 10, `↑` `↓` set the
volume, `M` the sound, `F` the full screen, `C` the captions, `0` to `9` go to that tenth, `Home` and `End` to
the ends. `Space` on a button presses that button ; in a menu and on the volume slider the arrows stay
there ; with Ctrl, Alt or ⌘ the key is the browser's.

### With a finger

A tap shows or hides the controls, at once. Two taps on the left or the right third of the image go back or
forward 10 seconds, and each one more adds 10.

## In a dialog

```jsx
const { modalRef , open } = useModal() ;

<Button onClick={ open }>Watch the film</Button>

<VideoPlayerModal ref={ modalRef } presentation="panel" src="/films/harbour.mp4" title="The harbour at dawn" />
```

`presentation` : `modal` (default), `panel` or `fullscreen`. Every prop of `VideoPlayer` goes through ;
`playerRef` is the handle of the player, `null` while the dialog is closed.

- **Nothing is loaded before it opens**, and the video stops when it closes.
- **`fullscreen` covers the window without the browser's full screen** : on an iPhone, it is how to keep the
  controls of the player.
- **`autoPlay`** starts at once where the browser allows a sound ; elsewhere the play button waits.

## Behind a page

```jsx
<header className="relative grid h-96 place-items-center">
    <VideoPlayer background poster="/films/harbour.jpg" src="/films/harbour.mp4" />
    <h1 className="relative text-white">The harbour</h1>
</header>
```

The parent is `relative`, and so is what goes over the image. It is silent and starts again at the end ; when
the reader asked for less motion, it stays on its poster.

**The button to pause is not a decoration.** An image that moves by itself for more than five seconds has to
have one (WCAG 2.2.2, level A). With `controls={ false }`, give your own, through `ref`.

## AudioPlayer

```jsx
import AudioPlayer from 'oihana-next-ui/components/players/AudioPlayer'

<AudioPlayer artwork="/sounds/harbour.jpg" description="Field recording" src="/sounds/harbour.mp3" title="Harbour at dawn" />

<AudioPlayer compact duration={ 33 } src="/sounds/harbour.mp3" title="Harbour at dawn" />
```

`src`, `controls`, `actions`, `rates`, `startTime`, `resumeKey`, `exclusive`, `volumeKey` and `ref` are those of `VideoPlayer`, and so is the
keyboard, without `F` nor `C`.

| Prop | Default | |
|---|---|---|
| `title` | | shown and read aloud ; in `compact`, read aloud only : the list shows it |
| `description`, `artwork` | | a line under the title, and the address of an image. Not in `compact` |
| `compact` | `false` | one row : the play button, the time bar, the time |
| `duration` | | in seconds, when you know it : used until the file gives its own |
| `preload` | `"metadata"`, `"none"` in `compact` | |

- **A list asks nothing of the server** before a sound is played. It also matters when the server writes down who opened a
  file : a sound loaded in advance would count as opened. Do not set `preload` back in a list.
- **In `compact`, no key is taken** from the list : the button and the time bar answer when they have the focus.
- **The volume is kept muted too.** A row has no volume of its own, so a button to unmute appears when the sound is off.

### The waveform

```jsx
<AudioPlayer peaks={ sound.peaks } src={ sound.url } title={ sound.name } />

<AudioPlayer src={ sound.url } title={ sound.name } waveform />
```

Bars in place of the time bar, high where the sound is loud : the silences show, and a click goes there. `peaks` is a list of
numbers from 0 to 1, as many as you like : the player draws as many bars as it has room for. 200 are enough.

- **`waveform` downloads the whole file**, on top of what the player loads, to work the bars out. It waits for the first play and
  leaves alone a sound of more than ten minutes, or of `maxDuration` seconds : `waveform={ { maxDuration : 1200 } }`.
- **For long sounds and for lists, keep the values with the file.** `helpers/audio/readPeaks( file )` gives them in the browser,
  before the file is sent, or have the server work them out.
- **On another server, the file has to allow the page** (CORS), which playing it does not ask for. Otherwise the time bar stays.
- Where the server writes down who opened a file, `waveform` counts as a second opening.

## From another site

```jsx
import MediaEmbed from 'oihana-next-ui/components/players/MediaEmbed'

<MediaEmbed poster="/films/harbour.jpg" title="The harbour at dawn" url="https://youtu.be/aqz-KE-bpKQ" />
```

**Nothing is asked of the service before the reader presses Play** : no script, no image, no connection. Its player then takes
the same place and starts. No dependency, no script of theirs in your page : a frame.

`url` is the page as people share it, or the address of the player. It is read, never copied into the frame
(`helpers/players/readEmbed`). An address no service knows is a plain link.

| Service | What is read |
|---|---|
| YouTube | videos, Shorts, lives, lists, `t=1m30s` ; played by `youtube-nocookie.com` |
| Vimeo | videos, unlisted ones included, channels, groups, showcases ; asked not to follow the reader (`dnt`) |
| SoundCloud | tracks and sets ; not the short addresses of `on.soundcloud.com` |
| Dailymotion | videos, **with the number of a player** |

⚠️ **Dailymotion refuses a frame without the number of a player**, made in a Dailymotion Studio account. An address copied from the
Studio has it. For the page of a video, give yours :

```jsx
import { DAILYMOTION , EMBED_SERVICES } from 'oihana-next-ui/helpers/players/embedServices'

const SERVICES = [ ...EMBED_SERVICES , { ...DAILYMOTION , player : 'x1abc' } ] ;

<MediaEmbed services={ SERVICES } url="https://www.dailymotion.com/video/x7tgad0" />
```

`services` is the whole list : fewer of them, or one of your own, whose shape is `EmbedService` in the same file. There, the
address of the frame has to be on the `origin` it declares.

### What the reader agrees to

These players store trackers, and the law of many countries wants the reader to agree first. `youtube-nocookie.com` and `dnt`
lower what is followed ; they do not take the place of an agreement.

| `consent` | |
|---|---|
| left out | a sentence says it under the image, with a link to the privacy policy ; pressing Play agrees, for this player only |
| `true` | no sentence : the reader agreed in the banner of the site |
| `false` | no player, only the link to the page of the service |

It may be a function : `consent={ service => accepted.includes( service ) }`. `onConsent( service )` tells that the reader has
agreed : nothing is kept by the component. **The sentence is yours to check** : `components.embed` in the locale.

### What to know

- **`poster` is your image.** The one of YouTube would already tell Google who opens the page.
- **A video taken away, or not allowed elsewhere**, says so in its frame, and the page cannot know. The link to the site stays under it.
- **Leaving it stops it.** Starting another player puts the image back, and the position is lost.
- **On a phone**, the browser may ask for a second press.
- **`Referrer-Policy`** : YouTube refuses to play (« error 153 ») for a page that hides its address. The frame asks for
  `strict-origin-when-cross-origin` by itself, whatever the page says.

## One at a time

Starting a player pauses the one that plays, video or sound, in the page. It counts from wherever it starts : Apple's full
screen, the picture in picture, the keys of a keyboard. The one paused keeps its position.

`exclusive={ false }` takes a player out of it, both ways. A `background` video never counts. With the hook, ask for it :

```jsx
const media = useMediaElement( audioRef , { exclusive : true } ) ;
```

## Where it was left

```jsx
<VideoPlayer resumeKey={ `${ account.id }/${ film.id }` } src={ film.url } title={ film.name } />
```

`resumeKey` names the file. The player is placed where the file was left on this device, and waits for the reader to start it.

- **Put the account in the name** when several people share a device : otherwise one starts where another left.
- **Name the file, not its address** : a signed address changes each time, and the position would be lost.
- Nothing is kept in the first ten seconds nor in the last ten, nor for a file that was opened and not played. The fifty last
  files are kept.
- `startTime` comes first : a link to a precise moment leads there.

`helpers/players/readPosition( key )` gives the position, to write it in a list, and `writePosition( key , null )` forgets it.
Everything is under one key of the local storage, `PLAYER_POSITIONS_KEY` : an application that clears its storage when the
reader signs out clears it too.

## Laying out the controls yourself

Each one takes `media`, what the hook returns, and needs nothing else.

```jsx
const media = useMediaElement( videoRef ) ;

<MediaPlayButton media={ media } />
<MediaTimeSlider className="flex-1" media={ media } />
```

They take the colour of the text around them : white on an image, the theme's in the page. `MediaVolume` hides
its slider in a narrow place : put it in a `@container`. Its knob has the background of the theme ; where your text
does not follow the theme, `--player-thumb` gives the knob a colour that shows on it.

The time bar has its keys by itself. For those of a whole player, `helpers/players/handlePlayerKey` :

```jsx
<div onKeyDown={ event => handlePlayerKey( event , media ) } tabIndex={ 0 }>…</div>
```

## Drawing a player

```jsx
import { useRef } from 'react'

import useMediaElement from 'oihana-next-ui/hooks/useMediaElement'

const Player = ( { src } ) =>
{
    const frameRef = useRef( null ) ;
    const videoRef = useRef( null ) ;

    const media = useMediaElement( videoRef , { container : frameRef } ) ;

    return (
        <div ref={ frameRef }>
            <video ref={ videoRef } src={ src } playsInline preload="metadata" />

            <button type="button" onClick={ media.toggle }>{ media.paused ? 'Play' : 'Pause' }</button>

            { media.canFullscreen && (
                <button type="button" onClick={ media.toggleFullscreen }>Full screen</button>
            )}
        </div>
    ) ;
} ;
```

- **`container` is what goes fullscreen** : the video *and* its controls. Without it, the tag goes alone.
- **`playsInline`** : without it, an iPhone opens its own full-screen player at the first play.
- **`preload="metadata"`** : enough for the duration and the first image. `none` for a list of sounds.
- **Offer only what works here** : `canFullscreen`, `canPictureInPicture`, `canSetVolume`. All three
  are `false` in the page the server sends, then the browser answers.

The tag tells its state, its events only say when to read it again. So what happened before React
arrived — a page rendered by the server starts loading at once — is not lost, and the state cannot
disagree with what is playing.

The component that calls the hook renders several times a second while it plays. Call it in the
player, not in the page around it.

## 🚨 What an error does not say

| `media.error.code` | |
|---|---|
| `network` | the connection was lost **while playing** : `media.retry()` comes back to the same place |
| `decode` | the file is damaged, or this browser cannot draw it |
| `aborted` | the loading was interrupted |
| `unsupported` | the file could not be opened |

`unsupported` covers a format the browser cannot read **and** a missing file, a session that ended,
a network down from the start : the tag gives one code for all of them. Do not blame the format in
your message. To know, ask the server for the first bytes yourself when the error comes. `detail`
carries the browser's own words, for a log and not for a reader.

`media.blocked` is not an error : the browser refused to start without a gesture, as it does for
a sound. Show the play button.

## The iPhone

- **Full screen is Apple's.** Only the `<video>` tag goes fullscreen, with Apple's controls instead of
  yours. `toggleFullscreen` does it by itself, once the duration is known. An iPad takes your frame.
- **The volume belongs to the buttons of the device** : a script cannot set it, on an iPad either.
  `canSetVolume` is `false` ; keep the mute button and hide the slider.

## Serving the files

- **By pieces.** The server has to answer a `Range` request with `206 Partial Content`. Safari does
  not play a video without it, and no browser can jump forward in one. A relay in between has to pass
  on `Range` and `If-Range`, and the `206` with its `Content-Range`.
- **In a format every browser reads** : MP4 in H.264 with AAC sound. A `.mov` recorded by a phone is
  often in HEVC, which many browsers do not play.

### Content Security Policy

| Source | `media-src` |
|---|---|
| Files of your own origin | nothing to add : it falls back on `default-src 'self'` |
| Another domain | that domain |
| A file chosen on the device, shown or read before it is sent | `blob:`, and in `img-src` for its image |

A player of another site needs its origin in `frame-src` : `EMBED_ORIGINS` in `helpers/players/embedServices` has them by service.
Only open it for those you use.

### The service worker

A cache is no place for a video : it is heavy, and a `206` cannot be kept at all. The caching worker of
the library leaves the requests of `<video>` and `<audio>` to the network ; if you write your own, let
`request.destination` `video` and `audio` through.

Two things it does keep : a **poster**, which is an image, and a file **opened alone in a tab**, which is a
page to it. For private files, name their path in
[`pwa.excludedPaths`](../../offline/README.md) : it then keeps neither.

## Testing

`helpers/players` runs without a browser : the tests drive a fake tag, event by event
(`tests/support/media.js`).
