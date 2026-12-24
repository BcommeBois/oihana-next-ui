'use client' ;

import { useCallback , useEffect , useRef , useState } from 'react' ;

import InfiniteScroll from '@/components/layouts/InfiniteScroll' ;
import List           from '@/components/lists/List' ;
import ListRow        from '@/components/lists/ListRow' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;

/**
 * Number of items appended on each load.
 * @type {number}
 */
const PAGE_SIZE = 15 ;

/**
 * Total number of items available in the simulated dataset.
 * @type {number}
 */
const TOTAL_ITEMS = 75 ;

/**
 * Simulated network latency, in milliseconds.
 * @type {number}
 */
const LATENCY = 700 ;

/**
 * Simulates a paginated API call returning a slice of items.
 *
 * @param {number} page - Zero-based page index to fetch.
 * @returns {Promise<{ items: Array<{ id: number, page: number }>, hasMore: boolean }>}
 */
const fetchPage = ( page ) => new Promise( resolve =>
{
    setTimeout( () =>
    {
        const start = page * PAGE_SIZE ;
        const end   = Math.min( start + PAGE_SIZE , TOTAL_ITEMS ) ;

        const items = [] ;

        for ( let i = start ; i < end ; i++ )
        {
            items.push
            ({
                id   : i + 1 ,
                page : page + 1 ,
            }) ;
        }

        resolve({ items , hasMore : end < TOTAL_ITEMS }) ;
    }
    , LATENCY ) ;
}) ;

/**
 * Number of messages loaded on each "load older" request.
 * @type {number}
 */
const CHAT_PAGE_SIZE = 8 ;

/**
 * Side of the conversation a speaker sits on.
 */
const START = 'start' ;
const END   = 'end' ;

/**
 * The two people of the conversation. The one at the end is the reader.
 */
const SPEAKERS =
{
    [ START ] : { author : 'Ana' , avatar : 'https://i.pravatar.cc/96?u=chat-ana' , color : '' } ,
    [ END ]   : { author : 'Tom' , avatar : 'https://i.pravatar.cc/96?u=chat-tom' , color : 'chat-bubble-primary' } ,
} ;

/**
 * Who says each line, from the oldest to the newest. The texts come from the locale.
 */
const CONVERSATION =
[
    START , END , START , END , START , END , START ,
    END , START , END , START , END , START , START ,
    END , START , END , START , END , START , END ,
    START , END , START , END , START , END , START ,
]
.map( ( side , index ) => ( { ...SPEAKERS[ side ] , id : index + 1 , side , time : `12:${ String( index ).padStart( 2 , '0' ) }` } ) ) ;

/**
 * A single chat message, rendered with DaisyUI chat bubble classes.
 *
 * @param {Object} props
 * @param {string} props.author - Author name shown in the header.
 * @param {string} props.avatar - Author image URL.
 * @param {string} props.color  - DaisyUI chat-bubble color class.
 * @param {string} props.side   - 'start' or 'end'.
 * @param {string} props.text   - Message body.
 * @param {string} props.time   - Timestamp shown in the header.
 */
const ChatMessage =
({
    author ,
    avatar ,
    color ,
    side ,
    text ,
    time ,
}) =>
(
    <div className={ `chat ${ side === END ? 'chat-end' : 'chat-start' }` }>
        <div className="chat-image avatar">
            <div className="w-10 rounded-full">
                <img alt={ author } src={ avatar } />
            </div>
        </div>
        <div className="chat-header text-xs">
            { author }
            <time className="opacity-50 ml-1">{ time }</time>
        </div>
        <div className={ `chat-bubble ${ color }` }>{ text }</div>
    </div>
) ;

/**
 * Chat panel : a reverse infinite scroll that loads older messages when the
 * user scrolls up. Messages are kept oldest → newest in state and rendered
 * newest-first, as required by `<InfiniteScroll reverse>`.
 *
 * @param {Object} props
 * @param {Object} props.t - The texts.
 */
