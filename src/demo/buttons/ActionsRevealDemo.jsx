'use client' ;

/**
 * ActionsRevealDemo — a button that unfolds a few others beside it.
 *
 * @module demo/buttons/ActionsRevealDemo
 */

import { MdArchive , MdContentCopy , MdDelete , MdSettings } from 'react-icons/md' ;

import ActionsReveal    from '@/components/buttons/ActionsReveal' ;
import Button           from '@/components/Button' ;
import TextSizeDropDown from '@/components/dropDowns/TextSizeDropDown' ;
import ThemeDropDown    from '@/components/dropDowns/ThemeDropDown' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;

const ACTIONS =
[
    { icon : MdContentCopy , id : 'copy' } ,
    { icon : MdArchive     , id : 'archive' } ,
    { icon : MdDelete      , id : 'remove' } ,
] ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.buttons.actionsReveal'] - Dot notation path to the demo locale.
 */
const ActionsRevealDemo = ( { path = 'demo.buttons.actionsReveal' } ) =>
{
    const { actions , files , lists , row } = useI18n( path ) ;

    return (
        <div className="grid items-start gap-6 lg:grid-cols-2">

            <ExampleCard text={ row.text } title={ row.title }>
                <ul className="flex flex-col gap-2">
                    { files.map( file => (
                        <li className="flex items-center gap-2 rounded-box bg-base-100 py-1 ps-4 pe-1" key={ file }>
                            <span className="min-w-0 flex-1 truncate">{ file }</span>
                            <ActionsReveal size="sm">
                                { ACTIONS.map( ( { icon , id } ) => <Button icon={ icon } key={ id } shape="square" size="sm" style="ghost" tooltip={ actions[ id ] } /> ) }
                            </ActionsReveal>
                        </li>
                    ) ) }
                </ul>
            </ExampleCard>

            <ExampleCard text={ lists.text } title={ lists.title }>
                <div className="flex items-center justify-end rounded-box bg-base-100 p-1">
                    <ActionsReveal defaultOpen icon={ MdSettings } label={ lists.label }>
                        <ThemeDropDown />
                        <TextSizeDropDown />
                    </ActionsReveal>
                </div>
            </ExampleCard>

        </div>
    ) ;
} ;

ActionsRevealDemo.displayName = 'ActionsRevealDemo' ;

export default ActionsRevealDemo ;
