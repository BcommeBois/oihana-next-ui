'use client' ;

import DualRange   from './DualRange' ;
import SingleRange from './SingleRange' ;

/**
 * Range slider — a single-thumb DaisyUI range with label / helper / error,
 * value display, markers and vertical orientation.
 *
 * Set the **`range`** prop to switch to a **dual-thumb** range (pick a start and
 * an end value) ; it delegates to {@link DualRange}, where `value` /
 * `defaultValue` are `[start, end]` tuples and `onChange` receives a sorted
 * `[start, end]`, horizontal only. `DualRange` can also be imported and used on its own.
 *
 * @param {Object} props
 * @param {boolean} [props.range=false] - Enable the dual-thumb (start + end) mode.
 * @param {Function} [props.onChange] - Change handler. Receives a `number` in single-thumb mode,
 *        and the sorted `[start, end]` tuple in `range` mode — never the DOM event.
 */
const Range = ( { range = false , ...props } ) => range ? <DualRange { ...props } /> : <SingleRange { ...props } /> ;

Range.displayName = 'Range' ;

export default Range ;
