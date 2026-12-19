'use client' ;

import { createContext } from 'react' ;

import { FIELD_LABEL_WIDE } from './fieldLabelWidths' ;

/**
 * What a {@link module:components/tables/FieldTable} tells its rows : the
 * width of the label column, so a row written by hand matches the others.
 *
 * @module components/tables/FieldTableContext
 *
 * @type {React.Context<{ labelWidth : string }>}
 */
const FieldTableContext = createContext( { labelWidth : FIELD_LABEL_WIDE } ) ;

export default FieldTableContext ;
