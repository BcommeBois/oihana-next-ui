import { isRefused }         from './refuse' ;
import { createOutboxError } from './schema' ;

/**
 * How browsers say that a request never left, or never came back. A `TypeError`
 * alone proves nothing : a mistake in the code is one too.
 * @type {RegExp}
 */
const FETCH_FAILURE = /failed to fetch|fetch failed|load failed|networkerror/i ;

const BAD_REQUEST = 400 ;

/**
 * The transport of an outbox whose application calls its API from Server
 * Actions, never from the browser.
 *
 * The ids of the actions change with every build, so the queue keeps a `kind`,
 * and the action is found here, when the item leaves. It is called with the id
 * of the item — its idempotency key —, its payload, and the results of the items
 * it depends on.
 *
 * A refusal has to be **returned** with {@link module:offline/outbox/refuse}. An
 * error thrown by an action comes without its status : it is tried again later.
 *
 * Files are better sent by a Route Handler, with `httpTransport`.
 *
 * @module offline/outbox/actionTransport
 *
 * @param {Object<string, ( id : string , payload : * , refs : Object ) => Promise<*>>} actions - The actions, by kind.
 * @returns {Function} `( item , refs ) => Promise<result>`, the `send` of `OutboxProvider`. A kind with no action is refused, as `unknown_kind`.
 *
 * @example
 * ```jsx
 * import { addQuoteLine , createQuote } from './actions' ;
 *
 * const send = actionTransport( { line : addQuoteLine , quote : createQuote } ) ;
 *
 * <OutboxProvider name="my-app" send={ send }>…</OutboxProvider>
 * ```
 */
const actionTransport = actions => async ( item , refs = {} ) =>
{
    const action = Object.hasOwn( actions ?? {} , item.kind ) ? actions[ item.kind ] : null ;

    if ( !action )
    {
        throw createOutboxError( { code : 'unknown_kind' , message : `No action for « ${ item.kind } ».` , status : BAD_REQUEST } ) ;
    }

    let answer ;

    try
    {
        answer = await action( item.id , item.payload , refs ) ;
    }
    catch ( error )
    {
        if ( error instanceof TypeError && FETCH_FAILURE.test( error.message ) )
        {
            throw createOutboxError( { code : 'network' , message : error.message } ) ;
        }

        throw error ;
    }

    if ( isRefused( answer ) )
    {
        const { code , message , retryAfter , status } = answer.refused ;

        throw createOutboxError( { code , message : message ?? undefined , retryAfter , status } ) ;
    }

    return answer ;
} ;

export default actionTransport ;
