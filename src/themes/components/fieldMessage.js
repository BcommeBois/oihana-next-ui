/**
 * The texts around a field : its title, and the line under it, helper text or error.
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

/**
 * The classes of the title of a field. See {@link module:components/labels/FieldTitle}.
 *
 * Not `wrap-anywhere` : in a row that is tight, it lets a title shrink to a letter a line.
 * An icon keeps its size beside a title that wraps, and a single text, alone or
 * beside icons, wraps inside a word longer than the line. A badge goes under the title
 * when its longest word leaves it no room.
 * @type {string}
 */
export const FIELD_TITLE_CLASS = 'label max-w-full whitespace-normal wrap-break-word [&>:is(img,svg)]:shrink-0 [&:not(:has(>:not(img,svg,[data-text]),>[data-text]~[data-text]))>[data-text]]:min-w-0 [&:has(>.badge)]:flex-wrap [&:has(>.badge)>[data-text]]:max-w-max [&:has(>.badge)>[data-text]]:grow [&:has(>.badge)>[data-text]]:basis-0' ;
