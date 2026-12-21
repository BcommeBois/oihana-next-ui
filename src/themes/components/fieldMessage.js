/**
 * The line under a field : its helper text, or its error.
 *
 * daisyUI 5's `label` class keeps its text on one line : a sentence longer than
 * its field was cut. `whitespace-normal`, a utility, wins over it and lets the
 * line wrap.
 *
 * @module themes/components/fieldMessage
 */

/**
 * The classes of the error of a field.
 * @type {string}
 */
export const FIELD_ERROR_CLASS = 'label text-xs text-error whitespace-normal' ;

/**
 * The classes of the helper text of a field.
 * @type {string}
 */
export const FIELD_HELPER_CLASS = 'label text-xs text-base-content/70 whitespace-normal' ;
