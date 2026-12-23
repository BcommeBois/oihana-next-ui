'use client' ;

import RichText from '@/demo/RichText' ;

/**
 * One titled example of the charts and the maps demos. The two texts may hold `code` and **strong**.
 */
const Section = ( { children , description , title } ) => (
    <div className="flex flex-col gap-2">
        <div>
            <h3 className="text-lg font-semibold"><RichText>{ title }</RichText></h3>
            { description && <p className="text-sm text-base-content/60"><RichText>{ description }</RichText></p> }
        </div>
        { children }
    </div>
) ;

export default Section ;
