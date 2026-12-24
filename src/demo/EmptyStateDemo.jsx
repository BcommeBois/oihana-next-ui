'use client' ;

/**
 * EmptyStateDemo — `EmptyState` : its parts, its sizes, and a search that finds
 * nothing.
 *
 * @module demo/EmptyStateDemo
 */

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Badge      from '@/components/Badge' ;
import Button     from '@/components/Button' ;
import Card       from '@/components/Card' ;
import EmptyState from '@/components/EmptyState' ;
import Input      from '@/components/inputs/Input' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import RichText    from '@/demo/RichText' ;

import { sizes } from '@/themes/components/emptyState' ;

import
{
    MdAdd          as AddIcon ,
    MdFilterAltOff as ResetIcon ,
    MdInbox        as InboxIcon ,
    MdSearchOff    as NoResultIcon ,
}
from 'react-icons/md' ;

const CUSTOMERS =
[
    'Atelier Kervadec' ,
    'Studio Marguerite' ,
    'Brasserie du Port' ,
    'Librairie Oihana' ,
    'Camping Les Pins' ,
    'Menuiserie Etchart' ,
] ;

const FRAME = 'rounded-box border border-base-300 bg-base-100' ;

const NOTE = 'text-xs text-base-content/70' ;

/**
 * A list to filter : the empty state follows what was typed, so it is announced.
 *
 * @param {Object} props
 * @param {Object} props.t - The texts of the example.
 */
const SearchExample = ( { t } ) =>
{
    const [ query , setQuery ] = useState( '' ) ;

    const needle  = query.trim() ;
    const results = CUSTOMERS.filter( name => name.toLowerCase().includes( needle.toLowerCase() ) ) ;

    return (
        <ExampleCard text={ t.text } title={ t.title }>

            <div className={ `flex flex-col gap-4 p-4 ${ FRAME }` }>

                <div className="flex flex-wrap items-center gap-2">
                    <Input
                        className   = "grow"
                        onChange    = { value => setQuery( value ) }
                        placeholder = { t.placeholder }
                        value       = { query }
                    />
                    <Badge color={ results.length > 0 ? 'primary' : 'warning' }>
                        { format( t.count , results.length ) }
                    </Badge>
                </div>

                { results.length > 0 ? (
                    <ul className="divide-y divide-base-300/60">
                        { results.map( name => <li className="py-2 text-sm" key={ name }>{ name }</li> ) }
                    </ul>
                ) : (
                    <EmptyState
                        actions     = {
                            <Button onClick={ () => setQuery( '' ) } style="outline">
                                <ResetIcon size={ 18 } />
                                { t.reset }
                            </Button>
                        }
                        announce
                        description = { format( t.description , needle ) }
                        icon        = { <NoResultIcon /> }
                        title       = { t.none }
                    />
                ) }

            </div>

            <p className={ NOTE }><RichText>{ t.note }</RichText></p>

        </ExampleCard>
    ) ;
} ;

SearchExample.displayName = 'SearchExample' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.display.emptyState'] - Dot notation path to the demo locale.
 */
const EmptyStateDemo = ( { path = 'demo.display.emptyState' } ) =>
{
    const { anatomy , search , sizes : scale } = useI18n( path ) ;

    return (
        <div className="flex flex-col gap-6">

            <ExampleCard text={ anatomy.text } title={ anatomy.title }>
                <div className="grid gap-6 md:grid-cols-2">
                    <div className={ FRAME }>
                        <EmptyState
                            actions     = {
                                <Button color="primary">
                                    <AddIcon size={ 18 } />
                                    { anatomy.create }
                                </Button>
                            }
                            description = { anatomy.description }
                            icon        = { <InboxIcon /> }
                            title       = { anatomy.none }
                        />
                    </div>
                    <div className={ FRAME }>
                        <EmptyState title={ anatomy.none } />
                    </div>
                </div>
                <p className={ NOTE }><RichText>{ anatomy.note }</RichText></p>
            </ExampleCard>

            <ExampleCard text={ scale.text } title={ scale.title }>
                <div className="grid gap-6 md:grid-cols-3">
                    { sizes.map( size => (
                        <div className={ FRAME } key={ size }>
                            <EmptyState
                                description = { scale.none }
                                icon        = { <InboxIcon /> }
                                size        = { size }
                                title       = { `size="${ size }"` }
                            />
                        </div>
                    ) ) }
                </div>
                <Card className="w-full max-w-sm bg-base-100 shadow-sm" title={ scale.cart } titleAs="h3">
                    <EmptyState
                        actions = { <Button size="sm" style="outline">{ scale.browse }</Button> }
                        icon    = { <InboxIcon /> }
                        size    = "sm"
                        title   = { scale.empty }
                    />
                </Card>
            </ExampleCard>

            <SearchExample t={ search } />

        </div>
    ) ;
} ;

EmptyStateDemo.displayName = 'EmptyStateDemo' ;

export default EmptyStateDemo ;
