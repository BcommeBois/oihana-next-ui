import RichText from '@/demo/RichText' ;

/**
 * The title of a component of the page, and what it is.
 *
 * @module demo/dates/Heading
 */
const Heading = ( { text , title , values } ) =>
(
    <div className="flex flex-col gap-4">
        <h2 className="text-3xl font-bold">{ title }</h2>
        { text && <p className="text-sm opacity-70"><RichText values={ values }>{ text }</RichText></p> }
    </div>
) ;

export default Heading ;
