import Box from './Box' ;

/**
 * Boxes numbered from 1.
 *
 * @param {number} count
 * @param {string} [className] - Classes of every box.
 * @returns {React.ReactElement[]}
 */
const numberedBoxes = ( count , className ) =>
    Array.from( { length : count } , ( _ , index ) => index + 1 ).map( number => <Box className={ className } key={ number }>{ number }</Box> ) ;

export default numberedBoxes ;
