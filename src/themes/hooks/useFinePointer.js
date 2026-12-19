'use client' ;

import { useMedia } from 'react-use' ;

/**
 * The media query of a screen driven by a mouse or a trackpad.
 * @type {string}
 */
const FINE_POINTER_QUERY = '(pointer: fine)' ;

/**
 * Tells whether the main pointer of the screen is a fine one — a mouse, a
 * trackpad — and follows it when it changes (a tablet given a mouse).
 *
 * What it is for : a gesture of the mouse that a finger must not get. An
 * element `draggable` on a touch screen gets the browser's own drag on a long
 * press, which fights a long press of the page's own (a selection, a menu) ;
 * make it draggable on a fine pointer only.
 *
 * `false` on the server and at hydration, then the browser's answer : no
 * mismatch.
 *
 * @module themes/hooks/useFinePointer
 *
 * @returns {boolean}
 *
 * @example
 * ```jsx
 * const fine = useFinePointer() ;
 * <li draggable={ fine || undefined } onDragStart={ start }>…</li>
 * ```
 */
const useFinePointer = () => useMedia( FINE_POINTER_QUERY , false ) ;

export default useFinePointer ;
