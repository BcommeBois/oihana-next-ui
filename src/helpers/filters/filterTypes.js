/**
 * The kinds of criterion a filter bar knows : what opens under its button, and
 * so the shape of its `value`.
 *
 * @module helpers/filters/filterTypes
 */

/**
 * One option among a searchable list : an id.
 * @type {string}
 */
export const CHOICE = 'choice' ;

/**
 * Several options : a list of ids.
 * @type {string}
 */
export const CHOICES = 'choices' ;

/**
 * The application's own panel : any value.
 * @type {string}
 */
export const CUSTOM = 'custom' ;

/**
 * One option of a short menu : an id.
 * @type {string}
 */
export const MENU = 'menu' ;

/**
 * Two ISO days, each optional : `{ from , to }`.
 * @type {string}
 */
export const PERIOD = 'period' ;

/**
 * Bounds by field : `{ [id] : { min , max } }`.
 * @type {string}
 */
export const RANGE = 'range' ;

/**
 * One record searched on the server : `{ id , label }`.
 * @type {string}
 */
export const REMOTE = 'remote' ;

/**
 * On or off, with no panel : a boolean.
 * @type {string}
 */
export const TOGGLE = 'toggle' ;
