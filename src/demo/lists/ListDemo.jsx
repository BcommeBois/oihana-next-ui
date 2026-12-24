'use client' ;

import { useState } from 'react' ;

import { MdCheckCircle , MdDelete , MdEdit , MdFavorite , MdPlayArrow , MdShare , MdStar } from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Avatar     from '@/components/avatars/Avatar' ;
import Badge      from '@/components/Badge' ;
import Button     from '@/components/Button' ;
import List       from '@/components/lists/List' ;
import ListRow    from '@/components/lists/ListRow' ;
import Pagination from '@/components/paginations/Pagination' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Code        from '@/demo/Code' ;
import ExampleCard from '@/demo/ExampleCard' ;
import PropsTable  from '@/demo/PropsTable' ;

import Container from '@/display/Container' ;

const SONGS =
[
    { artist : 'Ana Duval'      , id : 'harbour' , rank : '01' } ,
    { artist : 'Les Trois Ponts' , id : 'comet'  , rank : '02' } ,
    { artist : 'Tom Rivière'    , id : 'coffee'  , rank : '03' } ,
] ;

const USERS =
[
    { active : true  , id : 'jane'   , mail : 'jane@example.com'   , name : 'Jane Cooper'   , role : 'admin' } ,
    { active : true  , id : 'wade'   , mail : 'wade@example.com'   , name : 'Wade Warren'   , role : 'editor' } ,
    { active : false , id : 'esther' , mail : 'esther@example.com' , name : 'Esther Howard' , role : 'viewer' } ,
] ;

const ROLE_COLORS = { admin : 'primary' , editor : 'secondary' , viewer : 'neutral' } ;

const PRODUCTS =
[
    { badges : [ { color : 'primary' , id : 'new' } , { color : 'success' , id : 'stock' } ] , id : 'desk'  , old : '599 €' , price : '499 €' , rating : '4.8' } ,
    { badges : [ { color : 'warning' , id : 'sale' } ]                                      , id : 'chair' , old : '399 €' , price : '299 €' , rating : '4.6' } ,
] ;

const PROPS =
[
    { id : 'avatar'     , name : 'avatar'           , type : 'ReactNode' } ,
    { id : 'selectable' , name : 'selectable'       , type : 'boolean' } ,
    { id : 'selected'   , name : 'selected'         , type : 'boolean' } ,
    { id : 'onSelect'   , name : 'onSelect'         , type : '( checked ) => void' } ,
    { id : 'titles'     , name : 'title / subtitle' , type : 'string' } ,
    { id : 'leading'    , name : 'leading'          , type : 'ReactNode' } ,
    { id : 'grow'       , name : 'grow'             , type : 'ReactNode' } ,
    { id : 'growColumn' , name : 'growColumn'       , type : 'number' } ,
    { id : 'content'    , name : 'content'          , type : 'ReactNode' } ,
    { id : 'wrap'       , name : 'wrap'             , type : 'ReactNode' } ,
    { id : 'actions'    , name : 'actions'          , type : 'ReactNode | Array' } ,
    { id : 'clickable'  , name : 'clickable'        , type : 'boolean' } ,
    { id : 'onClick'    , name : 'onClick'          , type : 'function' } ,
] ;

const LIST = 'bg-base-100 rounded-box shadow-md' ;

const PAGE_SIZE = 5 ;

const TOTAL = 25 ;

const AVATARS_CODE = `
<List className="bg-base-100 rounded-box shadow-md">
    <ListRow
        actions  = { [ <Button … /> , <Button … /> ] }
        avatar   = { <Avatar>…</Avatar> }
        subtitle = "Ana Duval"
        title    = "The sleeping harbour"
    />
</List>` ;

const SELECT_CODE = `<ListRow onSelect={ setSelected } selectable selected={ selected } title="…" />` ;

const PAGES_CODE = `
<List>…</List>
<Pagination limit={ 5 } offset={ offset } onChange={ setOffset } total={ 25 } />` ;

const NUMBERS_CODE = `<ListRow avatar={ … } grow={ <div>…</div> } growColumn={ 3 } leading={ <span>01</span> } />` ;

const WRAP_CODE = `<ListRow title="…" wrap={ <p>…</p> } />` ;

const CLICK_CODE = `<ListRow clickable onClick={ () => open( song ) } title="…" />` ;

const USERS_CODE = `<ListRow actions={ [ … ] } avatar={ … } content={ <Badge>…</Badge> } grow={ <div>…</div> } />` ;

const PRODUCTS_CODE = `<ListRow actions={ … } content={ <Price /> } grow={ <Product /> } leading={ <Rating /> } />` ;

/**
 * The line above the rows of a list.
 */
const Head = ( { children } ) => <li className="p-4 pb-2 text-xs tracking-wide opacity-70">{ children }</li> ;

