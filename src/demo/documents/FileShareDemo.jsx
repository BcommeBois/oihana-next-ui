'use client' ;

import { useCallback , useState } from 'react' ;

import Badge  from '@/components/Badge' ;
import Button from '@/components/Button' ;

import Container from '@/display/Container' ;

import useI18n from '@/contexts/locale/useI18n' ;

import useFileShare from '@/hooks/useFileShare' ;

/**
 * The PDF the lab serves for its document demos, guarded by a header : the
 * route answers `401` without it.
 * @type {{ url : string , headers : Object }}
 */
const SAMPLE_PDF = { url : '/api/documents/sample' , headers : { Authorization : 'Bearer lab' } } ;

/**
 * One file to send : its state, « Prepare » (in a real menu : when the menu
 * opens) and « Send… ».
 *
 * @param {Object}   props
 * @param {string}   props.label   - What the file is.
 * @param {Function} props.onAct   - Called before each gesture : clears the last error shown.
 * @param {Object}   props.sharing - What `useFileShare` returns.
 * @param {Object}   props.t       - The labels of the demo.
 */
const ShareRow = ( { label , onAct , sharing , t } ) =>
{
    const prepare = () =>
    {
        onAct() ;
        sharing.prepare() ;
    } ;

    const share = () =>
    {
        onAct() ;
        sharing.share() ;
    } ;

    return (
        <div className="flex flex-wrap items-center gap-3">
            <span className="font-semibold min-w-40">{ label }</span>
            <Button
                disabled = { !sharing.available || sharing.ready }
                loading  = { sharing.preparing }
                onClick  = { prepare }
                size     = "sm"
                style    = "outline"
            >
                { sharing.ready ? t.prepared : t.prepare }
            </Button>
            <Button
                color    = "primary"
                disabled = { !sharing.ready }
                onClick  = { share }
                size     = "sm"
            >
                { t.send }
            </Button>
        </div>
    ) ;
} ;

/**
 * `useFileShare` : a file — not a link — sent through the system's share
 * sheet, read ahead so that the click is still a gesture when the sheet opens.
 * One file read from an API guarded by a header, one made in the page.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.documents.share'] - Dot notation path to the demo locale.
 */
const FileShareDemo = ( { path = 'demo.documents.share' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const [ failure , setFailure ] = useState( null ) ;
    const [ text    , setText    ] = useState( t.note ?? '' ) ;

    const onError = kind => setFailure( kind ) ;

    const pdf = useFileShare( SAMPLE_PDF , { onError , title : t.pdfTitle } ) ;

    const makeNote = useCallback(
        async () => new Blob( [ text ] , { type : 'text/plain' } ) ,
        [ text ] ,
    ) ;

    const note = useFileShare( makeNote , { fileName : 'note.txt' , onError , title : t.noteTitle } ) ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-7xl">

            <h2 className="text-3xl font-bold">{ t.title }</h2>
            <p className="text-sm text-base-content/70">{ t.intro }</p>

            <div>
                <Badge color={ pdf.available ? 'success' : 'warning' } style="soft">
                    { pdf.available ? t.available : t.unavailable }
                </Badge>
            </div>

            <ShareRow label={ t.pdf } onAct={ () => setFailure( null ) } sharing={ pdf } t={ t } />

            <div className="flex flex-col gap-3">
                <ShareRow label={ t.noteLabel } onAct={ () => setFailure( null ) } sharing={ note } t={ t } />
                <textarea
                    className = "textarea w-full max-w-xl"
                    onChange  = { event => setText( event.target.value ) }
                    rows      = { 3 }
                    value     = { text }
                />
                <p className="text-xs text-base-content/60">{ t.noteHelp }</p>
            </div>

            { failure && (
                <p className="text-sm text-error">{ t.errors?.[ failure ] ?? failure }</p>
            ) }

        </Container>
    ) ;
} ;

export default FileShareDemo ;
