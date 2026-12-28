import pruneTabs from './pruneTabs' ;

/**
 * The tabs with the words and figures of the bar : `labels[ id ]` before the
 * tab's own `label`, then its `id` ; `counts[ id ]` as its `count` when given.
 * Groups and their children alike.
 *
 * @param {Object[]} tabs
 * @param {Object}   [labels]
 * @param {Object}   [counts]
 * @returns {Object[]}
 */
const nameTabs = ( tabs , labels , counts ) =>
{
    if ( !labels && !counts )
    {
        return tabs ;
    }

    return tabs.map( tab =>
    {
        const label = labels?.[ tab.id ] ?? tab.label ?? tab.id ;
        const count = counts?.[ tab.id ] ;

        return {
            ...tab ,
            label ,
            ...( count === undefined || count === null ? {} : { count } ) ,
            ...( Array.isArray( tab.children ) ? { children : nameTabs( tab.children , labels , counts ) } : {} ) ,
        } ;
    } ) ;
} ;

/**
 * The tabs as a bar draws them : those the reader may see, with their words and
 * their figures.
 *
 * @module components/tabs/helpers/dressTabs
 *
 * @param {Object[]} tabs
 * @param {Object}   [options]
 * @param {Function} [options.allow] - See {@link module:components/tabs/helpers/pruneTabs}.
 * @param {Object}   [options.counts]
 * @param {Object}   [options.labels]
 * @returns {Object[]}
 */
const dressTabs = ( tabs , { allow , counts , labels } = {} ) =>
    nameTabs( typeof allow === 'function' ? pruneTabs( tabs , allow ) : ( Array.isArray( tabs ) ? tabs : [] ) , labels , counts ) ;

export default dressTabs ;
