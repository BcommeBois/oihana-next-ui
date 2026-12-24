import cn from '@/themes/helpers/cn' ;

import RichText from './RichText' ;

/**
 * One small case inside an example : a name, then what it draws.
 *
 * @module demo/Sample
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - The case.
 * @param {string} [props.className]
 * @param {string} props.title - The name. It may hold `code` and **strong**.
 */
const Sample = ( { children , className , title } ) => (
    <div className={ cn( 'flex min-w-0 flex-col gap-3' , className ) }>
        <h3 className="text-sm text-base-content/70"><RichText>{ title }</RichText></h3>
        { children }
    </div>
) ;

Sample.displayName = 'Sample' ;

export default Sample ;
