'use client' ;

import {
    MdAdd ,
    MdEdit ,
    MdMic ,
    MdPhotoCamera ,
    MdPhotoLibrary ,
    MdPoll ,
} from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Container from '@/display/Container' ;

import useI18n from '@/contexts/locale/useI18n' ;

import RichText from '@/demo/RichText' ;

import Fab     from '@/components/menus/Fab' ;
import Divider from '@/components/Divider' ;

/**
 * Positioned frame that contains an (absolute) FAB so it sits in the corner of
 * the demo box instead of floating over the whole screen.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 */
const Frame = ( { children } ) => (
    <div className="relative h-56 w-full bg-base-300 rounded-box overflow-hidden">
        { children }
    </div>
) ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.menus.fab'] - Dot notation path to the demo locale.
 */
const FabDemo = ( { path = 'demo.menus.fab' } ) =>
{
    const t = useI18n( path ) ;

    const named = letter => format( t.action , letter ) ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-7xl">

            <p className="text-base-content/70">{ t.intro }</p>

            <div className="flex flex-col gap-4">
                <h3 className="text-xl font-semibold border-b-2 border-primary pb-2"><RichText>{ t.vertical.title }</RichText></h3>

                <Frame>
                    <Fab
                        label    = "F"
                        color    = "primary"
                        position = "absolute"
                        actions  =
                        {[
                            { id : 'a' , text : 'A' } ,
                            { id : 'b' , text : 'B' } ,
                            { id : 'c' , text : 'C' } ,
                        ]}
                    />
                </Frame>
            </div>

            <Divider />

            <div className="flex flex-col gap-4">
                <h3 className="text-xl font-semibold border-b-2 border-secondary pb-2"><RichText>{ t.icons.title }</RichText></h3>

                <Frame>
                    <Fab
                        icon     = { MdAdd }
                        title    = { t.add }
                        color    = "secondary"
                        position = "absolute"
                        actions  =
                        {[
                            { id : 'cam'     , icon : MdPhotoCamera  , title : t.camera  } ,
                            { id : 'gallery' , icon : MdPhotoLibrary , title : t.gallery } ,
                            { id : 'voice'   , icon : MdMic          , title : t.voice   } ,
                        ]}
                    />
                </Frame>
            </div>

            <Divider />

            <div className="flex flex-col gap-4">
                <h3 className="text-xl font-semibold border-b-2 border-accent pb-2"><RichText>{ t.labels.title }</RichText></h3>

                <Frame>
                    <Fab
                        label    = "F"
                        color    = "success"
                        position = "absolute"
                        actions  =
                        {[
                            { id : 'a' , text : 'A' , label : named( 'A' ) } ,
                            { id : 'b' , text : 'B' , label : named( 'B' ) } ,
                            { id : 'c' , text : 'C' , label : named( 'C' ) } ,
                        ]}
                    />
                </Frame>
            </div>

            <Divider />

            <div className="flex flex-col gap-4">
                <h3 className="text-xl font-semibold border-b-2 border-info pb-2"><RichText>{ t.rectangle.title }</RichText></h3>

                <Frame>
                    <Fab
                        label    = "F"
                        color    = "success"
                        position = "absolute"
                        actions  =
                        {[
                            { id : 'a' , text : named( 'A' ) , circle : false } ,
                            { id : 'b' , text : named( 'B' ) , circle : false } ,
                            { id : 'c' , text : named( 'C' ) , circle : false } ,
                        ]}
                    />
                </Frame>
            </div>

            <Divider />

            <div className="flex flex-col gap-4">
                <h3 className="text-xl font-semibold border-b-2 border-warning pb-2"><RichText>{ t.closing.title }</RichText></h3>

                <Frame>
                    <Fab
                        label       = "F"
                        color       = "info"
                        position    = "absolute"
                        closeButton = {{ text : '✕' , color : 'error' , label : t.close }}
                        actions     =
                        {[
                            { id : 'a' , text : 'A' , label : named( 'A' ) } ,
                            { id : 'b' , text : 'B' , label : named( 'B' ) } ,
                            { id : 'c' , text : 'C' , label : named( 'C' ) } ,
                        ]}
                    />
                </Frame>
            </div>

            <Divider />

            <div className="flex flex-col gap-4">
                <h3 className="text-xl font-semibold border-b-2 border-success pb-2"><RichText>{ t.mainAction.title }</RichText></h3>

                <Frame>
                    <Fab
                        label      = "F"
                        color      = "primary"
                        position   = "absolute"
                        mainAction = {{ text : 'M' , color : 'secondary' , label : t.main }}
                        actions    =
                        {[
                            { id : 'a' , text : 'A' , label : named( 'A' ) } ,
                            { id : 'b' , text : 'B' , label : named( 'B' ) } ,
                            { id : 'c' , text : 'C' , label : named( 'C' ) } ,
                        ]}
                    />
                </Frame>
            </div>

            <Divider />

            <div className="flex flex-col gap-4">
                <h3 className="text-xl font-semibold border-b-2 border-primary pb-2"><RichText>{ t.single.title }</RichText></h3>

                <Frame>
                    <Fab label="F" color="primary" position="absolute" />
                </Frame>
            </div>

            <Divider />

            <div className="flex flex-col gap-4">
                <h3 className="text-xl font-semibold border-b-2 border-secondary pb-2"><RichText>{ t.flower.title }</RichText></h3>

                <Frame>
                    <Fab
                        label      = "F"
                        color      = "success"
                        flower
                        position   = "absolute"
                        mainAction = {{ text : 'M' }}
                        actions    =
                        {[
                            { id : 'a' , text : 'A' } ,
                            { id : 'b' , text : 'B' } ,
                            { id : 'c' , text : 'C' } ,
                            { id : 'd' , text : 'D' } ,
                        ]}
                    />
                </Frame>
            </div>

            <Divider />

            <div className="flex flex-col gap-4">
                <h3 className="text-xl font-semibold border-b-2 border-accent pb-2"><RichText>{ t.flowerIcons.title }</RichText></h3>

                <Frame>
                    <Fab
                        icon       = { MdAdd }
                        title      = { t.add }
                        flower
                        position   = "absolute"
                        mainAction = {{ icon : MdEdit , color : 'primary' , title : t.edit }}
                        actions    =
                        {[
                            { id : 'cam'     , icon : MdPhotoCamera  , label : t.camera  , tooltipPosition : 'left' } ,
                            { id : 'poll'    , icon : MdPoll         , label : t.poll    , tooltipPosition : 'left' } ,
                            { id : 'gallery' , icon : MdPhotoLibrary , label : t.gallery } ,
                            { id : 'voice'   , icon : MdMic          , label : t.voice   } ,
                        ]}
                    />
                </Frame>
            </div>

        </Container>
    ) ;
} ;

export default FabDemo ;
