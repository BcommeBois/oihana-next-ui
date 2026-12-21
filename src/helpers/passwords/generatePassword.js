/**
 * The letters and digits of a generated password : without those that read as
 * another (`0 O o`, `1 I l`, `5 S s`), since it may be read aloud or copied by hand.
 *
 * @type {string}
 */
export const READABLE_ALPHABET = 'ABCDEFGHJKLMNPQRTUVWXYZabcdefghijkmnpqrtuvwxyz2346789' ;

/**
 * How many values a byte takes : no alphabet may be longer.
 * @type {number}
 */
const BYTE_VALUES = 256 ;

/**
 * How many bytes are drawn at once.
 * @type {number}
 */
const DRAW = 64 ;

/**
 * Makes a password that is easy to dictate : `K7mR-p4Wx-T9hd`.
 *
 * Every character is drawn by the platform's own generator, each with the same
 * chance : a byte beyond the last whole multiple of the alphabet is drawn again,
 * never folded back. The default — twelve characters among fifty-two — is worth
 * about 68 bits.
 *
 * It is made to be handed over (a shared link, a first sign-in), not to satisfy
 * a policy : nothing guarantees a digit or a capital in it.
 *
 * @module helpers/passwords/generatePassword
 *
 * @param {Object} [options]
 * @param {string} [options.alphabet=READABLE_ALPHABET] - The characters drawn from, 2 to 256 of them.
 * @param {number} [options.groups=3]      - How many groups.
 * @param {number} [options.length=4]      - How many characters in each group.
 * @param {string} [options.separator='-'] - What stands between two groups.
 * @returns {string}
 * @throws {RangeError} When the alphabet, `groups` or `length` cannot make a password.
 *
 * @example
 * ```js
 * generatePassword() ;                                // 'K7mR-p4Wx-T9hd'
 * generatePassword( { groups : 1 , length : 20 } ) ;  // 'tR8wKq3mZx7HnBv4Jd9c'
 * ```
 */
const generatePassword = ( { alphabet = READABLE_ALPHABET , groups = 3 , length = 4 , separator = '-' } = {} ) =>
{
    if ( typeof alphabet !== 'string' || alphabet.length < 2 || alphabet.length > BYTE_VALUES )
    {
        throw new RangeError( `generatePassword : the alphabet must hold 2 to ${ BYTE_VALUES } characters.` ) ;
    }

    if ( !Number.isInteger( groups ) || !Number.isInteger( length ) || groups < 1 || length < 1 )
    {
        throw new RangeError( 'generatePassword : `groups` and `length` must be whole numbers from 1.' ) ;
    }

    const limit = BYTE_VALUES - ( BYTE_VALUES % alphabet.length ) ;
    const total = groups * length ;

    let drawn = '' ;

    while ( drawn.length < total )
    {
        for ( const byte of crypto.getRandomValues( new Uint8Array( DRAW ) ) )
        {
            if ( byte < limit && drawn.length < total )
            {
                drawn += alphabet[ byte % alphabet.length ] ;
            }
        }
    }

    return Array.from( { length : groups } , ( _ , index ) => drawn.slice( index * length , ( index + 1 ) * length ) ).join( separator ) ;
} ;

export default generatePassword ;
