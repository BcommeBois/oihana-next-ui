'use client' ;

import Container from '@/display/Container' ;
import Divider   from '@/components/Divider' ;
import Megamenu  from '@/components/menus/Megamenu' ;
import Button    from '@/components/Button' ;
import Link      from '@/components/links/Link' ;

import useI18n from '@/contexts/locale/useI18n' ;

import RichText from '@/demo/RichText' ;

const GROUPS =
[
    { id : 'services' , links : [ 'enterprise' , 'crm' , 'security' , 'consulting' ] } ,
    { id : 'ai'       , links : [ 'infrastructure' , 'images' , 'servers' ] } ,
    { id : 'cloud'    , links : [ 'computing' , 'storage' , 'database' , 'cdn' ] } ,
] ;

const PLAIN = [ 'one' , 'two' , 'three' ] ;

const SIZES = [ 'xs' , 'sm' , 'md' , 'lg' , 'xl' ] ;

/**
 * Megamenu showcase.
 *
 * Several megamenus live on this page : a basic one anchors each panel to its own
 * button, and a wide or a full one has an anchor name of its own.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.menus.megamenu'] - Dot notation path to the demo locale.
 */
const MegamenuDemo = ( { path = 'demo.menus.megamenu' } ) =>
{
    const t = useI18n( path ) ;

    const items = GROUPS.map( ( { id , links } ) => ( { label : t[ id ].title , links : links.map( link => ( { href : '#' , label : t[ id ][ link ] } ) ) } ) ) ;

    const plainItems = PLAIN.map( id => ( { content : <div className="p-4"><RichText values={ [ t.plain[ id ] ] }>{ t.plain.content }</RichText></div> , label : t.plain[ id ] } ) ) ;

    return (
        <Container className="flex flex-col gap-8 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-7xl">

            <p className="text-sm text-base-content/70">{ t.intro }</p>

            <div className="flex flex-col gap-4">
                <h3 className="text-xl font-semibold"><RichText>{ t.small.title }</RichText></h3>
                <Megamenu
                    responsive
                    items     = { items }
                    className = "w-full p-2 border border-base-300"
                />
            </div>

            <Divider />

            <div className="flex flex-col gap-4">
                <h3 className="text-xl font-semibold"><RichText>{ t.wide.title }</RichText></h3>
                <Megamenu
                    responsive
                    width     = "wide"
                    items     = { items }
                    className = "w-full p-2 border border-base-300"
                />
            </div>

            <Divider />

            <div className="flex flex-col gap-4">
                <h3 className="text-xl font-semibold"><RichText>{ t.full.title }</RichText></h3>
                <div className="navbar bg-base-100 shadow-sm">
                    <div className="navbar-start">
                        <Link className="btn btn-ghost text-xl" href="/components/megamenu">daisyUI</Link>
                    </div>
                    <div className="navbar-center">
                        <Megamenu responsive width="full" items={ items } />
                    </div>
                    <div className="navbar-end">
                        <Button>{ t.login }</Button>
                    </div>
                </div>
            </div>

            <Divider />

            <div className="flex flex-col gap-4">
                <h3 className="text-xl font-semibold"><RichText>{ t.sizes.title }</RichText></h3>
                { SIZES.map( size => (
                    <Megamenu
                        key={ size }
                        size={ size }
                        items={ plainItems }
                        className="w-full p-2 border border-base-300"
                    />
                ) ) }
            </div>

        </Container>
    ) ;
} ;

export default MegamenuDemo ;