const ChatPanel = ( { t } ) =>
{
    const [ loaded  , setLoaded  ] = useState( [] ) ;
    const [ loading , setLoading ] = useState( false ) ;
    const [ hasMore , setHasMore ] = useState( true ) ;

    // Synchronous re-entrancy guard : blocks double loads from React StrictMode's
    // double-invoke and from IntersectionObserver bursts, before any await.
    const loadingRef = useRef( false ) ;

    // --------- Prepend the previous (older) page of messages

    const loadOlder = useCallback( async () =>
    {
        if ( loadingRef.current || !hasMore )
        {
            return ;
        }

        loadingRef.current = true ;
        setLoading( true ) ;

        await new Promise( resolve => setTimeout( resolve , LATENCY ) ) ;

        const remaining = CONVERSATION.length - loaded.length ;
        const start     = Math.max( 0 , remaining - CHAT_PAGE_SIZE ) ;
        const older     = CONVERSATION.slice( start , remaining ) ;

        setLoaded( prev => [ ...older , ...prev ] ) ;
        setHasMore( start > 0 ) ;
        setLoading( false ) ;
        loadingRef.current = false ;
    }
    , [ hasMore , loaded.length ] ) ;

    // --------- Initial load (most recent page)

    // biome-ignore lint/correctness/useExhaustiveDependencies: only the first page is loaded here, the scroll asks for the others.
    useEffect( () =>
    {
        loadOlder() ;
    } , [] ) ;

    return (
        <InfiniteScroll
            className  = "max-h-96 p-4 gap-1 rounded-box border border-base-300 bg-base-100"
            endMessage = {
                <p className="text-center text-xs opacity-60 py-2">
                    { t.start }
                </p>
            }
            hasMore    = { hasMore }
            loading    = { loading }
            onLoadMore = { loadOlder }
            reverse
            scrollable
        >
            { [ ...loaded ].reverse().map( message => (
                <ChatMessage key={ message.id } text={ t.messages[ message.id - 1 ] } { ...message } />
            ) ) }
        </InfiniteScroll>
    ) ;
} ;

/**
 * InfiniteScroll showcase : a forward scrollable list and a reverse chat panel,
 * both lazily loading paginated content.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.layouts.infiniteScroll'] - Dot notation path to the demo locale.
 */
const InfiniteScrollDemo = ( { path = 'demo.layouts.infiniteScroll' } ) =>
{
    const t = useI18n( path ) ;

    const [ items   , setItems   ] = useState( [] ) ;
    const [ page    , setPage    ] = useState( 0 ) ;
    const [ loading , setLoading ] = useState( false ) ;
    const [ hasMore , setHasMore ] = useState( true ) ;

    // Synchronous re-entrancy guard : blocks double loads from React StrictMode's
    // double-invoke and from IntersectionObserver bursts, before any await.
    const loadingRef = useRef( false ) ;

    // --------- Append the next page, guarding against concurrent loads

    const loadMore = useCallback( async () =>
    {
        if ( loadingRef.current || !hasMore )
        {
            return ;
        }

        loadingRef.current = true ;
        setLoading( true ) ;

        const { items : newItems , hasMore : more } = await fetchPage( page ) ;

        setItems( prev => [ ...prev , ...newItems ] ) ;
        setHasMore( more ) ;
        setPage( prev => prev + 1 ) ;
        setLoading( false ) ;
        loadingRef.current = false ;
    }
    , [ hasMore , page ] ) ;

    // --------- Initial load

    // biome-ignore lint/correctness/useExhaustiveDependencies: only the first page is loaded here, the scroll asks for the others.
    useEffect( () =>
    {
        loadMore() ;
    } , [] ) ;

    return (
        <div className="flex flex-col gap-8">

            <ExampleCard text={ format( t.list.text , items.length , TOTAL_ITEMS ) } title={ t.list.title }>
                <InfiniteScroll
                    className  = "max-h-96 py-2 rounded-box border border-base-300 bg-base-100"
                    endMessage = {
                        <p className="text-center text-sm opacity-60 py-4">
                            { t.list.end }
                        </p>
                    }
                    hasMore    = { hasMore }
                    loading    = { loading }
                    onLoadMore = { loadMore }
                    scrollable
                >
                    <List>
                        { items.map( item => (
                            <ListRow
                                key      = { item.id }
                                title    = { format( t.list.item , item.id ) }
                                subtitle = { format( t.list.page , item.page ) }
                            />
                        ) ) }
                    </List>
                </InfiniteScroll>
            </ExampleCard>

            <ExampleCard text={ t.chat.text } title={ t.chat.title }>
                <ChatPanel t={ t.chat } />
            </ExampleCard>

        </div>
    ) ;
} ;

export default InfiniteScrollDemo ;
