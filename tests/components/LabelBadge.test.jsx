import '../support/react' ;

import { expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import LabelBadge from '../../src/components/LabelBadge' ;

test( 'the text colours it is given win over the computed ones' , () =>
{
    const html = renderToStaticMarkup( <LabelBadge color="#FACC15" label="a" labelColor="#1E293B" labelTextColor="#abcdef" textColor="#123456" value="b" /> ) ;

    expect( html ).toContain( 'background-color:#1E293B;color:#abcdef' ) ;
    expect( html ).toContain( 'background-color:#FACC15;color:#123456' ) ;
} ) ;
