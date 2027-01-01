'use client' ;

/**
 * ChoiceTilesDemo — `ChoiceTiles` and `ChoiceTile`, to choose among a few answers.
 *
 * @module demo/choices/ChoiceTilesDemo
 */

import { useState } from 'react' ;

import
{
    MdCardGiftcard     as GiftIcon ,
    MdFlight           as TravelIcon ,
    MdHome             as HomeIcon ,
    MdInventory2       as LockerIcon ,
    MdLocalFlorist     as GardenIcon ,
    MdLocalShipping    as DeliveryIcon ,
    MdMenuBook         as ReadingIcon ,
    MdMusicNote        as MusicIcon ,
    MdRestaurant       as CookingIcon ,
    MdSportsBasketball as SportIcon ,
    MdStorefront       as StoreIcon ,
}
from 'react-icons/md' ;

import Button      from '@/components/Button' ;
import ChoiceTile  from '@/components/choices/ChoiceTile' ;
import ChoiceTiles from '@/components/choices/ChoiceTiles' ;
import FormZone    from '@/components/layouts/FormZone' ;
import Modal       from '@/components/modals/Modal' ;
import useModal    from '@/components/modals/hooks/useModal' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import Sample      from '@/demo/Sample' ;

import cn from '@/themes/helpers/cn' ;

/** The ground of a dialog, where a zone is meant to sit. */
const GROUND = 'rounded-box bg-base-100 p-4' ;

const DELIVERIES =
[
    { Icon : HomeIcon   , value : 'home'   } ,
    { Icon : StoreIcon  , value : 'store'  } ,
    { Icon : LockerIcon , value : 'locker' } ,
] ;

const INTERESTS =
[
    { color : 'bg-error/15 text-error'         , Icon : CookingIcon , value : 'cooking' } ,
    { color : 'bg-success/15 text-success'     , Icon : GardenIcon  , value : 'garden'  } ,
    { color : 'bg-secondary/15 text-secondary' , Icon : MusicIcon   , value : 'music'   } ,
    { color : 'bg-primary/15 text-primary'     , Icon : ReadingIcon , value : 'reading' } ,
    { color : 'bg-warning/15 text-warning'     , Icon : SportIcon   , value : 'sport'   } ,
    { color : 'bg-info/15 text-info'           , Icon : TravelIcon  , value : 'travel'  } ,
] ;

const RHYTHMS = [ 'daily' , 'weekly' , 'monthly' ] ;

const GARMENT_SIZES = [ 'S' , 'M' , 'L' , 'XL' ].map( value => ( { label : value , value } ) ) ;

/** An icon on a square of its colour. */
const Mark = ( { color = 'bg-base-content/10 text-base-content/70' , Icon } ) => (
    <span className={ cn( 'grid size-8 place-items-center rounded-field' , color ) }><Icon size={ 20 } /></span>
) ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.choices.tiles'] - Dot notation path to the demo locale.
 */
