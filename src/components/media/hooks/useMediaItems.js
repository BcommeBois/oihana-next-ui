'use client' ;

import { useMemo } from 'react' ;

import fromSchema from '../../../helpers/media/fromSchema' ;

/**
 * The files of a viewer, read out of schema.org medias when they are.
 *
 * @module components/media/hooks/useMediaItems
 *
 * @param {Object[]} items
 * @param {boolean|{ addressOf : Function , prefer : string }} schema - `true`, or the options of {@link module:helpers/media/fromSchema}.
 * @returns {import('../MediaViewer').MediaViewerItem[]}
 *
 * @example
 * ```jsx
 * const files = useMediaItems( medias , true ) ;
 * ```
 */
const useMediaItems = ( items , schema ) =>
{
    const { addressOf , prefer } = typeof schema === 'object' && schema !== null ? schema : {} ;

    const reading = Boolean( schema ) ;

    return useMemo( () => ( reading ? items.map( item => fromSchema( item , { addressOf , prefer } ) ).filter( Boolean ) : items ) , [ addressOf , items , prefer , reading ] ) ;
} ;

export default useMediaItems ;
