'use client' ;

/**
 * PreviewPage — a page of the small application of {@link module:demo/menus/railSidebar/RailSidebarPreview}.
 *
 * @module demo/menus/railSidebar/PreviewPage
 */

import Page from '@/display/Page' ;

import useI18n from '@/contexts/locale/useI18n' ;

const CARDS = [ 'a' , 'b' , 'c' , 'd' , 'e' , 'f' , 'g' , 'h' , 'i' ] ;

const ROWS = Array.from( { length : 200 } , ( _ , index ) => index + 1 ) ;

/**
 * @param {Object} props
 * @param {string} props.page - The page shown, one of {@link module:demo/menus/railSidebar/pages}.
 * @param {string} [props.path='demo.menus.railSidebar'] - Dot notation path to the demo locale.
 */
const PreviewPage = ( { page , path = 'demo.menus.railSidebar' } ) =>
{
    const t = useI18n( path ) ;

    return (
        <Page className="items-stretch gap-6" full>

            <h1 className="text-2xl font-bold">{ t.items[ page ] }</h1>

            { page === 'logs'
                ? (
                    <table className="table">
                        <tbody>
                            { ROWS.map( row => <tr key={ row }><td className="font-semibold">{ row }</td><td>{ t.row }</td></tr> ) }
                        </tbody>
                    </table>
                )
                : (
                    <div className="grid grid-cols-[repeat(auto-fill,minmax(13rem,1fr))] gap-4">
                        { CARDS.map( card => <div className="h-28 rounded-box bg-base-200" key={ card } /> ) }
                    </div>
                ) }

        </Page>
    ) ;
} ;

export default PreviewPage ;