const ChoiceTilesDemo = ( { path = 'demo.choices.tiles' } ) =>
{
    const { delivery , dialog , disabled , error , garment , interests , long , rhythm , single , stacked , zone } = useI18n( path ) ;

    const { modalRef , open } = useModal() ;

    const [ carrier , setCarrier ] = useState( 'home' ) ;
    const [ gift    , setGift    ] = useState( false ) ;
    const [ liked   , setLiked   ] = useState( [ 'music' ] ) ;
    const [ missing , setMissing ] = useState() ;
    const [ pace    , setPace    ] = useState( 'weekly' ) ;
    const [ plan    , setPlan    ] = useState( 'word' ) ;
    const [ size    , setSize    ] = useState( 'M' ) ;

    const deliveries = DELIVERIES.map( ( { Icon , value } ) => ( { helper : delivery[ `${ value }Help` ] , label : delivery[ value ] , mark : <Mark Icon={ Icon } /> , value } ) ) ;

    const likes = INTERESTS.map( ( { value , ...mark } ) => ( { label : interests[ value ] , mark : <Mark { ...mark } /> , value } ) ) ;

    return (
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">

            <ExampleCard text={ delivery.text } title={ delivery.title }>
                <ChoiceTiles helper={ delivery.helper } label={ delivery.label } onChange={ setCarrier } options={ deliveries } value={ carrier } />
            </ExampleCard>

            <ExampleCard text={ interests.text } title={ interests.title }>
                <ChoiceTiles columns={ 2 } label={ interests.label } multiple onChange={ setLiked } options={ likes } value={ liked } />
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" title={ rhythm.title }>
                <ChoiceTiles
                    columns  = { 3 }
                    label    = { rhythm.label }
                    onChange = { setPace }
                    options  = { RHYTHMS.map( value => ( { helper : rhythm[ `${ value }Help` ] , label : rhythm[ value ] , value } ) ) }
                    value    = { pace }
                />
            </ExampleCard>

            <ExampleCard text={ zone.text } title={ zone.title }>
                <div className={ GROUND }>
                    <FormZone icon={ DeliveryIcon } title={ delivery.label }>
                        <ChoiceTiles aria-label={ delivery.label } onChange={ setCarrier } options={ deliveries } value={ carrier } />
                    </FormZone>
                </div>
            </ExampleCard>

            <ExampleCard title={ long.title }>
                <ChoiceTiles
                    label    = { long.label }
                    onChange = { setPlan }
                    options  =
                    { [
                        { helper : long.help , label : long.word     , mark : <Mark Icon={ ReadingIcon } /> , value : 'word'     } ,
                        { helper : long.help , label : long.sentence , mark : <Mark Icon={ GiftIcon } />    , value : 'sentence' } ,
                    ] }
                    value    = { plan }
                />
            </ExampleCard>

            <ExampleCard text={ garment.text } title={ garment.title }>
                <ChoiceTiles
                    gridClassName = "grid-cols-2"
                    label         = { garment.label }
                    onChange      = { setSize }
                    options       = { [ ...GARMENT_SIZES , { className : 'col-span-2' , label : garment.measure , value : 'measure' } ] }
                    value         = { size }
                />
            </ExampleCard>

            <ExampleCard text={ stacked.text } title={ stacked.title }>
                <ChoiceTiles
                    columns  = { 3 }
                    label    = { delivery.label }
                    onChange = { setCarrier }
                    options  = { DELIVERIES.map( ( { Icon , value } ) => ( { label : stacked[ value ] , mark : <Icon size={ 24 } /> , value } ) ) }
                    stacked
                    value    = { carrier }
                />
            </ExampleCard>

            <ExampleCard text={ error.text } title={ error.title }>
                <ChoiceTiles
                    error    = { missing ? undefined : error.message }
                    helper   = { delivery.helper }
                    label    = { delivery.label }
                    onChange = { setMissing }
                    options  = { deliveries }
                    value    = { missing }
                />
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" title={ disabled.title }>
                <div className="grid gap-6 md:grid-cols-2">
                    <Sample title={ disabled.one }>
                        <ChoiceTiles
                            aria-label = { delivery.label }
                            onChange   = { setCarrier }
                            options    = { deliveries.map( option => ( { ...option , disabled : option.value === 'locker' } ) ) }
                            value      = { carrier }
                        />
                    </Sample>
                    <Sample title={ disabled.all }>
                        <ChoiceTiles aria-label={ delivery.label } disabled options={ deliveries } value="home" />
                    </Sample>
                </div>
            </ExampleCard>

            <ExampleCard title={ single.title }>
                <ChoiceTile checked={ gift } helper={ single.giftHelp } label={ single.gift } mark={ <Mark Icon={ GiftIcon } /> } onChange={ setGift } />
            </ExampleCard>

            <ExampleCard text={ dialog.text } title={ dialog.title }>
                <div>
                    <Button color="primary" onClick={ open }>{ dialog.open }</Button>
                </div>
            </ExampleCard>

            <Modal maxWidth="max-w-md" ref={ modalRef } title={ dialog.modal }>
                <div className="flex flex-col gap-4 p-2">
                    <FormZone icon={ DeliveryIcon } title={ delivery.label }>
                        <ChoiceTiles aria-label={ delivery.label } onChange={ setCarrier } options={ deliveries } value={ carrier } />
                    </FormZone>
                    <FormZone title={ interests.label }>
                        <ChoiceTiles aria-label={ interests.label } multiple onChange={ setLiked } options={ likes } value={ liked } />
                    </FormZone>
                </div>
            </Modal>

        </div>
    ) ;
} ;

ChoiceTilesDemo.displayName = 'ChoiceTilesDemo' ;

export default ChoiceTilesDemo ;
