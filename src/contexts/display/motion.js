/**
 * The movements of the page a reader may stop.
 *
 * @module contexts/display/motion
 */

/**
 * What is kept, and written on the page, for a reader who wants less of them.
 * @type {string}
 */
export const LESS_MOTION = 'less' ;

/**
 * Where the page says it.
 * @type {string}
 */
export const MOTION_ATTRIBUTE = 'data-display-motion' ;

/**
 * Whether what the device keeps asks for less motion.
 *
 * @param {*} stored
 * @returns {boolean}
 */
export const isLessMotion = stored => stored?.motion === LESS_MOTION ;
