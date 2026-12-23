'use client' ;

import HighlightedCode from './HighlightedCode' ;

const LANGUAGE = 'json' ;

/**
 * A JSON, already laid out, in colours.
 *
 * @module components/documents/text/JsonText
 *
 * @param {Object} props
 * @param {string} props.text
 * @param {boolean} [props.wrap]
 * @returns {React.JSX.Element}
 */
const JsonText = ( { text , wrap } ) => <HighlightedCode className="p-4" language={ LANGUAGE } text={ text } wrap={ wrap } /> ;

JsonText.displayName = 'JsonText' ;

export default JsonText ;
