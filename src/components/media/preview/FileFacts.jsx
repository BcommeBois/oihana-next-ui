import formatMediaTime from '../../../helpers/players/formatMediaTime' ;

/**
 * What was read of a file, after its weight in a list : its length, and that this
 * browser cannot play it.
 *
 * @module components/media/preview/FileFacts
 *
 * @param {Object} props
 * @param {?Object} [props.info] - What {@link module:helpers/media/readMediaInfo} said.
 * @param {string} [props.unplayable='not playable in this browser']
 * @returns {React.JSX.Element}
 */
const FileFacts = ( { info , unplayable = 'not playable in this browser' } ) => (
    <>
        { info?.duration ? ` · ${ formatMediaTime( info.duration ) }` : null }
        { info?.playable === false && <span className="badge badge-warning badge-xs ms-1">{ unplayable }</span> }
    </>
) ;

FileFacts.displayName = 'FileFacts' ;

export default FileFacts ;
