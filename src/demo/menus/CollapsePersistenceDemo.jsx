'use client' ;

/**
 * CollapsePersistenceDemo — three side-by-side `NavigationProvider`
 * instances showcasing the `defaultMode` and `storageKey` props.
 *
 * Each card mounts its own provider with a tiny three-item tree and
 * mirrors its `localStorage` payload, so the persistence and
 * follow-the-route behaviours can be exercised without leaving the
 * page. The cards intentionally use distinct storage keys to avoid
 * cross-talk.
 *
 * @module demo/menus/CollapsePersistenceDemo
 */

import { useEffect , useState } from 'react' ;

import {
    MdFolder      as GroupIcon  ,
    MdInsertLink  as LinkIcon   ,
    MdSubdirectoryArrowRight as ChildIcon ,
} from 'react-icons/md' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;

import Button from '@/components/Button' ;

import NavigationProvider from '@/contexts/navigation/provider' ;
import useNavigation      from '@/contexts/navigation/useNavigation' ;
import { COLLAPSE , LINK } from '@/contexts/navigation/types' ;

import Menu from '@/display/ui/navigation/Menu' ;

const STORAGE_KEY_CLOSED = 'oihana-next-ui:demo:collapses:closed' ;
const STORAGE_KEY_AUTO   = 'oihana-next-ui:demo:collapses:auto'   ;

/**
 * The items, named by the `items` of the demo's locale.
 */
const ITEMS =
[
    {
        id    : 'group-a' ,
        type  : COLLAPSE  ,
        Icon  : GroupIcon ,
        items :
        [
            { id : 'a-menus' , type : LINK , path : '/components/menus' , Icon : LinkIcon } ,
            { id : 'a-other' , type : LINK , path : '/demo/a/other' , Icon : LinkIcon } ,
        ] ,
    } ,
    {
        id          : 'group-b' ,
        type        : COLLAPSE  ,
        Icon        : GroupIcon ,
        defaultOpen : false     ,
        items       :
        [
            { id : 'b-one' , type : LINK , path : '/demo/b/one' , Icon : ChildIcon } ,
            { id : 'b-two' , type : LINK , path : '/demo/b/two' , Icon : ChildIcon } ,
        ] ,
    } ,
] ;

/**
 * Reads `useNavigation()` and forwards its tree to the standard `Menu`,
 * so each card renders a proper sidebar-style menu without depending
 * on the global `<Sidebar>` chrome.
 */
const DemoMenu = () =>
{
    const { navigation } = useNavigation() ;

    return (
        <Menu
            className = "menu w-full bg-base-100 rounded-box gap-2 p-2 border border-base-300"
            items     = { navigation }
        />
    ) ;
} ;

/**
 * Live inspector that mirrors the JSON payload at the given storage key.
 * Refreshes on a low-frequency interval — accurate enough for a demo,
 * cheap enough to ignore.
 */
const StorageInspector = ( { empty , storageKey } ) =>
{
    const [ value , setValue ] = useState( null ) ;

    useEffect( () =>
    {
        if ( !storageKey )
        {
            return undefined ;
        }

        const refresh = () =>
        {
            try
            {
                setValue( window.localStorage.getItem( storageKey ) ) ;
            }
            catch
            {
                setValue( null ) ;
            }
        } ;

        refresh() ;

        const id = window.setInterval( refresh , 500 ) ;

        return () => window.clearInterval( id ) ;
    }
    , [ storageKey ] ) ;

    return (
        <pre className="text-xs font-mono whitespace-pre-wrap break-all bg-base-200 rounded p-2 min-h-12">
            { value || <span className="opacity-60">{ empty }</span> }
        </pre>
    ) ;
} ;

const DemoCard = ( { defaultMode , path , storageKey } ) =>
{
    const t = useI18n( path ) ;

    const handleClear = () =>
    {
        if ( storageKey )
        {
            try
            {
                window.localStorage.removeItem( storageKey ) ;
            }
            catch
            {
                /* ignore */
            }
        }

        window.location.reload() ;
    } ;

    return (
        <ExampleCard text={ t[ defaultMode ].text } title={ t[ defaultMode ].title }>
            <NavigationProvider
                defaultNavigation = { ITEMS }
                defaultMode       = { defaultMode }
                storageKey        = { storageKey }
                i18nPath          = { `${ path }.items` }
            >
                <DemoMenu />
            </NavigationProvider>

            { storageKey
                ? (
                    <>
                        <div className="text-xs opacity-70">
                            <code className="font-mono">{ storageKey }</code>
                        </div>
                        <StorageInspector empty={ t.empty } storageKey={ storageKey } />
                        <Button
                            className = "self-start"
                            onClick   = { handleClear }
                            size      = "xs"
                            style     = "outline"
                        >
                            { t.clear }
                        </Button>
                    </>
                )
                : (
                    <div className="text-xs italic opacity-60">
                        { t.memory }
                    </div>
                )
            }
        </ExampleCard>
    ) ;
} ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.menus.collapsePersistence'] - Dot notation path to the demo locale.
 */
const CollapsePersistenceDemo = ( { path = 'demo.menus.collapsePersistence' } ) =>
(
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <DemoCard defaultMode="open" path={ path } />
        <DemoCard defaultMode="closed" path={ path } storageKey={ STORAGE_KEY_CLOSED } />
        <DemoCard defaultMode="auto" path={ path } storageKey={ STORAGE_KEY_AUTO } />
    </div>
) ;

export default CollapsePersistenceDemo ;
