'use client' ;

import Flex from '@/components/layouts/Flex' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import Sample      from '@/demo/Sample' ;

import Box           from './Box' ;
import numberedBoxes from './numberedBoxes' ;

const COLUMNS = 'grid grid-cols-1 gap-6 lg:grid-cols-2' ;

const FRAME = 'bg-base-300 rounded-lg p-4' ;

const SHADOWS = [ 'sm' , 'md' , 'lg' , 'xl' ] ;

/**
 * Demo of `Flex`.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.layouts.flex'] - Dot notation path to the demo locale.
 */
const FlexDemo = ( { path = 'demo.layouts.flex' } ) =>
{
    const t = useI18n( path ) ;

    return (
        <div className="flex flex-col gap-8">

            <ExampleCard title={ t.direction }>
                <div className={ COLUMNS }>
                    <Sample title={ t.usual }>
                        <Flex className={ FRAME } gap={ 2 }>{ numberedBoxes( 3 ) }</Flex>
                    </Sample>
                    <Sample title="`row-reverse`">
                        <Flex className={ FRAME } direction="row-reverse" gap={ 2 }>{ numberedBoxes( 3 ) }</Flex>
                    </Sample>
                    <Sample title="`col`">
                        <Flex className={ FRAME } direction="col" gap={ 2 }>{ numberedBoxes( 3 ) }</Flex>
                    </Sample>
                    <Sample title="`col-reverse`">
                        <Flex className={ FRAME } direction="col-reverse" gap={ 2 }>{ numberedBoxes( 3 ) }</Flex>
                    </Sample>
                </div>
            </ExampleCard>

            <ExampleCard title={ t.align }>
                <div className={ COLUMNS }>
                    <Sample title='`justifyContent="center"`'>
                        <Flex className={ FRAME } gap={ 2 } justifyContent="center">{ numberedBoxes( 3 ) }</Flex>
                    </Sample>
                    <Sample title='`justifyContent="between"`'>
                        <Flex className={ FRAME } gap={ 2 } justifyContent="between">{ numberedBoxes( 3 ) }</Flex>
                    </Sample>
                    <Sample title='`alignItems="center"`'>
                        <Flex alignItems="center" className={ `${ FRAME } min-h-32` } gap={ 2 }>
                            <Box>1</Box>
                            <Box className="py-8">2</Box>
                            <Box>3</Box>
                        </Flex>
                    </Sample>
                    <Sample title='`alignItems="stretch"`'>
                        <Flex alignItems="stretch" className={ `${ FRAME } min-h-32` } gap={ 2 }>
                            <Box className="flex items-center justify-center">1</Box>
                            <Box className="flex items-center justify-center py-8">2</Box>
                            <Box className="flex items-center justify-center">3</Box>
                        </Flex>
                    </Sample>
                </div>
            </ExampleCard>

            <ExampleCard title={ t.space }>
                <div className={ COLUMNS }>
                    <Sample title="`wrap`">
                        <Flex className={ FRAME } gap={ 2 } wrap>{ numberedBoxes( 6 , 'min-w-24' ) }</Flex>
                    </Sample>
                    <Sample title="`gap={ 6 }`">
                        <Flex className={ FRAME } gap={ 6 }>{ numberedBoxes( 3 ) }</Flex>
                    </Sample>
                    <Sample title="`gapX={ 4 } gapY={ 2 }`">
                        <Flex className={ FRAME } gapX={ 4 } gapY={ 2 } wrap>{ numberedBoxes( 4 ) }</Flex>
                    </Sample>
                    <Sample title="`padding={ 6 }`">
                        <Flex alignItems="center" className="rounded-lg bg-base-300" gap={ 3 } justifyContent="center" padding={ 6 }>{ numberedBoxes( 3 ) }</Flex>
                    </Sample>
                </div>
            </ExampleCard>

            <ExampleCard title={ t.surface }>
                <div className={ COLUMNS }>
                    <Sample title="`shadow`">
                        <div className="flex flex-wrap gap-6 rounded-lg bg-base-300 p-6">
                            { SHADOWS.map( shadow => (
                                <Flex alignItems="center" className="size-20 rounded-lg bg-base-100 font-mono text-sm" justifyContent="center" key={ shadow } shadow={ shadow }>
                                    { shadow }
                                </Flex>
                            ) ) }
                        </div>
                    </Sample>
                    <Sample title={ t.hover }>
                        <div className="flex flex-wrap gap-6 rounded-lg bg-base-300 p-6">
                            <Flex
                                alignItems     = "center"
                                className      = "size-20 rounded-lg bg-base-100 text-center text-xs transition-shadow"
                                justifyContent = "center"
                                shadow         = { { value : 'sm' , hover : '2xl' } }
                            >
                                { t.over }
                            </Flex>
                        </div>
                    </Sample>
                    <Sample title='`backgroundPattern="topography"`'>
                        <Flex backgroundPattern="topography" className="rounded-lg bg-base-100" gap={ 3 } padding={ 6 }>{ numberedBoxes( 2 ) }</Flex>
                    </Sample>
                    <Sample title="`{ pattern : 'waves' , baseColor : 'primary' }`">
                        <Flex backgroundPattern={ { pattern : 'waves' , baseColor : 'primary' } } className="rounded-lg bg-base-100" gap={ 3 } padding={ 6 }>{ numberedBoxes( 2 ) }</Flex>
                    </Sample>
                </div>
            </ExampleCard>

            <ExampleCard title={ t.as }>
                <Flex
                    alignItems     = "center"
                    as             = "section"
                    className      = "rounded-lg border-2 border-dashed border-primary/30 bg-linear-to-r from-primary/10 to-secondary/10"
                    gap            = { 4 }
                    justifyContent = "between"
                    padding        = { 6 }
                >
                    <Box className="border-secondary bg-secondary/20">{ t.header }</Box>
                    <Box className="grow border-accent bg-accent/20">{ t.content }</Box>
                    <Box className="border-secondary bg-secondary/20">{ t.footer }</Box>
                </Flex>
            </ExampleCard>

        </div>
    ) ;
} ;

FlexDemo.displayName = 'FlexDemo' ;

export default FlexDemo ;
