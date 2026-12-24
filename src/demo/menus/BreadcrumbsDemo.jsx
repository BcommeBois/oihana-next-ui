/**
 * Breadcrumbs demo component.
 *
 * @module demo/menus/BreadcrumbsDemo
 */

import format from 'vegas-js-core/src/strings/fastformat' ;

import {
    MdHome as HomeIcon ,
    MdFolder as FolderIcon ,
    MdNoteAdd as AddIcon ,
}
from 'react-icons/md' ;

import Breadcrumbs    from '@/components/menus/Breadcrumbs' ;
import BreadcrumbItem from '@/components/menus/BreadcrumbItem' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;

const ITEMS =
[
    { id : 'home' , href : '/'          , Icon : HomeIcon } ,
    { id : 'docs' , href : '/documents' , Icon : FolderIcon } ,
    { id : 'add'  , Icon : AddIcon } ,
] ;

const SIZES = [ 'xs' , 'sm' , 'md' , 'lg' ] ;

const STEPS = [ 1 , 2 , 3 , 4 , 5 ] ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.menus.breadcrumbs'] - Dot notation path to the demo locale.
 */
const BreadcrumbsDemo = ( { path = 'demo.menus.breadcrumbs' } ) =>
{
    const t = useI18n( path ) ;

    const items = ITEMS.map( ( { href , id } ) => ( { href , id , label : t.items[ id ] } ) ) ;

    const itemsWithIcons = ITEMS.map( ( { href , Icon , id } ) => ( { href , icon : <Icon className="w-4 h-4" /> , id , label : t.items[ id ] } ) ) ;

    const longItems = STEPS.map( step => ( { href : step < STEPS.length ? `/${ step }` : undefined , id : String( step ) , label : format( t.long , step ) } ) ) ;

    return (
        <>

            <ExampleCard title={ t.data.title }>
                <Breadcrumbs items={ items } />
            </ExampleCard>

            <ExampleCard title={ t.icons.title }>
                <Breadcrumbs items={ itemsWithIcons } />
            </ExampleCard>

            <ExampleCard title={ t.compose.title }>
                <Breadcrumbs>
                    <BreadcrumbItem href="/">{ t.items.home }</BreadcrumbItem>
                    <BreadcrumbItem href="/documents">{ t.items.docs }</BreadcrumbItem>
                    <BreadcrumbItem>{ t.items.add }</BreadcrumbItem>
                </Breadcrumbs>
            </ExampleCard>

            <ExampleCard title={ t.sizes.title }>
                { SIZES.map( size => <Breadcrumbs items={ items } key={ size } size={ size } /> ) }
            </ExampleCard>

            <ExampleCard text={ t.scroll.text } title={ t.scroll.title }>
                <Breadcrumbs items={ longItems } maxWidth="max-w-xs" />
            </ExampleCard>

        </>
    ) ;
} ;

export default BreadcrumbsDemo ;
