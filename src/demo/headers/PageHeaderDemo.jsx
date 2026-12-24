'use client' ;

import { AiFillProduct } from 'react-icons/ai' ;

import {
    MdAdd ,
    MdDashboard ,
    MdEdit ,
    MdFolder ,
    MdNotifications ,
    MdPeople ,
    MdRefresh ,
    MdSettings ,
    MdShoppingBag ,
} from 'react-icons/md' ;

import Badge      from '@/components/Badge' ;
import Button     from '@/components/Button' ;
import PageHeader from '@/components/headers/PageHeader' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Code        from '@/demo/Code' ;
import ExampleCard from '@/demo/ExampleCard' ;
import Sample      from '@/demo/Sample' ;

import Container from '@/display/Container' ;

import SlideDown from '@/motions/SlideDown' ;

const FRAME = 'bg-base-100 rounded-box p-4' ;

const TITLE_CODE = `<PageHeader title="Products" />` ;

const TEXTS_CODE = `
<PageHeader
    description = "Browse and manage all the products."
    subtitle    = "48 results"
    title       = "Products"
/>` ;

const ICON_CODE = `
<PageHeader icon={ MdFolder } title="…" />
<PageHeader icon={ <MdFolder className="size-5 text-primary" /> } title="…" />` ;

const RIGHT_CODE = `
<PageHeader
    icon  = { AiFillProduct }
    right = {
        <div className="flex items-center gap-2">
            <Button icon={ MdRefresh } title="Refresh" />
            <Button color="primary" icon={ MdAdd }>Add</Button>
        </div>
    }
    title = "Products"
/>` ;

const DIVIDER_CODE = `<PageHeader showDivider title="Products" />` ;

const ANIMATED_CODE = `
import SlideDown from 'oihana-next-ui/motions/SlideDown' ;

<PageHeader animated motionOptions={ { delay : 0 , start : -20 } } MotionComponent={ SlideDown } title="Notifications" />` ;

const AVATAR_CODE = `<PageHeader avatar={ <span className="font-bold">WS</span> } title="West Studio" />` ;

const NONE_CODE = `<PageHeader showAvatar={ false } title="Settings" />` ;

const THINGS_CODE = `
<ThingsPage
    addable
    addPath         = "/products/add"
    icon            = { AiFillProduct }
    path            = "app.products"
    refreshable
    showDescription
    showHeader
    url             = "products"
/>` ;

const STACK_CODE = `<PageHeader right={ … } stackBelow="2xl" title="…" />` ;

/**
 * Demo of `PageHeader`.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.pageHeader'] - Dot notation path to the demo locale.
 */
