'use client' ;

/**
 * AvatarDemo — `Avatar`, `InitialsAvatar` and `AvatarGroup`.
 *
 * @module demo/avatars/AvatarDemo
 */

import Image from 'next/image' ;

import Avatar         from '@/components/avatars/Avatar' ;
import AvatarGroup    from '@/components/avatars/AvatarGroup' ;
import InitialsAvatar from '@/components/avatars/InitialsAvatar' ;
import Badge          from '@/components/Badge' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Code        from '@/demo/Code' ;
import ExampleCard from '@/demo/ExampleCard' ;
import Sample      from '@/demo/Sample' ;

import { OFFLINE , ONLINE , sizes } from '@/themes/components/avatar' ;

const NAMES = [ 'Acme Studio' , 'Borealis Works' , 'Amber Group' , 'Juno' , 'Vega Partners' , 'Orion Labs' ] ;

/**
 * Colours of one's own — whole class names, so that Tailwind finds them.
 * @type {string[]}
 */
const TINTS =
[
    'bg-primary/15 text-primary' ,
    'bg-secondary/15 text-secondary' ,
    'bg-accent/15 text-accent' ,
    'bg-info/15 text-info' ,
] ;

const CORNERS = [ 'rounded' , 'rounded-xl' , 'rounded-full' ] ;

const MASKS = [ 'mask-squircle' , 'mask-hexagon' , 'mask-hexagon-2' , 'mask-decagon' , 'mask-diamond' , 'mask-heart' ] ;

const RING = 'rounded-full ring-2 ring-offset-2 ring-offset-base-100' ;

/** Frame and size in pixels of each picture. */
const SCALE = [ [ 'w-32' , 128 ] , [ 'w-24' , 96 ] , [ 'w-16' , 64 ] , [ 'w-12' , 48 ] , [ 'w-8' , 32 ] ] ;

const RINGS = [ [ 'w-24 ring-primary' , 96 ] , [ 'w-20 ring-secondary' , 80 ] , [ 'w-16 ring-accent' , 64 ] ] ;

/**
 * Letters, their frame and their text size.
 * @type {Array<string[]>}
 */
const LETTERS =
[
    [ 'D'  , 'w-24 bg-neutral text-neutral-content' , 'text-3xl' ] ,
    [ 'AI' , 'w-16 bg-neutral text-neutral-content' , 'text-xl' ] ,
    [ 'SY' , 'w-12 bg-neutral text-neutral-content' , 'text-base' ] ,
    [ 'UI' , 'w-8 bg-neutral text-neutral-content'  , 'text-xs' ] ,
] ;

const COLORED =
[
    [ 'JD' , 'bg-primary text-primary-content' ] ,
    [ 'MK' , 'bg-secondary text-secondary-content' ] ,
    [ 'RL' , 'bg-accent text-accent-content' ] ,
    [ 'AB' , 'bg-info text-info-content' ] ,
    [ 'CD' , 'bg-success text-success-content' ] ,
    [ 'EF' , 'bg-warning text-warning-content' ] ,
    [ 'GH' , 'bg-error text-error-content' ] ,
] ;

const PEOPLE = [ { image : 30 , name : 'Emma Wilson' , presence : ONLINE } , { image : 31 , name : 'Michael Brown' , presence : OFFLINE } ] ;

const ROW = 'flex flex-wrap items-center gap-4' ;

const SNIPPET = `
<InitialsAvatar name={ thing.name } size="sm" />
<InitialsAvatar name={ thing.name } src={ thing.logo } size="lg" />
<InitialsAvatar name={ thing.name } palette={ TINTS } />
` ;

/**
 * One picture in its frame.
 *
 * @param {Object} props
 * @param {string} props.alt
 * @param {string} props.frame - The classes of the frame.
 * @param {number} props.image - The number of the picture.
 * @param {number} [props.size=96] - Its size in pixels.
 */