/**
 * The picture of a row. The title of the row names it already.
 */
const Picture = ( { id } ) => (
    <Avatar innerClassName="w-10 h-10 rounded-box">
        <img alt="" src={ `https://i.pravatar.cc/150?u=${ id }` } />
    </Avatar>
) ;

/**
 * A square button at the end of a row.
 */
const Action = props => <Button shape="square" size="sm" style="ghost" { ...props } /> ;

/**
 * Demo of `List` and `ListRow`.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.lists.basic'] - Dot notation path to the demo locale.
 */
const ListDemo = ( { path = 'demo.lists.basic' } ) =>
{
    const t = useI18n( path ) ;

    const [ clicked  , setClicked  ] = useState( null ) ;
    const [ offset   , setOffset   ] = useState( 0 ) ;
    const [ selected , setSelected ] = useState( [] ) ;

    const toggle = id => setSelected( current => current.includes( id ) ? current.filter( one => one !== id ) : [ ...current , id ] ) ;

    const play = title => <Action icon={ MdPlayArrow } key="play" title={ format( t.play , title ) } /> ;
    const like = title => <Action icon={ MdFavorite } key="like" title={ format( t.like , title ) } /> ;

    const songs = SONGS.map( song => ( { ...song , title : t.songs[ song.id ] } ) ) ;

    const rows = Array.from( { length : Math.min( PAGE_SIZE , TOTAL - offset ) } , ( _ , index ) => offset + index + 1 ) ;

    return (
        <Container className="flex flex-col gap-6" maxWidth="max-w-5xl">

            <ExampleCard title={ t.avatars.title }>
                <List className={ LIST }>
                    <Head>{ t.avatars.head }</Head>
                    { songs.map( ( { artist , id , title } ) => (
                        <ListRow actions={ [ play( title ) , like( title ) ] } avatar={ <Picture id={ id } /> } key={ id } subtitle={ artist } title={ title } />
                    ) ) }
                </List>
                <Code>{ AVATARS_CODE }</Code>
            </ExampleCard>

            <ExampleCard title={ t.select.title }>
                <div className="flex flex-wrap items-center gap-2">
                    <Badge color={ selected.length > 0 ? 'primary' : 'neutral' }>{ format( t.select.count , selected.length ) }</Badge>
                    <Button onClick={ () => setSelected( SONGS.map( song => song.id ) ) } size="sm" style="ghost">{ t.select.all }</Button>
                    <Button onClick={ () => setSelected( [] ) } size="sm" style="ghost">{ t.select.none }</Button>
                </div>
                <div className="w-full max-w-lg">
                    <List className={ `${ LIST } gap-2 p-2` }>
                        <Head>{ t.select.head }</Head>
                        { songs.map( ( { artist , id , title } ) => (
                            <ListRow
                                actions    = { play( title ) }
                                avatar     = { <Picture id={ id } /> }
                                key        = { id }
                                onSelect   = { () => toggle( id ) }
                                selectable
                                selected   = { selected.includes( id ) }
                                subtitle   = { artist }
                                title      = { title }
                            />
                        ) ) }
                    </List>
                </div>
                <Code>{ SELECT_CODE }</Code>
            </ExampleCard>

            <ExampleCard title={ t.pages.title }>
                <div className="flex w-full max-w-lg flex-col gap-4">
                    <List className={ `${ LIST } overflow-hidden` }>
                        <Head>{ format( t.pages.head , offset + 1 , Math.min( offset + PAGE_SIZE , TOTAL ) , TOTAL ) }</Head>
                        { rows.map( number => (
                            <ListRow avatar={ <Picture id={ `page-${ number }` } /> } key={ number } subtitle={ format( t.pages.text , number ) } title={ format( t.pages.item , number ) } />
                        ) ) }
                    </List>
                    <div className="flex justify-center rounded-box bg-base-100 p-2 shadow-sm">
                        <Pagination activeColor="primary" limit={ PAGE_SIZE } offset={ offset } onChange={ setOffset } size="sm" total={ TOTAL } />
                    </div>
                </div>
                <Code>{ PAGES_CODE }</Code>
            </ExampleCard>

            <ExampleCard title={ t.numbers.title }>
                <div className="w-full max-w-lg">
                    <List className={ LIST }>
                        <Head>{ t.numbers.head }</Head>
                        { songs.map( ( { artist , id , rank , title } ) => (
                            <ListRow
                                actions    = { play( title ) }
                                avatar     = { <Picture id={ id } /> }
                                grow       = {
                                    <div>
                                        <div>{ title }</div>
                                        <div className="text-xs font-semibold uppercase opacity-60">{ artist }</div>
                                    </div>
                                }
                                growColumn = { 3 }
                                key        = { id }
                                leading    = { <div className="text-4xl font-thin tabular-nums opacity-30">{ rank }</div> }
                            />
                        ) ) }
                    </List>
                </div>
                <Code>{ NUMBERS_CODE }</Code>
            </ExampleCard>

            <ExampleCard title={ t.wrap.title }>
                <div className="w-full max-w-lg">
                    <List className={ LIST }>
                        <Head>{ t.wrap.head }</Head>
                        { songs.map( ( { artist , id , title } ) => (
                            <ListRow
                                actions  = { [ play( title ) , like( title ) ] }
                                avatar   = { <Picture id={ id } /> }
                                key      = { id }
                                subtitle = { artist }
                                title    = { title }
                                wrap     = { <p className="text-xs opacity-70">{ t.wrap.texts[ id ] }</p> }
                            />
                        ) ) }
                    </List>
                </div>
                <Code>{ WRAP_CODE }</Code>
            </ExampleCard>

            <ExampleCard title={ t.click.title }>
                { clicked && (
                    <div className="alert alert-success">
                        <MdCheckCircle size={ 24 } />
                        <span>{ format( t.click.clicked , t.songs[ clicked ] ) }</span>
                    </div>
                ) }
                <div className="w-full max-w-lg">
                    <List className={ LIST }>
                        <Head>{ t.click.head }</Head>
                        { songs.map( ( { artist , id , title } ) => (
                            <ListRow avatar={ <Picture id={ id } /> } clickable key={ id } onClick={ () => setClicked( id ) } subtitle={ artist } title={ title } />
                        ) ) }
                    </List>
                </div>
                <Code>{ CLICK_CODE }</Code>
            </ExampleCard>

            <ExampleCard title={ t.users.title }>
                <div className="w-full max-w-2xl">
                    <List className={ LIST }>
                        <Head>{ t.users.head }</Head>
                        { USERS.map( ( { active , id , mail , name , role } ) => (
                            <ListRow
                                actions = { [
                                    <Action icon={ MdEdit }   key="edit"   title={ format( t.users.edit , name ) } /> ,
                                    <Action icon={ MdShare }  key="share"  title={ format( t.users.share , name ) } /> ,
                                    <Action icon={ MdDelete } key="remove" title={ format( t.users.remove , name ) } /> ,
                                ] }
                                avatar  = {
                                    <Avatar indicator={ active ? 'online' : 'offline' } innerClassName="w-12 h-12 rounded-full">
                                        <img alt="" src={ `https://i.pravatar.cc/150?u=${ id }` } />
                                    </Avatar>
                                }
                                content = {
                                    <div className="flex flex-col items-end gap-1">
                                        <Badge color={ ROLE_COLORS[ role ] } size="sm">{ t.users.roles[ role ] }</Badge>
                                        <Badge color={ active ? 'success' : 'neutral' } size="sm">{ active ? t.users.active : t.users.inactive }</Badge>
                                    </div>
                                }
                                grow    = {
                                    <div>
                                        <div className="font-semibold">{ name }</div>
                                        <div className="text-sm opacity-60">{ mail }</div>
                                    </div>
                                }
                                key     = { id }
                            />
                        ) ) }
                    </List>
                </div>
                <Code>{ USERS_CODE }</Code>
            </ExampleCard>

            <ExampleCard title={ t.products.title }>
                <div className="w-full max-w-2xl">
                    <List className={ LIST }>
                        <Head>{ t.products.head }</Head>
                        { PRODUCTS.map( ( { badges , id , old , price , rating } ) => (
                            <ListRow
                                actions = { <Button color="primary" size="sm">{ t.products.add }</Button> }
                                content = {
                                    <div className="text-right">
                                        <div className="text-2xl font-bold text-primary">{ price }</div>
                                        <div className="text-sm line-through opacity-60">{ old }</div>
                                    </div>
                                }
                                grow    = {
                                    <div>
                                        <div className="font-semibold">{ t.products[ id ].title }</div>
                                        <div className="text-sm opacity-60">{ t.products[ id ].text }</div>
                                        <div className="mt-2 flex gap-2">
                                            { badges.map( badge => <Badge color={ badge.color } key={ badge.id } size="xs">{ t.products[ badge.id ] }</Badge> ) }
                                        </div>
                                    </div>
                                }
                                key     = { id }
                                leading = {
                                    <div className="flex items-center gap-1">
                                        <MdStar className="text-warning" size={ 20 } />
                                        <span className="font-bold">{ rating }</span>
                                    </div>
                                }
                            />
                        ) ) }
                    </List>
                </div>
                <Code>{ PRODUCTS_CODE }</Code>
            </ExampleCard>

            <PropsTable rows={ PROPS.map( ( { id , ...row } ) => ( { ...row , text : t.props[ id ] } ) ) } />

        </Container>
    ) ;
} ;

ListDemo.displayName = 'ListDemo' ;

export default ListDemo ;
