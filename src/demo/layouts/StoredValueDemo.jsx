'use client' ;

import Badge  from '@/components/Badge' ;
import Button from '@/components/Button' ;

import Container from '@/display/Container' ;

import useI18n from '@/contexts/locale/useI18n' ;

import useStoredValue from '@/hooks/useStoredValue' ;

/**
 * The storage key of the panel's state.
 * @type {string}
 */
const OPEN_KEY = 'demo__stored-value__open' ;

/**
 * The storage key of the text size.
 * @type {string}
 */
const SIZE_KEY = 'demo__stored-value__size' ;

/**
 * The text sizes offered, and their classes.
 * @type {Object<string, string>}
 */
const SIZES =
{
    small  : 'text-sm' ,
    normal : 'text-base' ,
    large  : 'text-xl' ,
} ;

/**
 * Accepts a stored boolean only.
 * @param {*} stored
 * @returns {boolean}
 */
const isBoolean = stored => typeof stored === 'boolean' ;

/**
 * Accepts a known text size only.
 * @param {*} stored
 * @returns {boolean}
 */
const isSize = stored => Object.hasOwn( SIZES , stored ) ;

/**
 * `useStoredValue` : a panel whose open state, and a text size, are kept on
 * the device — they survive a reload, and follow a second tab of the page.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.storage.storedValue'] - Dot notation path to the demo locale.
 */
const StoredValueDemo = ( { path = 'demo.storage.storedValue' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const [ open , setOpen , forgetOpen ] = useStoredValue( OPEN_KEY , true , { accept : isBoolean } ) ;
    const [ size , setSize , forgetSize ] = useStoredValue( SIZE_KEY , 'normal' , { accept : isSize , cookie : false } ) ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-7xl">

            <h2 className="text-3xl font-bold">{ t.title }</h2>
            <p className="text-sm text-base-content/70">{ t.intro }</p>

            <div className="flex flex-wrap items-center gap-2">
                { Object.keys( SIZES ).map( name => (
                    <Button
                        color   = "primary"
                        key     = { name }
                        onClick = { () => setSize( name ) }
                        size    = "sm"
                        style   = { name === size ? undefined : 'outline' }
                    >
                        { t.sizes?.[ name ] ?? name }
                    </Button>
                ) ) }
                <Button
                    onClick = { () =>
                    {
                        forgetOpen() ;
                        forgetSize() ;
                    } }
                    size    = "sm"
                    style   = "ghost"
                >
                    { t.forget }
                </Button>
            </div>

            <div className="card bg-base-100 shadow">
                <button
                    aria-expanded = { open }
                    className     = "flex w-full items-center justify-between p-4 font-semibold"
                    onClick       = { () => setOpen( !open ) }
                    type          = "button"
                >
                    { t.panel }
                    <Badge style="soft">{ open ? t.opened : t.closed }</Badge>
                </button>
                { open && (
                    <p className={ `px-4 pb-4 ${ SIZES[ size ] }` }>{ t.body }</p>
                ) }
            </div>

            <p className="text-xs text-base-content/60">
                <code>{ OPEN_KEY }</code> : <code>{ JSON.stringify( open ) }</code> · <code>{ SIZE_KEY }</code> : <code>{ JSON.stringify( size ) }</code>
            </p>

        </Container>
    ) ;
} ;

export default StoredValueDemo ;
