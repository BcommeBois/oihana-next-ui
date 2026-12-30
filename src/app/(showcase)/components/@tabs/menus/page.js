'use client' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Container from '@/display/Container' ;

import ActiveGroupDemo         from '@/demo/menus/ActiveGroupDemo' ;
import CollapsePersistenceDemo from '@/demo/menus/CollapsePersistenceDemo' ;
import ContextMenuDemo         from '@/demo/menus/ContextMenuDemo' ;
import DropdownDemo            from '@/demo/menus/DropdownDemo' ;
import FlagMenuDemo            from '@/demo/menus/FlagMenuDemo' ;
import MenuNavigationDemo      from '@/demo/menus/MenuNavigationDemo' ;
import MenuTitleDemo           from '@/demo/menus/MenuTitleDemo' ;
import PagedMenuDemo           from '@/demo/menus/PagedMenuDemo' ;
import PageOutlineDemo         from '@/demo/menus/PageOutlineDemo' ;

import RichText     from '@/demo/RichText' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

/**
 * Menus showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.menus'] - Dot notation path to the page locale.
 */
const MenusShowcase = ( { path = 'app.lab.menus' } ) =>
{
    const t = useI18n( path ) ;

    return (
        <ShowcasePage path={ path }>

            <Container className="flex flex-col gap-4">
                <h2 className="text-2xl font-bold"><RichText>{ t.flags }</RichText></h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <FlagMenuDemo />
                </div>
            </Container>

            <Container className="flex flex-col gap-4">
                <h2 className="text-2xl font-bold"><RichText>{ t.navigation }</RichText></h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <MenuNavigationDemo />
                </div>
            </Container>

            <Container className="flex flex-col gap-4">
                <h2 className="text-2xl font-bold"><RichText>{ t.sections }</RichText></h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <MenuTitleDemo />
                    <ActiveGroupDemo />
                </div>
            </Container>

            <Container className="flex flex-col gap-4">
                <h2 className="text-2xl font-bold"><RichText>{ t.dropdown }</RichText></h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <DropdownDemo />
                </div>
            </Container>

            <Container className="flex flex-col gap-4">
                <h2 className="text-2xl font-bold"><RichText>{ t.context }</RichText></h2>
                <ContextMenuDemo />
            </Container>

            <Container className="flex flex-col gap-4">
                <h2 className="text-2xl font-bold"><RichText>{ t.paged }</RichText></h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <PagedMenuDemo />
                </div>
            </Container>

            <Container className="flex flex-col gap-4">
                <h2 className="text-2xl font-bold"><RichText>{ t.outline }</RichText></h2>
                <PageOutlineDemo />
            </Container>

            <Container className="flex flex-col gap-4">
                <h2 className="text-2xl font-bold"><RichText>{ t.persistence }</RichText></h2>
                <CollapsePersistenceDemo />
            </Container>

        </ShowcasePage>
    ) ;
} ;

export default MenusShowcase ;
