import styles from './styles/rail.module.css' ;

/**
 * The icon of an entry, or the first letter of its name : in a menu of icons, an entry without
 * one would be a blank.
 *
 * @module display/ui/rail/RailIcon
 *
 * @param {Object} props
 * @param {React.ComponentType<{ size ?: number }>} [props.Icon]
 * @param {string} [props.label] - The name, for the entries that need their letter.
 */
const RailIcon = ( { Icon , label } ) =>
{
    if ( Icon )
    {
        return <Icon aria-hidden className={ styles.icon } size="1.25rem" /> ;
    }

    return label ? <span aria-hidden className={ styles.letter }>{ [ ...label ][ 0 ] }</span> : null ;
} ;

export default RailIcon ;