const Photo = ( { alt , frame , image , size = 96 , ...rest } ) =>
(
    <Avatar innerClassName={ `bg-base-300 ${ frame }` } { ...rest }>
        <Image alt={ alt } height={ size } src={ `https://i.pravatar.cc/150?img=${ image }` } width={ size } />
    </Avatar>
) ;

Photo.displayName = 'Photo' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.display.avatar'] - Dot notation path to the demo locale.
 */
const AvatarDemo = ( { path = 'demo.display.avatar' } ) =>
{
    const t = useI18n( path ) ;

    const { group , initials , photo , presence , uses } = t ;

    return (
        <div className="grid items-start gap-6 lg:grid-cols-2">

            <ExampleCard className="lg:col-span-2" text={ initials.text } title={ initials.title }>

                <div className={ ROW }>
                    { NAMES.map( name => (
                        <div className="flex items-center gap-2" key={ name }>
                            <InitialsAvatar name={ name } size="sm" />
                            <span className="text-sm text-base-content/70">{ name }</span>
                        </div>
                    ) ) }
                </div>

                <Sample title={ initials.sizes }>
                    <div className="flex flex-wrap items-end gap-4">
                        { sizes.map( size => <InitialsAvatar key={ size } name={ NAMES[ 1 ] } size={ size } /> ) }
                    </div>
                </Sample>

                <Sample title={ initials.more }>
                    <div className={ ROW }>
                        <InitialsAvatar name="Juno" size="lg" src="https://i.pravatar.cc/150?img=12" />
                        <InitialsAvatar name="Juno" size="lg" />
                        <InitialsAvatar indicator={ ONLINE }  name="Vega Partners" size="lg" />
                        <InitialsAvatar indicator={ OFFLINE } name="Orion Labs"    size="lg" />
                        { NAMES.slice( 0 , TINTS.length ).map( name => <InitialsAvatar key={ name } name={ name } palette={ TINTS } size="lg" /> ) }
                    </div>
                </Sample>

                <Code>{ SNIPPET }</Code>

            </ExampleCard>

            <ExampleCard title={ t.simple }>
                <Photo alt={ photo } frame="w-24 rounded" image={ 1 } />
            </ExampleCard>

            <ExampleCard title={ t.sizes }>
                <div className={ ROW }>
                    { SCALE.map( ( [ width , size ] ) => <Photo alt={ photo } frame={ `${ width } rounded` } image={ 2 } key={ size } size={ size } /> ) }
                </div>
            </ExampleCard>

            <ExampleCard title={ t.corners }>
                <div className={ ROW }>
                    { CORNERS.map( ( corner , index ) => <Photo alt={ photo } frame={ `w-24 ${ corner }` } image={ 3 + index } key={ corner } /> ) }
                </div>
            </ExampleCard>

            <ExampleCard title={ t.masks }>
                <div className={ ROW }>
                    { MASKS.map( ( mask , index ) => <Photo alt={ photo } frame={ `w-20 mask ${ mask }` } image={ 6 + index } key={ mask } /> ) }
                </div>
            </ExampleCard>

            <ExampleCard title={ group.title }>
                <Sample title={ group.plain }>
                    <AvatarGroup className="-space-x-6">
                        { [ 12 , 13 , 14 , 15 ].map( image => <Photo alt={ photo } frame="w-12" image={ image } key={ image } size={ 48 } /> ) }
                    </AvatarGroup>
                </Sample>
                <Sample title={ group.count }>
                    <AvatarGroup className="-space-x-6">
                        { [ 16 , 17 , 18 ].map( image => <Photo alt={ photo } frame="w-12" image={ image } key={ image } size={ 48 } /> ) }
                        <Avatar innerClassName="w-12 bg-neutral text-neutral-content" placeholder>
                            <span>+99</span>
                        </Avatar>
                    </AvatarGroup>
                </Sample>
            </ExampleCard>

            <ExampleCard title={ t.ring }>
                <div className={ ROW }>
                    { RINGS.map( ( [ frame , size ] , index ) => <Photo alt={ photo } frame={ `${ RING } ${ frame }` } image={ 19 + index } key={ size } size={ size } /> ) }
                </div>
            </ExampleCard>

            <ExampleCard title={ presence.title }>
                <div className={ ROW }>
                    <Photo alt={ photo } frame="w-24 rounded-full" image={ 22 } indicator={ ONLINE } />
                    <Photo alt={ photo } frame="w-24 rounded-full" image={ 23 } indicator={ OFFLINE } />
                </div>
            </ExampleCard>

            <ExampleCard title={ t.letters }>
                <div className={ ROW }>
                    { LETTERS.map( ( [ letters , frame , size ] ) => (
                        <Avatar innerClassName={ `rounded-full ${ frame }` } key={ letters } placeholder>
                            <span className={ size }>{ letters }</span>
                        </Avatar>
                    ) ) }
                </div>
                <div className={ ROW }>
                    { COLORED.map( ( [ letters , frame ] ) => (
                        <Avatar innerClassName={ `w-12 rounded-full ${ frame }` } key={ letters } placeholder>
                            <span>{ letters }</span>
                        </Avatar>
                    ) ) }
                </div>
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" title={ uses.title }>
                <div className="grid gap-8 md:grid-cols-2">

                    <Sample title={ uses.profile }>
                        <div className="flex items-center gap-4">
                            <Photo alt={ photo } frame={ `w-20 ring-primary ${ RING }` } image={ 24 } indicator={ ONLINE } size={ 80 } />
                            <div>
                                <p className="text-xl font-bold">Sarah Johnson</p>
                                <p className="text-sm text-base-content/70">@sarahjohnson</p>
                                <div className="mt-1 flex items-center gap-2">
                                    <Badge color="primary" size="sm">{ uses.premium }</Badge>
                                    <Badge size="sm" style="ghost">{ uses.job }</Badge>
                                </div>
                            </div>
                        </div>
                    </Sample>

                    <Sample title={ uses.comment }>
                        <div className="flex gap-3">
                            <Photo alt={ photo } frame="size-12 rounded-full" image={ 25 } size={ 48 } />
                            <div className="flex-1">
                                <div className="rounded-box bg-base-100 p-3">
                                    <p className="text-sm font-semibold">Alex Martinez</p>
                                    <p className="mt-1 text-sm">{ uses.commentText }</p>
                                </div>
                                <p className="mt-1 text-xs text-base-content/70">{ uses.ago }</p>
                            </div>
                        </div>
                    </Sample>

                    <Sample title={ uses.team }>
                        <AvatarGroup className="-space-x-6">
                            { [ 26 , 27 , 28 , 29 ].map( image => (
                                <Photo alt={ photo } frame="w-12 rounded-full ring-2 ring-base-100" image={ image } key={ image } size={ 48 } />
                            ) ) }
                            <Avatar innerClassName="w-12 rounded-full bg-neutral text-neutral-content ring-2 ring-base-100" placeholder>
                                <span className="text-xs">+12</span>
                            </Avatar>
                        </AvatarGroup>
                    </Sample>

                    <Sample title={ uses.list }>
                        { PEOPLE.map( ( { image , name , presence : state } ) => (
                            <div className="flex items-center gap-3" key={ name }>
                                <Photo alt={ photo } frame="w-12 rounded-full" image={ image } indicator={ state } size={ 48 } />
                                <div>
                                    <p className="font-semibold">{ name }</p>
                                    <p className="text-sm text-base-content/70">{ presence[ state ] }</p>
                                </div>
                            </div>
                        ) ) }
                    </Sample>

                </div>
            </ExampleCard>

        </div>
    ) ;
} ;

AvatarDemo.displayName = 'AvatarDemo' ;

export default AvatarDemo ;
