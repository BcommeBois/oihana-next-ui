import { Atkinson_Hyperlegible_Next } from 'next/font/google'

/**
 * A font made to tell apart the letters that look alike, `I`, `l` and `1`. For `display.font`.
 * Loaded by the browser only once a text uses it.
 */
const atkinsonHyperlegible = Atkinson_Hyperlegible_Next
({
    display  : 'swap' ,
    preload  : false ,
    subsets  : [ 'latin' ] ,
    variable : '--font-atkinson-hyperlegible' ,
}) ;

export default atkinsonHyperlegible ;
