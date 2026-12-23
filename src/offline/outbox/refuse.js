/**
 * What a Server Action returns when the server refuses, for
 * {@link module:offline/outbox/actionTransport} to read.
 *
 * 🔑 **Returned, never thrown.** Of an error thrown by a Server Action, React
 * sends the browser a `digest` and nothing else : the status and the reason are
 * lost, and the queue takes a refusal for a breakdown it should try again.
 *
 * @module offline/outbox/refuse
 *
 * @param {Object} reason
 * @param {number}  reason.status - The HTTP status : it decides what the queue does.
 * @param {?string} [reason.code] - The stable reason (`unit_already_consumed`…).
 * @param {string}  [reason.message]
 * @param {?number} [reason.retryAfter] - Milliseconds the server asks to wait.
 * @returns {{ refused : { status : number , code : ?string , message : ?string , retryAfter : ?number } }}
 *
 * @example
 * ```js
 * 'use server' ;
 *
 * export const createQuote = async ( id , payload ) =>
 * {
 *     const response = await callApi( '/quotes' , { body : payload.body , headers : { 'Idempotency-Key' : id } } ) ;
 *
 *     return response.ok ? response.json() : refuse( await readError( response ) ) ;
 * } ;
 * ```
 */
const refuse = ( { code = null , message = null , retryAfter = null , status } ) => ( { refused : { code , message , retryAfter , status } } ) ;

/**
 * Whether an answer is a refusal.
 *
 * @param {*} answer
 * @returns {boolean}
 */
export const isRefused = answer => typeof answer?.refused?.status === 'number' ;

export default refuse ;
