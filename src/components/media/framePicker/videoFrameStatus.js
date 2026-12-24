/**
 * Where the choice of an image stands, for `onStatus`.
 *
 * - `loading` : the video opens.
 * - `ready` : an image can be chosen, and `onChange` has told the last one.
 * - `capturing` : another image is being chosen. **What `onChange` gave before is not what
 *   is shown any more** : a « Save » button waits.
 * - `unreadable` : this browser cannot show the video, it could not be fetched, or it took too long.
 *
 * @module components/media/framePicker/videoFrameStatus
 *
 * @type {Readonly<{ CAPTURING : string , LOADING : string , READY : string , UNREADABLE : string }>}
 */
export const VIDEO_FRAME_STATUS = Object.freeze( { CAPTURING : 'capturing' , LOADING : 'loading' , READY : 'ready' , UNREADABLE : 'unreadable' } ) ;
