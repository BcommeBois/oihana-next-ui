/**
 * The logo of the folding side menu : one drawing beside the names, another above the icons.
 * Both are in the page and the styles show one, so that the first display is the right one.
 *
 * @module display/ui/rail/RailLogo
 */

import NextLink from 'next/link' ;

import cn from '../../../themes/helpers/cn' ;

import ThemedImage from '../../../components/images/ThemedImage' ;

import useConfig from '../../../contexts/config/useConfig' ;

import styles from './styles/rail.module.css' ;

const Picture = ( { className , dark , imageClassName , light } ) =>
(
    <span className={ cn( 'relative block' , className ) }>
        <ThemedImage
            alt       = ""
            className = { cn( 'object-contain select-none pointer-events-none' , imageClassName ) }
            dark      = { dark }
            draggable = { false }
            fill      = { true }
            src       = { light }
        />
    </span>
) ;

/**
 * @param {Object}   props
 * @param {React.ComponentType<{ compact : boolean }>} [props.Logo] - The application's own drawing.
 * @param {string}   props.label     - The name of the link.
 * @param {Function} [props.onClick]
 * @param {string}   [props.path='ui.logo'] - Config context path.
 */
const RailLogo = ( { label , Logo , onClick , path = 'ui.logo' } ) =>
{
    const { compact , containerClassName , dark , href , imageClassName , light , show } = useConfig( path ) ?? {} ;

    if ( show === false || ( !Logo && !light ) )
    {
        return null ;
    }

    return (
        <NextLink aria-label={ label } className={ styles.logo } href={ href ?? '/' } onClick={ onClick }>
            <span className={ styles.wide }>
                { Logo
                    ? <Logo compact={ false } />
                    : <Picture className={ cn( 'h-10 w-40' , containerClassName ) } dark={ dark } imageClassName={ imageClassName } light={ light } /> }
            </span>
            <span className={ styles.compact }>
                { Logo
                    ? <Logo compact />
                    : <Picture className={ cn( 'size-10' , compact?.containerClassName ) } dark={ compact ? compact.dark : dark } imageClassName={ imageClassName } light={ compact?.light ?? light } /> }
            </span>
        </NextLink>
    ) ;
} ;

export default RailLogo ;
