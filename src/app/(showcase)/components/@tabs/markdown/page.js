'use client' ;

import DisplayScope from '@/components/display/DisplayScope' ;
import Markdown     from '@/components/typography/Markdown' ;

import useLang from '@/contexts/lang/useLang' ;
import useI18n from '@/contexts/locale/useI18n' ;

import Container from '@/display/Container' ;

import ExampleCard  from '@/demo/ExampleCard' ;
import Sample       from '@/demo/Sample' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

import MarkdownDrawingsDemo from '@/demo/typography/MarkdownDrawingsDemo' ;

import alertsFr     from './examples/alerts.md' ;
import blockquoteFr from './examples/blockquote.md' ;
import codeFr       from './examples/code.md' ;
import complexFr    from './examples/complex.md' ;
import imagesFr     from './examples/images.md' ;
import linksFr      from './examples/links.md' ;
import simpleFr     from './examples/simple.md' ;
import listsFr      from './examples/lists.md' ;
import notesFr      from './examples/notes.md' ;
import tableFr      from './examples/table.md' ;
import unsafeFr     from './examples/unsafe.md' ;

import alertsEn     from './examples/en/alerts.md' ;
import blockquoteEn from './examples/en/blockquote.md' ;
import codeEn       from './examples/en/code.md' ;
import complexEn    from './examples/en/complex.md' ;
import imagesEn     from './examples/en/images.md' ;
import linksEn      from './examples/en/links.md' ;
import simpleEn     from './examples/en/simple.md' ;
import listsEn      from './examples/en/lists.md' ;
import notesEn      from './examples/en/notes.md' ;
import tableEn      from './examples/en/table.md' ;
import unsafeEn     from './examples/en/unsafe.md' ;

/** The texts shown, in each language. */
const TEXTS =
{
    en : { alerts : alertsEn , images : imagesEn , blockquote : blockquoteEn , code : codeEn , complex : complexEn , links : linksEn , simple : simpleEn , lists : listsEn , notes : notesEn , table : tableEn , unsafe : unsafeEn } ,
    fr : { alerts : alertsFr , images : imagesFr , blockquote : blockquoteFr , code : codeFr , complex : complexFr , links : linksFr , simple : simpleFr , lists : listsFr , notes : notesFr , table : tableFr , unsafe : unsafeFr } ,
} ;

/**
 * Markdown showcase page.
 *
 * @param {Object} props
 * @param {string} [props.demo='demo.display.markdown'] - Dot notation path to the names of the examples.
 * @param {string} [props.path='app.lab.markdown'] - Dot notation path to the page locale.
 */
const MarkdownPage = ( { demo = 'demo.display.markdown' , path = 'app.lab.markdown' } ) =>
{
    const { lang } = useLang() ;

    const t = useI18n( demo ) ;

    const texts = TEXTS[ lang ] ?? TEXTS.en ;

    return (
        <ShowcasePage path={ path }>
            <Container className="flex flex-col gap-6" maxWidth="max-w-7xl">

                <ExampleCard title={ t.simple }>
                    <Markdown>{ texts.simple }</Markdown>
                </ExampleCard>

                <ExampleCard text={ t.scopeText } title={ t.scope }>
                    <DisplayScope>
                        <Markdown>{ texts.complex }</Markdown>
                    </DisplayScope>
                </ExampleCard>

                <ExampleCard title={ t.code }>
                    <Markdown showCopyButton showLineNumbers>{ texts.code }</Markdown>
                </ExampleCard>

                <ExampleCard title={ t.mockup }>
                    <Markdown mockup showCopyButton showLineNumbers>{ texts.code }</Markdown>
                </ExampleCard>

                <ExampleCard title={ t.links }>
                    <Markdown linkColor="info">{ texts.links }</Markdown>
                </ExampleCard>

                <ExampleCard title={ t.table }>
                    <Markdown>{ texts.table }</Markdown>
                </ExampleCard>

                <ExampleCard title={ t.alerts }>
                    <Markdown>{ texts.alerts }</Markdown>
                </ExampleCard>

                <ExampleCard title={ t.images }>
                    <Markdown headingLinks headingPrefix="images-" imageCaptions imageZoom>{ texts.images }</Markdown>
                </ExampleCard>

                <ExampleCard text={ t.drawingsText } title={ t.drawings }>
                    <MarkdownDrawingsDemo />
                </ExampleCard>

                <ExampleCard title={ t.quotes }>
                    <Markdown blockquoteClassName="border-l-primary" blockquoteShowIcon>{ texts.blockquote }</Markdown>
                </ExampleCard>

                <ExampleCard title={ t.complex }>
                    <Markdown blockquoteShowIcon linkColor="info" showCopyButton showLineNumbers>{ texts.complex }</Markdown>
                </ExampleCard>

                <ExampleCard title={ t.notes }>
                    <Markdown>{ texts.notes }</Markdown>
                </ExampleCard>

                <ExampleCard title={ t.lists }>
                    <Markdown>{ texts.lists }</Markdown>
                </ExampleCard>

                <ExampleCard title={ t.unsafe }>
                    <Sample title={ t.source }>
                        <pre className="overflow-x-auto rounded-box bg-base-300 p-4 text-xs">{ texts.unsafe }</pre>
                    </Sample>
                    <Sample title={ t.shown }>
                        <Markdown>{ texts.unsafe }</Markdown>
                    </Sample>
                </ExampleCard>

                <ExampleCard title={ t.toast }>
                    <Markdown showToast toastDelay={ 3000 }>{ texts.code }</Markdown>
                </ExampleCard>

                <ExampleCard title={ t.noCopy }>
                    <Markdown showCopyButton={ false }>{ texts.code }</Markdown>
                </ExampleCard>

                <ExampleCard title={ t.background }>
                    <Sample title={ t.framed }>
                        <Markdown codeBgColor="bg-primary text-primary-content" mockup>{ texts.code }</Markdown>
                    </Sample>
                    <Sample title={ t.coloured }>
                        <Markdown codeBgColor="bg-black">{ texts.code }</Markdown>
                    </Sample>
                </ExampleCard>

            </Container>
        </ShowcasePage>
    ) ;
} ;

export default MarkdownPage ;
