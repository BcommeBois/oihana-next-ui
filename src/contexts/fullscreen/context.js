'use client' ;

import { createContext } from 'react' ;

/**
 * @typedef {Object} FullscreenContextValue
 * @property {boolean} canLockEscape - Whether the browser can hand the Escape key to the page in full screen.
 * @property {boolean} escapeLocked - Whether it does, right now.
 * @property {boolean} isFullscreen - Whether fullscreen mode is active.
 * @property {boolean} lockEscape - The setting : what the reader chose on this device, the prop of the provider otherwise.
 * @property {(lock: boolean) => void} setLockEscape - Changes the setting, and keeps it on the device.
 * @property {() => void} toggleFullscreen - Function to toggle fullscreen mode.
 */

/**
 * React context for fullscreen management.
 */
const FullscreenContext =
(
    createContext( null )
) ;

FullscreenContext.displayName = 'FullscreenContext' ;

export default FullscreenContext ;