'use client' ;

import Collapse , { CHECKBOX , DETAILS , FOCUS , RADIO } from '@/components/layouts/Collapse' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import RichText    from '@/demo/RichText' ;
import Sample      from '@/demo/Sample' ;

const FRAME = 'bg-base-100 border border-base-300' ;

/**
 * The name shared by the blocks that close one another.
 * @type {string}
 */
const GROUP = 'faq' ;

const GROUP_IDS = [ 'hours' , 'place' , 'abroad' , 'track' ] ;

const OPEN_ID = 'place' ;

/**
 * A `Collapse` with its texts.
 *
 * @param {Object} props - The props of `Collapse`.
 * @param {{ text : string , title : string }} props.words
 */
const Block = ( { className = FRAME , words , ...props } ) => (
    <Collapse className={ className } title={ words.title } { ...props }>
        <p className="text-sm"><RichText>{ words.text }</RichText></p>
    </Collapse>
) ;

/**
 * Demo of `Collapse`.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.layouts.collapse'] - Dot notation path to the demo locale.
 */
const CollapseDemo = ( { path = 'demo.layouts.collapse' } ) =>
{
    const t = useI18n( path ) ;

    return (
        <div className="flex flex-col gap-8">

            <ExampleCard title={ t.modes.title }>
                <div className="grid grid-cols-1 gap-6">
                    <Sample title={ t.modes.checkbox }>
                        <Block mode={ CHECKBOX } words={ t.questions.account } />
                    </Sample>
                    <Sample title={ t.modes.focus }>
                        <Block mode={ FOCUS } words={ t.questions.password } />
                    </Sample>
                    <Sample title={ t.modes.details }>
                        <Block mode={ DETAILS } words={ t.questions.payment } />
                    </Sample>
                </div>
            </ExampleCard>

            <ExampleCard title={ t.icons.title }>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <Sample title={ t.icons.arrow }>
                        <Block icon="arrow" words={ t.questions.shipping } />
                    </Sample>
                    <Sample title={ t.icons.plus }>
                        <Block icon="plus" words={ t.questions.cancel } />
                    </Sample>
                    <Sample title={ t.icons.none }>
                        <Block words={ t.questions.refund } />
                    </Sample>
                    <Sample title={ t.icons.disabled }>
                        <Block className={ `${ FRAME } opacity-50` } disabled icon="arrow" words={ t.disabled } />
                    </Sample>
                </div>
            </ExampleCard>

            <ExampleCard text={ t.radio.text } title={ t.radio.title }>
                <div className="flex flex-col gap-2">
                    { GROUP_IDS.map( id => (
                        <Block defaultChecked={ id === OPEN_ID } icon="arrow" key={ id } mode={ RADIO } name={ GROUP } words={ t.questions[ id ] } />
                    ) ) }
                </div>
            </ExampleCard>

            <ExampleCard title={ t.forced.title }>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <Sample title={ t.forced.open }>
                        <Block icon="arrow" open words={ t.opened } />
                    </Sample>
                    <Sample title={ t.forced.close }>
                        <Block close icon="arrow" words={ t.closed } />
                    </Sample>
                </div>
            </ExampleCard>

            <ExampleCard title={ t.styles.title }>
                <div className="grid grid-cols-1 gap-6">
                    <Sample title={ t.styles.plain }>
                        <Block className="" icon="plus" words={ t.questions.refund } />
                    </Sample>
                    <Sample title={ t.styles.focus }>
                        <Block
                            className = "bg-primary text-primary-content focus:bg-secondary focus:text-secondary-content"
                            icon      = "arrow"
                            mode      = { FOCUS }
                            words     = { t.try }
                        />
                    </Sample>
                    <Sample title={ t.styles.peer }>
                        <Block
                            contentClassName = "bg-primary text-primary-content peer-checked:bg-secondary peer-checked:text-secondary-content"
                            icon             = "plus"
                            titleClassName   = "bg-primary text-primary-content peer-checked:bg-secondary peer-checked:text-secondary-content"
                            words            = { t.try }
                        />
                    </Sample>
                    <Sample title={ t.styles.left }>
                        <Block icon="arrow" titleClassName="after:start-5 after:end-auto pe-4 ps-12" words={ t.moved } />
                    </Sample>
                </div>
            </ExampleCard>

        </div>
    ) ;
} ;

CollapseDemo.displayName = 'CollapseDemo' ;

export default CollapseDemo ;
