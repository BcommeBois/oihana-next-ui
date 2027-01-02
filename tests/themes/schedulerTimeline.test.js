import { expect , test } from 'bun:test' ;

import { SCHEDULER_TIMELINE_BODY , SCHEDULER_TIMELINE_RESOURCE } from '../../src/themes/components/scheduler' ;

test( 'an event with the focus stops beside the names : the room is as wide as their column' , () =>
{
    const widths = [ ...SCHEDULER_TIMELINE_RESOURCE.matchAll( /(?:^| )(@lg:)?w-(\d+)/g ) ] ;

    expect( widths ).toHaveLength( 2 ) ;

    for ( const [ , from = '' , width ] of widths )
    {
        expect( SCHEDULER_TIMELINE_BODY.split( ' ' ) ).toContain( `${ from }scroll-ps-${ width }` ) ;
    }
} ) ;

test( 'and under the hours' , () => expect( SCHEDULER_TIMELINE_BODY ).toContain( 'scroll-pt-8' ) ) ;

test( 'a name with the focus does not move the hours' , () =>
{
    expect( SCHEDULER_TIMELINE_RESOURCE.split( ' ' ) ).toContain( 'sticky' ) ;
    expect( SCHEDULER_TIMELINE_BODY ).toContain( 'has-[.sticky_:focus]:scroll-ps-0' ) ;
} ) ;
