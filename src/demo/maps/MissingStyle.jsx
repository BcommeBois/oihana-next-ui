'use client' ;

import Alert from '@/components/Alert' ;

import useI18n from '@/contexts/locale/useI18n' ;

import RichText from '@/demo/RichText' ;

/**
 * What a map demo shows when no map style is set.
 *
 * @module demo/maps/MissingStyle
 *
 * @param {Object} props
 * @param {string} [props.path='demo.maps.common'] - Dot notation path to the demo locale.
 */
const MissingStyle = ( { path = 'demo.maps.common' } ) =>
{
    const { missing } = useI18n( path ) ;

    return <Alert level="warning"><span><RichText>{ missing }</RichText></span></Alert> ;
} ;

MissingStyle.displayName = 'MissingStyle' ;

export default MissingStyle ;
