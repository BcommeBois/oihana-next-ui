'use client' ;

/**
 * PhotoRatingPanel — the panel of a `custom` criterion : a minimum rating.
 *
 * @module demo/filters/PhotoRatingPanel
 */

import AnchoredPanel from '@/components/panels/AnchoredPanel' ;
import Button        from '@/components/Button' ;

/**
 * The ratings offered.
 * @type {number[]}
 */
const RATINGS = [ 1 , 2 , 3 , 4 , 5 ] ;

/**
 * @param {Object}          props - What `renderPanel` receives from `FilterBar`.
 * @param {React.RefObject} props.anchorRef
 * @param {boolean}         props.isOpen
 * @param {Function}        props.onChange
 * @param {Function}        props.onClose
 * @param {?number}         props.value
 */
const PhotoRatingPanel = ( { anchorRef , isOpen , onChange , onClose , value } ) =>
{
    const choose = ( rating ) =>
    {
        onChange( rating === value ? null : rating ) ;
        onClose() ;
    } ;

    return (
        <AnchoredPanel anchorRef={ anchorRef } isOpen={ isOpen } onClose={ onClose } panelHeight={ 90 } title="Note minimale">
            <div className="flex flex-col gap-2 p-3">
                <p className="text-xs text-base-content/60">Au moins…</p>
                <div className="flex gap-1.5">
                    { RATINGS.map( rating => (
                        <Button
                            aria-pressed = { rating === value }
                            color        = { rating === value ? 'primary' : undefined }
                            key          = { rating }
                            onClick      = { () => choose( rating ) }
                            shape        = "square"
                            size         = "sm"
                        >
                            { rating }
                        </Button>
                    ) ) }
                </div>
            </div>
        </AnchoredPanel>
    ) ;
} ;

PhotoRatingPanel.displayName = 'PhotoRatingPanel' ;

export default PhotoRatingPanel ;
