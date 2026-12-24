'use client' ;

import Accordion from '@/components/layouts/Accordion' ;

import useI18n from '@/contexts/locale/useI18n' ;

import RichText from '@/demo/RichText' ;

const IDS = [ 'account' , 'password' , 'profile' ] ;

const BLOCKED = 'blocked' ;

/**
 * A titled example.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {{ text : string , title : string }} props.words
 */
const Section = ( { children , words } ) => (
    <section className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
            <h2 className="text-lg font-semibold"><RichText>{ words.title }</RichText></h2>
            <p className="text-sm text-base-content/70"><RichText>{ words.text }</RichText></p>
        </div>
        { children }
    </section>
) ;

/**
 * Demo of `Accordion`.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.layouts.accordion'] - Dot notation path to the demo locale.
 */
const AccordionDemo = ( { path = 'demo.layouts.accordion' } ) =>
{
    const t = useI18n( path ) ;

    const items = IDS.map( ( id , index ) => ( { ...t.items[ id ] , defaultOpen : index === 0 , id } ) ) ;

    return (
        <div className="flex flex-col gap-10">

            <Section words={ t.arrow }>
                <Accordion icon="arrow" items={ items } />
            </Section>

            <Section words={ t.plus }>
                <Accordion icon="plus" items={ items } />
            </Section>

            <Section words={ t.multiple }>
                <Accordion allowMultiple icon="arrow" items={ items } />
            </Section>

            <Section words={ t.join }>
                <Accordion icon="arrow" items={ items } join />
            </Section>

            <Section words={ t.disabled }>
                <Accordion icon="arrow" items={ [ ...items.slice( 0 , 2 ) , { ...t.items[ BLOCKED ] , disabled : true , id : BLOCKED } ] } />
            </Section>

        </div>
    ) ;
} ;

AccordionDemo.displayName = 'AccordionDemo' ;

export default AccordionDemo ;
