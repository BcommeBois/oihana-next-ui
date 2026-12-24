'use client' ;

/**
 * Dock demo component.
 *
 * The dock is rendered with `position="relative"` inside a mobile-like frame so
 * it stays contained in the lab page instead of sticking to the viewport.
 *
 * @module demo/menus/DockDemo
 */

import { useState } from 'react' ;

import { motion } from 'motion/react' ;

import Alert    from '@/components/Alert' ;
import Button   from '@/components/Button' ;
import Dock     from '@/components/menus/Dock' ;
import DockItem from '@/components/menus/DockItem' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import RichText    from '@/demo/RichText' ;

import {
    MdAdd as AddIcon ,
    MdCheck as CheckIcon ,
    MdContacts as ContactsIcon ,
    MdHome as HomeIcon ,
    MdInbox as InboxIcon ,
    MdInsights as StatsIcon ,
    MdNotifications as BellIcon ,
    MdSettings as SettingsIcon ,
    MdShoppingCart as CartIcon ,
    MdStorefront as StoreIcon ,
}
from 'react-icons/md' ;

const ICON = 'size-[1.2em]' ;

const ITEMS =
[
    { id : 'home'     , href : '/'    , icon : <HomeIcon className={ ICON } /> } ,
    { id : 'inbox'    , active : true , icon : <InboxIcon className={ ICON } /> } ,
    { id : 'settings' , icon : <SettingsIcon className={ ICON } /> } ,
] ;

const FEATURED_ITEMS =
[
    { id : 'home'     , icon : <HomeIcon className={ ICON } /> } ,
    { id : 'contacts' , href : '/components' , exact : false , icon : <ContactsIcon className={ ICON } /> } ,
    { id : 'create'   , icon : <AddIcon className="size-6" /> , featured : true } ,
    { id : 'store'    , icon : <StoreIcon className={ ICON } /> } ,
    { id : 'stats'    , icon : <StatsIcon className={ ICON } /> } ,
] ;

/**
 * Mobile-like frame that contains the (relative) dock.
 */
const Frame = ({ children }) => (
    <div className="bg-base-300 rounded-box w-full max-w-sm pt-32 overflow-hidden">
        { children }
    </div>
) ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.menus.dock'] - Dot notation path to the demo locale.
 */
const DockDemo = ( { path = 'demo.menus.dock' } ) =>
{
    const t = useI18n( path ) ;

    const items = ITEMS.map( item => ( { ...item , label : t.items[ item.id ] } ) ) ;

    const featuredItems = FEATURED_ITEMS.map( item =>
    ({
        ...item ,
        label   : t.items[ item.id ] ,
        onClick : item.href ? undefined : () => alert( t.items[ item.id ] ) ,
    }) ) ;

    const [ rise , setRise ] = useState( 0 ) ;

    return (
        <>

            <Alert level="info" showCloseButton={ false } className="md:col-span-2 lg:col-span-3">
                <RichText>{ t.ios }</RichText>
            </Alert>

            <ExampleCard title={ t.data.title }>
                <Frame>
                    <Dock items={ items } position="relative" className="border border-base-300" />
                </Frame>
            </ExampleCard>

            <ExampleCard title={ t.icons.title }>
                <Frame>
                    <Dock items={ items } size="xs" showLabel={ false } position="relative" className="border border-base-300" />
                </Frame>
            </ExampleCard>

            <ExampleCard title={ t.large.title }>
                <Frame>
                    <Dock items={ items } size="lg" position="relative" className="border border-base-300" />
                </Frame>
            </ExampleCard>

            <ExampleCard title={ t.colors.title }>
                <Frame>
                    <Dock items={ items } position="relative" className="bg-neutral text-neutral-content" />
                </Frame>
            </ExampleCard>

            <ExampleCard text={ t.actions.text } title={ t.actions.title }>
                <Frame>
                    <Dock
                        className = "border border-base-300"
                        items     = { [
                            { id : 'cancel'  , label : t.items.cancel , onClick : () => alert( t.items.cancel ) , style : 'ghost' } ,
                            { id : 'confirm' , label : t.items.confirm , onClick : () => alert( t.items.confirm ) , color : 'primary' , icon : CheckIcon } ,
                        ] }
                        position  = "relative"
                        variant   = "actions"
                    />
                </Frame>
            </ExampleCard>

            <ExampleCard title={ t.compose.title }>
                <Frame>
                    <Dock position="relative" className="border border-base-300">
                        <DockItem href="/" icon={ <HomeIcon className={ ICON } /> }>{ t.items.home }</DockItem>
                        <DockItem active icon={ <InboxIcon className={ ICON } /> }>{ t.items.inbox }</DockItem>
                        <DockItem
                            icon={ <SettingsIcon className={ ICON } /> }
                            onClick={ () => alert( t.items.settings ) }
                        >
                            { t.items.settings }
                        </DockItem>
                    </Dock>
                </Frame>
            </ExampleCard>

            <ExampleCard text={ t.featured.text } title={ t.featured.title }>
                <Frame>
                    <Dock items={ featuredItems } position="relative" className="border border-base-300" />
                </Frame>
            </ExampleCard>

            <ExampleCard text={ t.badge.text } title={ t.badge.title }>
                <Frame>
                    <Dock position="relative" className="border border-base-300">
                        <DockItem aria-label={ t.badge.cart } badge={ 3 } icon={ <CartIcon className={ ICON } /> } onClick={ () => alert( t.items.cart ) }>{ t.items.cart }</DockItem>
                        <DockItem aria-label={ t.badge.inbox } badge={ 0 } badgeColor="neutral" icon={ <InboxIcon className={ ICON } /> } onClick={ () => alert( t.items.inbox ) }>{ t.items.inbox }</DockItem>
                        <DockItem aria-label={ t.badge.alerts } badge={ <span aria-hidden className="status status-error" /> } icon={ <BellIcon className={ ICON } /> } onClick={ () => alert( t.items.alerts ) }>{ t.items.alerts }</DockItem>
                    </Dock>
                </Frame>
            </ExampleCard>

            <ExampleCard text={ t.animated.text } title={ t.animated.title }>
                <Button size="sm" onClick={ () => setRise( value => value + 1 ) }>{ t.animated.replay }</Button>
                <Frame>
                    <Dock
                        animate    = { { y : 0 } }
                        aria-label = { t.animated.aria }
                        as         = { motion.nav }
                        className  = "border border-base-300"
                        initial    = { { y : '100%' } }
                        items      = { featuredItems }
                        key        = { rise }
                        position   = "relative"
                        transition = { { type : 'spring' , stiffness : 380 , damping : 34 } }
                    />
                </Frame>
            </ExampleCard>

        </>
    ) ;
} ;

export default DockDemo ;
