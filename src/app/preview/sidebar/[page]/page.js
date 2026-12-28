import pages       from '@/demo/menus/railSidebar/pages' ;
import PreviewPage from '@/demo/menus/railSidebar/PreviewPage' ;

export const dynamicParams = false ;

export const generateStaticParams = () => pages.map( page => ( { page } ) ) ;

export const metadata = { robots : { index : false } } ;

/**
 * A page of the small application framed by the demo of the folding side menu.
 */
const Preview = async ( { params } ) =>
{
    const { page } = await params ;

    return <PreviewPage page={ page } /> ;
} ;

export default Preview ;
