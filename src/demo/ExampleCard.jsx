import cn from '@/themes/helpers/cn' ;

import RichText from './RichText' ;

/**
 * One example of the lab, in a card : a title, a sentence, and the example.
 *
 * The title is a `block` : `card-title` is a flex row, which sets the text and its
 * `code` apart as columns. The paragraphs do not grow : daisyUI stretches them in a
 * card taller than its content, which pushes the example down.
 *
 * @module demo/ExampleCard
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - The example.
 * @param {string} [props.className] - Classes of the card.
 * @param {string} [props.text] - The sentence under the title. Like the title, it may hold `code` and **strong**.
 * @param {string} props.title - The title.
 */
const ExampleCard = ( { children , className , text , title } ) => (
    <div className={ cn( 'card bg-base-200 shadow-xl' , className ) }>
        <div className="card-body gap-3 [&>p]:grow-0">
            <h2 className="card-title block text-sm"><RichText>{ title }</RichText></h2>
            { text && <p className="text-xs text-base-content/70"><RichText>{ text }</RichText></p> }
            { children }
        </div>
    </div>
) ;

ExampleCard.displayName = 'ExampleCard' ;

export default ExampleCard ;
