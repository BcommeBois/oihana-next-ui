/**
 * The options that every sortable component shares, for `PropsTable`.
 *
 * @module demo/sortable/sortableProps
 *
 * @param {Object} shared - The texts of `demo.shared.sortable`.
 * @returns {Object} The rows, by option.
 */
const sortableProps = shared =>
({
    disabled     : { name : 'disabled'             , text : shared.disabled     , type : 'boolean' } ,
    getItemId    : { name : 'getItemId'            , text : shared.getItemId    , type : 'function' } ,
    getItemLabel : { name : 'getItemLabel'         , text : shared.getItemLabel , type : '( item ) => string' } ,
    items        : { name : 'items / defaultItems' , text : shared.items        , type : 'Array' } ,
    onReorder    : { name : 'onReorder'            , text : shared.onReorder    , type : '( items , { from , to , item } ) => void | Promise' } ,
    renderItem   : { name : 'renderItem'           , text : shared.renderItem   , type : '( item , index ) => element' } ,
}) ;

export default sortableProps ;
