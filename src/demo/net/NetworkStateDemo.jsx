'use client' ;

/**
 * NetworkStateDemo — `NetworkState`, a light that shows whether the browser is
 * online.
 *
 * @module demo/net/NetworkStateDemo
 */

import Badge        from '@/components/Badge' ;
import Button       from '@/components/Button' ;
import NetworkState , { XS , SM , MD , LG , XL } from '@/components/net/NetworkState' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Code        from '@/demo/Code' ;
import ExampleCard from '@/demo/ExampleCard' ;
import PropsTable  from '@/demo/PropsTable' ;
import Sample      from '@/demo/Sample' ;

const SIZES = [ XS , SM , MD , LG , XL ] ;

const FRAME = 'rounded-box bg-base-100 p-4 shadow-sm' ;

const CODE = `
<NetworkState
    offlineLabel = { t.offlineLabel }
    offlineText  = { t.offline }
    onlineLabel  = { t.onlineLabel }
    onlineText   = { t.online }
/>
` ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.network.state'] - Dot notation path to the demo locale.
 */
const NetworkStateDemo = ( { path = 'demo.network.state' } ) =>
{
    const t = useI18n( path ) ;

    const { labels , live , props : options , texts , type , uses } = t ;
    const { badges , banner , footer , menu , navbar , system } = uses ;

    const words =
    {
        offlineLabel : labels.offlineLabel ,
        offlineText  : labels.offline ,
        onlineLabel  : labels.onlineLabel ,
        onlineText   : labels.online ,
    } ;

    const rows =
    [
        { name : 'size'                       , text : options.size        , type : 'string'  } ,
        { name : 'showType'                   , text : options.showType    , type : 'boolean' } ,
        { name : 'onlineText / offlineText'   , text : options.onlineText  , type : 'string'  } ,
        { name : 'onlineLabel / offlineLabel' , text : options.onlineLabel , type : 'string'  } ,
        { name : 'path'                       , text : options.path        , type : 'string'  } ,
        { name : 'className'                  , text : options.className   , type : 'string'  } ,
    ] ;

    return (
        <div className="grid items-start gap-6 lg:grid-cols-2">

            <ExampleCard title={ t.sizes }>
                <div className="flex flex-wrap items-end gap-6">
                    { SIZES.map( size => (
                        <Sample className="items-center" key={ size } title={ `\`${ size }\`` }>
                            <NetworkState { ...words } size={ size } />
                        </Sample>
                    ) ) }
                </div>
            </ExampleCard>

            <ExampleCard text={ type.text } title={ type.title }>
                <div className="flex flex-wrap items-end gap-6">
                    { SIZES.map( size => (
                        <Sample className="items-center" key={ size } title={ `\`${ size }\`` }>
                            <NetworkState { ...words } showType size={ size } />
                        </Sample>
                    ) ) }
                </div>
            </ExampleCard>

            <ExampleCard text={ texts.text } title={ texts.title }>
                <Sample title={ texts.usual }>
                    <NetworkState className="self-start" size={ LG } />
                </Sample>
                <Sample title={ texts.own }>
                    <NetworkState { ...words } className="self-start" offlineText={ texts.offline } onlineText={ texts.online } size={ LG } />
                </Sample>
                <Code>{ CODE }</Code>
            </ExampleCard>

            <ExampleCard text={ live.text } title={ live.title }>
                <div className={ `${ FRAME } flex flex-col gap-3 text-sm` }>
                    <div className="flex items-center justify-between">
                        <span>{ live.state }</span>
                        <NetworkState { ...words } size={ XL } />
                    </div>
                    <div className="flex items-center justify-between">
                        <span>{ live.type }</span>
                        <NetworkState { ...words } showType size={ XL } />
                    </div>
                </div>
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" title={ uses.title }>
                <div className="grid items-start gap-8 md:grid-cols-2">

                    <Sample title={ navbar.title }>
                        <div className="navbar rounded-box bg-base-100 shadow-sm">
                            <span className="flex-1 px-2 text-xl font-semibold">{ navbar.brand }</span>
                            <Button size="sm" style="ghost">{ navbar.dashboard }</Button>
                            <Button size="sm" style="ghost">{ navbar.settings }</Button>
                            <NetworkState { ...words } showType size={ SM } />
                        </div>
                    </Sample>

                    <Sample title={ system.title }>
                        <div className={ `${ FRAME } flex flex-col gap-3 text-sm` }>
                            <div className="flex items-center justify-between">
                                <span>{ system.network }</span>
                                <NetworkState { ...words } showType size={ SM } />
                            </div>
                            <div className="flex items-center justify-between">
                                <span>{ system.server }</span>
                                <Badge color="success">{ system.fine }</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span>{ system.database }</span>
                                <Badge color="success">{ system.fine }</Badge>
                            </div>
                        </div>
                    </Sample>

                    <Sample title={ footer.title }>
                        <footer className={ `${ FRAME } flex items-center justify-center gap-2 text-sm` }>
                            <NetworkState { ...words } size={ XS } />
                            <span>{ footer.text }</span>
                        </footer>
                    </Sample>

                    <Sample title={ banner.title }>
                        <div className="alert alert-warning">
                            <NetworkState { ...words } size={ SM } />
                            <div>
                                <p className="font-bold">{ banner.head }</p>
                                <p className="text-xs">{ banner.text }</p>
                            </div>
                        </div>
                    </Sample>

                    <Sample title={ badges.title }>
                        <div className="flex flex-wrap gap-2">
                            <Badge className="gap-2" color="primary">
                                <NetworkState { ...words } size={ XS } />
                                { badges.live }
                            </Badge>
                            <Badge className="gap-2" color="neutral">
                                <NetworkState { ...words } showType size={ XS } />
                                { badges.connected }
                            </Badge>
                            <Badge className="gap-2" style="ghost">
                                <NetworkState { ...words } size={ XS } />
                                { badges.wifi }
                            </Badge>
                        </div>
                    </Sample>

                    <Sample title={ menu.title }>
                        <ul className="menu menu-sm w-56 rounded-box bg-base-100 shadow-sm">
                            <li>
                                <button className="justify-between" type="button">
                                    { menu.profile }
                                    <Badge size="sm">{ menu.fresh }</Badge>
                                </button>
                            </li>
                            <li><button type="button">{ menu.settings }</button></li>
                            <li>
                                <div className="flex cursor-default items-center justify-between">
                                    { menu.connection }
                                    <NetworkState { ...words } showType size={ XS } />
                                </div>
                            </li>
                            <li><button type="button">{ menu.logout }</button></li>
                        </ul>
                    </Sample>

                </div>
            </ExampleCard>

            <div className="lg:col-span-2">
                <PropsTable rows={ rows } />
            </div>

        </div>
    ) ;
} ;

NetworkStateDemo.displayName = 'NetworkStateDemo' ;

export default NetworkStateDemo ;
