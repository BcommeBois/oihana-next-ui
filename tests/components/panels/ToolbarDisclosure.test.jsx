import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import { withLocale } from '../../support/locale' ;

import FilterSettingsButton from '../../../src/components/filters/FilterSettingsButton' ;
import ToolbarDisclosure    from '../../../src/components/panels/ToolbarDisclosure' ;

const render = element => renderToStaticMarkup( withLocale( {} , element ) ) ;

describe( 'ToolbarDisclosure' , () =>
{
    test( 'a folded bar is out of reach, an open one is not' , () =>
    {
        expect( render( <ToolbarDisclosure><button type="button">A</button></ToolbarDisclosure> ) ).toContain( 'inert=""' ) ;
        expect( render( <ToolbarDisclosure defaultOpen><button type="button">A</button></ToolbarDisclosure> ) ).not.toContain( 'inert' ) ;
    } ) ;

    test( 'the tooltip of the settings is not drawn in the bar, which would cut it' , () =>
    {
        const html = render( <FilterSettingsButton options={ [ { id : 'a' , label : 'A' } ] } /> ) ;

        expect( html ).toContain( 'aria-label="Choose the filters to show"' ) ;
        expect( html ).not.toContain( 'data-tip' ) ;
    } ) ;
} ) ;