const PageHeaderDemo = ( { path = 'demo.pageHeader' } ) =>
{
    const t = useI18n( path ) ;

    const refresh = <Button icon={ MdRefresh } shape="square" size="sm" style="ghost" title={ t.refresh } /> ;

    const actions = (
        <div className="flex items-center gap-2">
            { refresh }
            <Button color="primary" icon={ MdAdd } size="sm">{ t.add }</Button>
        </div>
    ) ;

    return (
        <Container className="flex flex-col gap-6" maxWidth="max-w-5xl">

            <ExampleCard title={ t.title }>
                <div className={ FRAME }><PageHeader title={ t.products } /></div>
                <Code>{ TITLE_CODE }</Code>
            </ExampleCard>

            <ExampleCard title={ t.texts }>
                <div className={ FRAME }><PageHeader description={ t.productsText } title={ t.products } /></div>
                <div className={ FRAME }><PageHeader description={ t.productsText } subtitle={ t.results } title={ t.products } /></div>
                <Code>{ TEXTS_CODE }</Code>
            </ExampleCard>

            <ExampleCard text={ t.icon.text } title={ t.icon.title }>
                <div className={ FRAME }><PageHeader description={ t.productsText } icon={ AiFillProduct } title={ t.products } /></div>
                <div className={ FRAME }><PageHeader icon={ MdPeople } title={ t.customers } /></div>
                <div className={ FRAME }><PageHeader description={ t.week } icon={ MdDashboard } subtitle={ t.overview } title={ t.dashboard } /></div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className={ FRAME }><PageHeader icon={ MdFolder } title={ t.icon.component } /></div>
                    <div className={ FRAME }><PageHeader icon={ <MdFolder className="size-5 text-primary" /> } title={ t.icon.element } /></div>
                </div>
                <Code>{ ICON_CODE }</Code>
            </ExampleCard>

            <ExampleCard title={ t.right.title }>
                <div className={ FRAME }>
                    <PageHeader icon={ AiFillProduct } right={ <Button icon={ MdRefresh } size="sm" style="ghost">{ t.refresh }</Button> } title={ t.products } />
                </div>
                <div className={ FRAME }>
                    <PageHeader
                        icon  = { MdShoppingBag }
                        right = {
                            <div className="flex items-center gap-2">
                                { refresh }
                                <Button color="primary" icon={ MdAdd } size="sm">{ t.order }</Button>
                            </div>
                        }
                        title = { t.orders }
                    />
                </div>
                <div className={ FRAME }>
                    <PageHeader
                        icon     = { MdFolder }
                        right    = {
                            <div className="flex items-center gap-2">
                                <Badge color="success" style="soft">{ t.synced }</Badge>
                                <Button icon={ MdEdit }     shape="square" size="sm" style="ghost" title={ t.edit } />
                                <Button icon={ MdSettings } shape="square" size="sm" style="ghost" title={ t.settings } />
                            </div>
                        }
                        subtitle = { t.files }
                        title    = { t.documents }
                    />
                </div>
                <Code>{ RIGHT_CODE }</Code>
            </ExampleCard>

            <ExampleCard title={ t.divider.title }>
                <div className={ FRAME }>
                    <PageHeader description={ t.productsText } icon={ AiFillProduct } right={ <Button color="primary" icon={ MdAdd } size="sm">{ t.add }</Button> } showDivider title={ t.products } />
                    <p className="mt-2 text-sm text-base-content/60">{ t.divider.below }</p>
                </div>
                <Code>{ DIVIDER_CODE }</Code>
            </ExampleCard>

            <ExampleCard title={ t.animated.title }>
                <div className={ FRAME }>
                    <PageHeader
                        animated
                        icon            = { MdNotifications }
                        motionOptions   = { { delay : 0 , start : -20 } }
                        MotionComponent = { SlideDown }
                        right           = { <Badge color="error">3</Badge> }
                        subtitle        = { t.unread }
                        title           = { t.notifications }
                    />
                </div>
                <Code>{ ANIMATED_CODE }</Code>
            </ExampleCard>

            <ExampleCard title={ t.avatar.title }>
                <div className={ FRAME }>
                    <PageHeader
                        avatar          = { <span className="text-lg font-bold text-primary">{ t.initials }</span> }
                        avatarClassName = "bg-primary/10"
                        description     = { t.studioText }
                        subtitle        = { t.studioSubtitle }
                        title           = { t.studio }
                    />
                </div>
                <div className={ FRAME }><PageHeader avatar={ <span className="text-2xl">🧰</span> } subtitle={ t.toolsSubtitle } title={ t.tools } /></div>
                <Code>{ AVATAR_CODE }</Code>
            </ExampleCard>

            <ExampleCard title={ t.none.title }>
                <div className={ FRAME }>
                    <PageHeader
                        description = { t.settingsText }
                        right       = { <Button icon={ MdSettings } shape="square" size="sm" style="ghost" title={ t.settings } /> }
                        showAvatar  = { false }
                        title       = { t.settings }
                    />
                </div>
                <Code>{ NONE_CODE }</Code>
            </ExampleCard>

            <ExampleCard text={ t.things.text } title={ t.things.title }>
                <div className={ FRAME }><PageHeader description={ t.productsText } icon={ AiFillProduct } right={ actions } showDivider title={ t.products } /></div>
                <Code>{ THINGS_CODE }</Code>
            </ExampleCard>

            <ExampleCard text={ t.stack.text } title={ t.stack.title }>
                <Sample title={ t.stack.wide }>
                    <div className={ FRAME }><PageHeader description={ t.stack.description } icon={ MdNotifications } right={ actions } stackBelow="2xl" title={ t.notifications } /></div>
                </Sample>
                <Sample title={ t.stack.usual }>
                    <div className={ FRAME }><PageHeader description={ t.stack.description } icon={ MdNotifications } right={ actions } title={ t.notifications } /></div>
                </Sample>
                <Sample title={ t.stack.never }>
                    <div className={ FRAME }><PageHeader description={ t.stack.description } icon={ MdNotifications } right={ actions } stackBelow={ false } title={ t.notifications } /></div>
                </Sample>
                <Code>{ STACK_CODE }</Code>
            </ExampleCard>

        </Container>
    ) ;
} ;

PageHeaderDemo.displayName = 'PageHeaderDemo' ;

export default PageHeaderDemo ;
