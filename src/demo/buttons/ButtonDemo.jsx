'use client' ;

/**
 * ButtonDemo — the ready-made buttons, the busy and loading states, the joined
 * buttons and `SwapButton`.
 *
 * @module demo/buttons/ButtonDemo
 */

import { useCallback , useRef , useState } from 'react' ;

import { MdCheck , MdClose , MdLock , MdLockOpen , MdSave , MdVisibility , MdVisibilityOff } from 'react-icons/md' ;

import Button from '@/components/Button' ;

import AddButton        from '@/components/buttons/AddButton' ;
import ClearButton      from '@/components/buttons/ClearButton' ;
import CopyButton       from '@/components/buttons/CopyButton' ;
import DownloadButton   from '@/components/buttons/DownloadButton' ;
import InputClearButton from '@/components/buttons/InputClearButton' ;
import LessButton       from '@/components/buttons/LessButton' ;
import MoreButton       from '@/components/buttons/MoreButton' ;
import RefreshButton    from '@/components/buttons/RefreshButton' ;
import RemoveButton     from '@/components/buttons/RemoveButton' ;
import RevokeButton     from '@/components/buttons/RevokeButton' ;
import SaveButton       from '@/components/buttons/SaveButton' ;
import SwapButton       from '@/components/buttons/SwapButton' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import RichText    from '@/demo/RichText' ;
import Sample      from '@/demo/Sample' ;

const COLORS = [ 'primary' , 'secondary' , 'accent' , 'neutral' , 'info' , 'success' , 'warning' , 'error' ] ;
const SIZES  = [ 'xl' , 'lg' , 'md' , 'sm' , 'xs' ] ;

// How long the busy button stays disabled, as an action in flight would.
const BUSY_DELAY = 1500 ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.buttons.button'] - Dot notation path to the demo locale.
 */
const ButtonDemo = ( { path = 'demo.buttons.button' } ) =>
{
    const t = useI18n( path ) ;

    const { actions , busy : busyText , join , loading : loadingText , swap } = t ;

    const [ isVisible, setIsVisible ] = useState( false ) ;
    const [ isLocked, setIsLocked ]   = useState( true ) ;

    const [ busy         , setBusy         ] = useState( false ) ;
    const [ disabledBusy , setDisabledBusy ] = useState( false ) ;
    const [ loading      , setLoading      ] = useState( false ) ;
    const [ mounts  , setMounts  ] = useState( 0 ) ;
    const lastNode = useRef( null ) ;

    // A stable ref callback runs once per DOM node : a new node means the button
    // was destroyed and recreated. The first mount is not a recreation.
    const countMounts = useCallback( ( node ) =>
    {
        if ( node && node !== lastNode.current )
        {
            lastNode.current = node ;
            setMounts( count => count + 1 ) ;
        }
    } , [] ) ;

    const runBusy = () =>
    {
        setBusy( true ) ;
        setTimeout( () => setBusy( false ) , BUSY_DELAY ) ;
    } ;

    const runDisabled = () =>
    {
        setDisabledBusy( true ) ;
        setTimeout( () => setDisabledBusy( false ) , BUSY_DELAY ) ;
    } ;

    const runLoading = () =>
    {
        setLoading( true ) ;
        setTimeout( () => setLoading( false ) , BUSY_DELAY ) ;
    } ;

    return (
        <div className="flex flex-col gap-6">

            <ExampleCard text={ actions.text } title={ actions.title }>
                <div className="flex flex-wrap items-center gap-3">
                    { SIZES.map( size => <AddButton key={ size } size={ size } /> ) }
                    { SIZES.map( size => <SaveButton key={ size } size={ size } /> ) }
                    { SIZES.map( size => <CopyButton key={ size } size={ size } /> ) }
                </div>
                <div className="flex flex-wrap items-center gap-3">
                    { COLORS.map( color => <RemoveButton color={ color } key={ color } /> ) }
                    { COLORS.map( color => <DownloadButton color={ color } key={ color } style="outline" /> ) }
                </div>
                <div className="flex flex-wrap items-center gap-3">
                    { COLORS.map( color => <RevokeButton color={ color } key={ color } /> ) }
                </div>
            </ExampleCard>

            <ExampleCard text={ busyText.text } title={ busyText.title }>
                <div className="flex flex-wrap items-center gap-4">
                    <Button busy={ busy } color="primary" icon={ MdSave } onClick={ runBusy } ref={ countMounts } tooltip={ t.save }>
                        { busy ? t.saving : 'busy' }
                    </Button>
                    <Button color="neutral" disabled={ disabledBusy } icon={ MdSave } onClick={ runDisabled } tooltip={ t.save }>
                        { disabledBusy ? t.saving : 'disabled' }
                    </Button>
                    <span className="text-sm tabular-nums text-base-content/70">
                        <RichText values={ [ Math.max( mounts - 1 , 0 ) ] }>{ busyText.count }</RichText>
                    </span>
                </div>
            </ExampleCard>

            <ExampleCard text={ loadingText.text } title={ loadingText.title }>
                <div className="flex flex-wrap items-center gap-4">
                    <Button color="primary" icon={ MdSave } loading={ loading } loadingLabel={ t.saving } onClick={ runLoading } tooltip={ t.save }>
                        { t.save }
                    </Button>
                    { SIZES.map( size => (
                        <Button color="secondary" icon={ MdSave } key={ size } loading={ loading } onClick={ runLoading } size={ size }>{ size }</Button>
                    ) ) }
                </div>
            </ExampleCard>

            <ExampleCard title={ join.title }>
                <div className="flex flex-wrap gap-6">
                    <div className="join">
                        <LessButton className="join-item" color="neutral" />
                        <MoreButton className="join-item" color="neutral" />
                        <InputClearButton className="join-item" color="error" style="soft" />
                    </div>
                    <div className="join">
                        <RefreshButton className="join-item" color="info" />
                        <ClearButton className="join-item" color="warning" />
                    </div>
                </div>
            </ExampleCard>

            <ExampleCard title={ swap.title }>
                <div className="flex flex-wrap gap-8">
                    <Sample className="items-center" title={ swap.visibility }>
                        <SwapButton checked={ isVisible } off={ <MdVisibilityOff /> } on={ <MdVisibility /> } onChange={ () => setIsVisible( !isVisible ) } size="lg" title={ swap.visibility } />
                    </Sample>
                    <Sample className="items-center" title={ swap.lock }>
                        <SwapButton checked={ isLocked } color="warning" off={ <MdLockOpen /> } on={ <MdLock /> } onChange={ () => setIsLocked( !isLocked ) } size="lg" title={ swap.lock } />
                    </Sample>
                    <Sample className="items-center" title={ swap.disabled }>
                        <SwapButton disabled off={ <MdClose /> } on={ <MdCheck /> } title={ swap.disabled } />
                    </Sample>
                </div>
            </ExampleCard>

        </div>
    ) ;
} ;

ButtonDemo.displayName = 'ButtonDemo' ;

export default ButtonDemo ;
