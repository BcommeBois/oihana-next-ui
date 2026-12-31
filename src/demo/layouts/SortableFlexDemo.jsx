'use client' ;

import { useState } from 'react' ;

import { MdClose } from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Button           from '@/components/Button' ;
import SortableFlex     from '@/components/layouts/SortableFlex' ;
import SortableFlexItem from '@/components/layouts/SortableFlexItem' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Code          from '@/demo/Code' ;
import ExampleCard   from '@/demo/ExampleCard' ;
import PropsTable    from '@/demo/PropsTable' ;
import SaveExample   from '@/demo/sortable/SaveExample' ;
import sortableProps from '@/demo/sortable/sortableProps' ;

const TAGS =
[
    { id : 'react'    , label : 'React' } ,
    { id : 'next'     , label : 'Next.js' } ,
    { id : 'tailwind' , label : 'Tailwind' } ,
    { id : 'daisyui'  , label : 'daisyUI' } ,
    { id : 'motion'   , label : 'Motion' } ,
    { id : 'biome'    , label : 'Biome' } ,
    { id : 'bun'      , label : 'Bun' } ,
] ;

const STEPS =
[
    { id : 'audit'  , color : 'badge-primary' } ,
    { id : 'code'   , color : 'badge-secondary' } ,
    { id : 'test'   , color : 'badge-accent' } ,
    { id : 'commit' , color : 'badge-info' } ,
    { id : 'push'   , color : 'badge-success' } ,
] ;

const SKILLS =
[
    { id : 'js'   , label : 'JavaScript' } ,
    { id : 'ts'   , label : 'TypeScript' } ,
    { id : 'css'  , label : 'CSS' } ,
    { id : 'a11y' , label : 'A11y' } ,
    { id : 'i18n' , label : 'I18n' } ,
] ;

const GRAB = 'cursor-grab active:cursor-grabbing select-none' ;

const TAGS_CODE = `
<SortableFlex
    defaultItems = { tags }
    gap          = { 2 }
    renderItem   = { tag => <SortableFlexItem className="badge badge-lg">{ tag.label }</SortableFlexItem> }
    wrap         = "wrap"
/>` ;

const STEPS_CODE = `<SortableFlex items={ steps } onReorder={ setSteps } renderItem={ … } />` ;

/**
 * Demo of `SortableFlex`.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.layouts.sortableFlex'] - Dot notation path to the demo locale.
 * @param {string} [props.sharedPath='demo.shared.sortable'] - Dot notation path to the texts of the sortable demos.
 */
const SortableFlexDemo = ( { path = 'demo.layouts.sortableFlex' , sharedPath = 'demo.shared.sortable' } ) =>
{
    const t      = useI18n( path ) ;
    const shared = useI18n( sharedPath ) ;

    const [ skills , setSkills ] = useState( SKILLS ) ;
    const [ steps  , setSteps  ] = useState( STEPS ) ;

    const options = sortableProps( shared ) ;

    return (
        <div className="flex flex-col gap-6">

            <ExampleCard text={ t.tags.text } title={ t.tags.title }>
                <SortableFlex
                    defaultItems = { TAGS }
                    gap          = { 2 }
                    renderItem   = { tag => <SortableFlexItem className={ `badge badge-lg badge-outline bg-base-100 ${ GRAB }` }>{ tag.label }</SortableFlexItem> }
                    wrap         = "wrap"
                />
                <Code>{ TAGS_CODE }</Code>
            </ExampleCard>

            <ExampleCard title={ t.steps.title }>
                <p className="text-sm">
                    <span className="text-base-content/60">{ shared.current } </span>
                    { steps.map( step => t.steps.items[ step.id ] ).join( ' → ' ) }
                </p>
                <SortableFlex
                    gap        = { 2 }
                    items      = { steps }
                    onReorder  = { next => setSteps( next ) }
                    renderItem = { ( step , index ) => (
                        <SortableFlexItem className={ `badge badge-lg gap-1 ${ step.color } ${ GRAB }` }>
                            <span className="font-bold">{ index + 1 }.</span>
                            { t.steps.items[ step.id ] }
                        </SortableFlexItem>
                    ) }
                />
                <Code>{ STEPS_CODE }</Code>
            </ExampleCard>

            <ExampleCard title={ t.column.title }>
                <div className="w-full max-w-sm">
                    <SortableFlex
                        defaultItems = { TAGS }
                        direction    = "col"
                        gap          = { 2 }
                        getItemId    = { tag => `vertical-${ tag.id }` }
                        renderItem   = { ( tag , index ) => (
                            <SortableFlexItem className={ `flex items-center gap-3 rounded-box bg-base-100 px-4 py-3 shadow-sm ${ GRAB }` }>
                                <span className="text-sm font-bold tabular-nums opacity-40">{ index + 1 }</span>
                                <span className="font-semibold">{ tag.label }</span>
                            </SortableFlexItem>
                        ) }
                    />
                </div>
            </ExampleCard>

            <ExampleCard text={ t.handle.text } title={ t.handle.title }>
                <SortableFlex
                    gap        = { 2 }
                    handle
                    items      = { skills }
                    onReorder  = { next => setSkills( next ) }
                    renderItem = { skill => (
                        <SortableFlexItem className="flex select-none items-center gap-1 rounded-full bg-base-100 py-1 pl-1 pr-2 shadow-sm">
                            <span className="text-sm">{ skill.label }</span>
                            <Button
                                onClick = { () => setSkills( current => current.filter( one => one.id !== skill.id ) ) }
                                shape   = "circle"
                                size    = "xs"
                                style   = "ghost"
                                title   = { format( t.handle.remove , skill.label ) }
                            >
                                <MdClose size={ 12 } />
                            </Button>
                        </SortableFlexItem>
                    ) }
                    wrap       = "wrap"
                />
            </ExampleCard>

            <SaveExample id="sortable-flex-fail">
                { save => (
                    <SortableFlex
                        defaultItems = { TAGS }
                        gap          = { 2 }
                        getItemId    = { tag => `async-${ tag.id }` }
                        onReorder    = { save }
                        renderItem   = { tag => <SortableFlexItem className={ `badge badge-lg badge-neutral ${ GRAB }` }>{ tag.label }</SortableFlexItem> }
                        wrap         = "wrap"
                    />
                ) }
            </SaveExample>

            <PropsTable
                rows = { [
                    options.items ,
                    options.onReorder ,
                    options.renderItem ,
                    { name : 'handle' , text : t.props.handle , type : 'boolean' } ,
                    options.getItemId ,
                    options.getItemLabel ,
                    options.disabled ,
                    { name : 'direction / wrap / gap / …' , text : t.props.rest , type : 'Flex' } ,
                ] }
            />

        </div>
    ) ;
} ;

SortableFlexDemo.displayName = 'SortableFlexDemo' ;

export default SortableFlexDemo ;
