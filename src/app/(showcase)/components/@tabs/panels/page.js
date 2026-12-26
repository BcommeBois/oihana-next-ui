'use client' ;

import Divider from '@/components/Divider' ;

import useI18n from '@/contexts/locale/useI18n' ;

import AnchoredPanelDemo from '@/demo/panels/AnchoredPanelDemo' ;
import GroupBrowserDemo  from '@/demo/panels/GroupBrowserDemo' ;
import PanelEntryDemo    from '@/demo/panels/PanelEntryDemo' ;
import ShowcasePage      from '@/demo/ShowcasePage' ;
import SidePanelDemo     from '@/demo/panels/SidePanelDemo' ;
import SplitPanelDemo    from '@/demo/panels/SplitPanelDemo' ;
import SplitViewDemo     from '@/demo/panels/SplitViewDemo' ;

/**
 * Panels showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.panels'] - Dot notation path to the page locale.
 */
const PanelShowcase = ( { path = 'app.lab.panels' } ) =>
{
    const t = useI18n( path ) ;

    return (
        <ShowcasePage path={ path }>

            <Divider>{ t.anchored }</Divider>

            <AnchoredPanelDemo />

            <Divider>{ t.side }</Divider>

            <SidePanelDemo />

            <Divider>{ t.entry }</Divider>

            <PanelEntryDemo />

            <Divider>{ t.split }</Divider>

            <SplitPanelDemo />

            <Divider>{ t.view }</Divider>

            <SplitViewDemo />

            <Divider>{ t.groups }</Divider>

            <GroupBrowserDemo />

        </ShowcasePage>
    ) ;
} ;

export default PanelShowcase ;
