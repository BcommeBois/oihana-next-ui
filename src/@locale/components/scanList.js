/**
 * Default labels of `components/lists/ScanList`.
 *
 * The two counts over the list, by plural form : `codes` for the lines, `readings`
 * for the scans. A `total` takes their place : one sentence, with `{0}` and `{1}`.
 */
const scanList =
{
    fr :
    {
        codes     : { one : '{0} code' , other : '{0} codes' } ,
        decrement : 'Un de moins' ,
        empty     : 'Rien de scanné pour l’instant.' ,
        readings  : { one : '{0} lecture' , other : '{0} lectures' } ,
        remove    : 'Retirer' ,
    } ,
    en :
    {
        codes     : { one : '{0} code' , other : '{0} codes' } ,
        decrement : 'One less' ,
        empty     : 'Nothing scanned yet.' ,
        readings  : { one : '{0} reading' , other : '{0} readings' } ,
        remove    : 'Remove' ,
    } ,
} ;

export default scanList ;
