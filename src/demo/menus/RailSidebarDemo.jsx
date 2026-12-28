'use client' ;

/**
 * RailSidebarDemo — the side menu that folds into icons, in a frame : its width decides what it
 * shows, whatever the screen the showcase is seen on.
 *
 * @module demo/menus/RailSidebarDemo
 */

import { useEffect , useRef , useState } from 'react' ;

import { MdRefresh } from 'react-icons/md' ;

import Button from '@/components/Button' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ChoiceRow from '@/demo/ChoiceRow' ;
import RichText  from '@/demo/RichText' ;

import useStoredValue from '@/hooks/useStoredValue' ;

import { SETTINGS_KEY }            from './railSidebar/keys' ;
import { DEFAULTS , PREVIEW_PATH } from './railSidebar/settings' ;

const HEIGHT = 720 ;

const WIDTHS = [ '375' , '768' , '1280' ] ;

const CHOICES = { active : [ 'notch' , 'pill' , 'line' ] , toggle : [ 'footer' , 'edge' ] } ;

const SWITCHES = [ 'exclusive' , 'version' ] ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.menus.railSidebar'] - Dot notation path to the demo locale.
 */
const RailSidebarDemo = ( { path = 'demo.menus.railSidebar' } ) =>
{
    const t = useI18n( path ) ;

    const frame = useRef( null ) ;
    const room  = useRef( null ) ;

    const [ scale , setScale ] = useState( 1 ) ;
    const [ width , setWidth ] = useState( '1280' ) ;

    const [ stored , save ] = useStoredValue( SETTINGS_KEY , DEFAULTS , { cookie : false } ) ;

    const settings = { ...DEFAULTS , ...stored } ;

    // The frame keeps its width, and is drawn smaller when the page has less.
    useEffect( () =>
    {
        const node = room.current ;

        const fit = () => setScale( Math.min( 1 , node.clientWidth / Number( width ) ) ) ;

        const observer = new ResizeObserver( fit ) ;

        observer.observe( node ) ;

        return () => observer.disconnect() ;
    }
    , [ width ] ) ;

    return (
        <div className="card bg-base-200 shadow-xl">
            <div className="card-body gap-6">

                <h2 className="card-title block"><RichText>{ t.title }</RichText></h2>

                <p className="text-sm text-base-content/70"><RichText>{ t.text }</RichText></p>

                <div className="flex flex-col gap-3">
                    <ChoiceRow label={ t.width } onChange={ setWidth } options={ WIDTHS } value={ width } />
                    { Object.entries( CHOICES ).map( ( [ name , options ] ) => (
                        <ChoiceRow key={ name } label={ name } onChange={ value => save( { ...settings , [ name ] : value } ) } options={ options } value={ settings[ name ] } />
                    ) ) }
                    { SWITCHES.map( name => (
                        <label className="flex w-fit items-center gap-3 text-sm" key={ name }>
                            <input checked={ settings[ name ] } className="toggle toggle-sm toggle-primary" onChange={ event => save( { ...settings , [ name ] : event.target.checked } ) } type="checkbox" />
                            <span><RichText>{ t[ name ] }</RichText></span>
                        </label>
                    ) ) }
                    <Button className="w-fit" onClick={ () => frame.current?.contentWindow?.location.reload() } size="sm">
                        <MdRefresh aria-hidden size={ 18 } />
                        { t.reload }
                    </Button>
                </div>

                <div className="overflow-hidden" ref={ room } style={ { height : HEIGHT * scale } }>
                    <iframe
                        // Not a border : it would take its pixels from the width of the page.
                        className = "block origin-top-left rounded-box outline -outline-offset-1 outline-base-300"
                        ref       = { frame }
                        src       = { `${ PREVIEW_PATH }/home` }
                        style     = { { height : HEIGHT , transform : `scale(${ scale })` , width : Number( width ) } }
                        title     = { t.frame }
                    />
                </div>

                <p className="text-sm text-base-content/70"><RichText>{ t.hint }</RichText></p>

            </div>
        </div>
    ) ;
} ;

RailSidebarDemo.displayName = 'RailSidebarDemo' ;

export default RailSidebarDemo ;
