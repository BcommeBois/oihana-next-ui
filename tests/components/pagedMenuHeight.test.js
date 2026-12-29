import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { measureTallest } from '../../src/components/menus/useSameHeight' ;

describe( 'the same height at each level of a PagedMenu' , () =>
{
    test( 'is the one of the tallest, read on a copy with one level open at a time' , () =>
    {
        const names = [] ;
        const steps = [] ;

        const group = ( name , ...inner ) =>
        {
            const self = { contains : other => other === self || inner.includes( other ) , name , open : true } ;
            self.querySelector = () => ( { setAttribute : ( _ , value ) => names.push( value ) , textContent : name } ) ;
            return self ;
        } ;

        const phones   = group( 'Phones' ) ;
        const products = group( 'Products' , phones ) ;
        const about    = group( 'About' ) ;
        const groups   = [ products , phones , about ] ;

        const heights = { '' : 180 , About : 60 , Products : 120 , 'Products Phones' : 240 } ;

        let there = 0 ;

        const copy =
        {
            get offsetHeight()
            {
                const open = groups.filter( ( { open } ) => open ).map( ( { name } ) => name ).join( ' ' ) ;
                steps.push( open ) ;
                return heights[ open ] ;
            } ,
            querySelectorAll : () => groups ,
            remove           : () => { there-- ; } ,
            style            : {} ,
        } ;

        const menu = { cloneNode : () => copy , parentNode : { append : () => { there++ ; } } } ;

        expect( measureTallest( menu , '256.5px' , name => `Back: ${ name }` ) ).toBe( 240 ) ;
        expect( steps ).toEqual( [ '' , 'Products' , 'Products Phones' , 'About' ] ) ;
        expect( names ).toEqual( [ 'Back: Products' , 'Back: Phones' , 'Back: About' ] ) ;
        expect( copy.style ).toMatchObject( { height : 'auto' , minHeight : 0 , visibility : 'hidden' , width : '256.5px' } ) ;
        expect( there ).toBe( 0 ) ;
    } ) ;
} ) ;
