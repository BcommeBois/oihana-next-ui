'use client' ;

import { useCallback , useMemo , useState } from 'react' ;

import Container from '@/display/Container' ;

import Divider          from '@/components/Divider' ;
import SegmentedControl from '@/components/SegmentedControl' ;
import TextViewer       from '@/components/documents/TextViewer' ;
import FileDropzone     from '@/components/media/FileDropzone' ;

import useI18n from '@/contexts/locale/useI18n' ;

const LONG = 'long' ;

const SAMPLES = Object.freeze(
{
    markdown : '/documents/notes.md' ,
    csv      : '/documents/cities.csv' ,
    json     : '/documents/settings.json' ,
    log      : '/documents/service.log' ,
    [ LONG ] : null ,
} ) ;

const [ FIRST ] = Object.keys( SAMPLES ) ;

const LONG_ROWS = 5000 ;

const ACCEPT = 'text/*,.md,.csv,.tsv,.json,.log,.xml,.yml,.yaml' ;

/**
 * A long table, made in the page.
 * @returns {File}
 */
const makeLongFile = () =>
{
    const rows = Array.from( { length : LONG_ROWS } , ( _ , rank ) => `${ rank + 1 };${ ( rank * 37 ) % 1000 };${ ( rank * 7919 ) % 101 }` ) ;

    return new File( [ [ 'id;value;rest' , ...rows ].join( '\n' ) ] , 'long.csv' , { type : 'text/csv' } ) ;
} ;

/**
 * Text viewer demo : one file of each format, a long one, and one chosen by the reader.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.documents.text'] - Dot notation path to the demo locale.
 */
const TextViewerDemo = ( { path = 'demo.documents.text' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const dropped = t.dropped ?? {} ;

    const [ sample , setSample ] = useState( FIRST ) ;
    const [ file   , setFile   ] = useState( null ) ;

    const source = useMemo( () => ( sample === LONG ? makeLongFile() : SAMPLES[ sample ] ) , [ sample ] ) ;

    const onDrop = useCallback( files => setFile( files[ 0 ]?.file ?? files[ 0 ] ?? null ) , [] ) ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-6 rounded-box" maxWidth="max-w-5xl">

            <h2 className="text-3xl font-bold">{ t.title }</h2>
            <p className="text-sm text-base-content/70">{ t.intro }</p>

            <section className="flex flex-col gap-3">
                <SegmentedControl
                    ariaLabel = { t.choice }
                    items     = { Object.keys( SAMPLES ).map( key => ( { key , label : t.samples?.[ key ] ?? key } ) ) }
                    onChange  = { setSample }
                    value     = { sample }
                />
                <p className="text-sm text-base-content/70">{ t.notes?.[ sample ] }</p>
                <TextViewer className="h-[60vh] rounded-box border border-base-300" showContrast showTextSize source={ source } />
            </section>

            <Divider />

            <section className="flex flex-col gap-3">
                <h3 className="text-xl font-semibold">{ dropped.title }</h3>
                <p className="text-sm text-base-content/70">{ dropped.text }</p>
                <FileDropzone accept={ ACCEPT } helper={ dropped.helper } label={ dropped.label } maxFiles={ 1 } onChange={ onDrop } />
                { file && <TextViewer className="h-[60vh] rounded-box border border-base-300" source={ file } /> }
            </section>

        </Container>
    ) ;
} ;

export default TextViewerDemo ;
