import RichText from '@/demo/RichText' ;

/**
 * One case of a component : its name, what it shows, and the example.
 *
 * @module demo/dates/Block
 */
const Block = ( { children , text , title , values } ) =>
(
    <div className="flex flex-col gap-3">
        <span className="font-semibold"><RichText>{ title }</RichText></span>
        { text && <p className="text-xs opacity-50"><RichText values={ values }>{ text }</RichText></p> }
        { children }
    </div>
) ;

export default Block ;
