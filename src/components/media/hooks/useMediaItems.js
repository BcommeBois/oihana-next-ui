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
 * @param {ReadonlyArray<import('../../../helpers/players/embedServices').EmbedService>} [services] - Those whose player is known.
 * @returns {import('../MediaViewer').MediaViewerItem[]}
 *
 * @example
 * ```jsx
 * const files = useMediaItems( medias , true ) ;
 * ```
 */
const useMediaItems = ( items , schema , services ) =>
{
    const { addressOf , prefer } = typeof schema === 'object' && schema !== null ? schema : {} ;

    const reading = Boolean( schema ) ;

    return useMemo( () => ( reading ? items.map( item => fromSchema( item , { addressOf , prefer , services } ) ).filter( Boolean ) : items ) , [ addressOf , items , prefer , reading , services ] ) ;
} ;

export default useMediaItems ;
