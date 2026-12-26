# `filters`

The filters above a list : a button for each criterion, the panel it opens, and a chip for each
choice applied.

```jsx
import FilterBar from 'oihana-next-ui/components/filters/FilterBar'

import { CHOICES , MENU , PERIOD } from 'oihana-next-ui/helpers/filters/filterTypes'
```

## A bar from its description

```jsx
'use client'

const [ filters , setFilters ] = useState( {} )

<FilterBar
    filters  = {
    [
        { id : 'status' , type : CHOICES , label : 'Status'  , icon : MdFlag     , value : filters.status , options : STATUSES } ,
        { id : 'period' , type : PERIOD  , label : 'Period'  , icon : MdEvent    , value : filters.period } ,
        { id : 'sort'   , type : MENU    , label : 'Sort by' , icon : MdSwapVert , value : filters.sort , options : SORTS , defaultValue : 'recent' , counted : false } ,
    ] }
    onChange = { changes => setFilters( previous => ( { ...previous , ...changes } ) ) }
/>
```

The bar holds no value : it shows `value`, and says what changed. `onChange` receives only that,
`{ status : [ 'draft' ] }`, and `null` for a criterion cleared or back on its default. « Clear all »
gives every one of them **in one call**.

The descriptions carry icons and functions, which do not travel from the server : build them in a
client component.

## Which type to reach for

| `type` | What opens | `value` |
|---|---|---|
| `menu` | A short menu, no search. A sort, a state : up to six or seven options | an id |
| `choice` | One option of a longer list, with a search | an id |
| `choices` | Several options, applied together | a list of ids |
| `remote` | One record searched on the server | `{ id , label }` |
| `period` | Two days, each optional, and shortcuts | `{ from , to }`, ISO days |
| `range` | Sliders, one by field | `{ [field] : { min , max } }` |
| `toggle` | Nothing : the button is on or off | a boolean |
| `custom` | Your own panel | what you want |

`options` goes with the first three, `loader` with `remote`, `fields` with `range`. Everything else a
panel takes goes through `panelProps` : `loading`, `error`, `onReload`, `buckets`, `presets`,
`searchThreshold`, `showAll`…

An option takes a `color`, a CSS colour shown as a dot before its name, and an `iconSrc`, the address of
an icon (SVG, PNG or WebP) drawn on that colour in place of the dot. Its chip shows the same mark. When
only some options have an icon, the others keep a dot in the same space, and the names stay aligned.

```jsx
const CATEGORIES = categories.map( ( { color , icon , id , name } ) => ( { color , iconSrc : icon , id , name } ) )
```

An option carries its `count` when the server gives one. The chip of `remote` needs the `label` of the
record : after a reload only its id is in the address, so read the name with the page.

## In the address of the page

`useFilterParams` writes the address, the cookies when it is given a `pageKey`, goes back to the first
page of results and keeps the scroll. What is left to you is how each value is written :

```jsx
const { pushParams } = useFilterParams( { pageKey : 'orders' } )

const WRITE =
{
    period : ( { from , to } ) => `${ from ?? '' }..${ to ?? '' }` ,
    status : ids => ids.join( ',' ) ,
}

const change = changes => pushParams( Object.entries( changes ).map( ( [ id , value ] ) => (
{
    name      : id ,
    value     : value === null ? null : ( WRITE[ id ]?.( value ) ?? value ) ,
    cookieKey : `${ id }__orders` ,
} ) ) )
```

**Give the bar the values the page was rendered with, not those of the address** : a filter restored
from a cookie is not in the address, and its button would look idle over a list it narrows. A `toggle`
gives `true`, or `false` when it is on by default : write both as text.

## Filters that depend on each other

Nothing to declare : the application adds what the change implies before it passes it on.

```jsx
onChange = { changes => change( 'country' in changes ? { ...changes , city : null } : changes ) }
```

## Letting the reader choose the filters

```jsx
<FilterBar filters={ filters } hidden={ hidden } onChange={ change } onHiddenChange={ applyHidden } />
```

With `onHiddenChange`, a button at the head of the bar chooses the criteria to show, from four on.
It receives `( hidden , changes )` : the ids to hide, and the applied criteria to clear with them.
`onChange` is not called for those, so that one gesture stays one navigation. Store the ids with
`serializeHiddenFilters`, read them back on the server with `parseHiddenFilters`.

## What the bar guarantees

- **An applied criterion keeps its button and its chip**, whatever happens to it : hidden by the
  reader and brought back by a shared link, no longer offered (`available : false`), or with options
  that failed to load. A list must never be shortened by something invisible. An option that is not
  there is named by its id.
- **A sort is not a filter.** With `counted : false` it has its chip, but it is not in the count, and
  « clear all » leaves it.
- **Nothing changed, nothing emitted** : pressing « Apply » on the same choices does not send the
  reader back to the first page.
- **One panel at a time.**

## A panel of your own

```jsx
{
    id          : 'rating' ,
    type        : CUSTOM ,
    label       : 'Rating' ,
    value       : rating ,
    chips       : value => [ { id : String( value ) , label : `${ value } stars and more` } ] ,
    renderPanel : ( { anchorRef , isOpen , onChange , onClose , value } ) =>
        <RatingPanel anchorRef={ anchorRef } isOpen={ isOpen } onChange={ onChange } onClose={ onClose } value={ value } /> ,
}
```

Build it on `AnchoredPanel`, under its button on a desktop and on the whole screen of a phone. It has
to be there while closed, `isOpen` opens it : a panel created by the click has nothing to open yet.

`chips` works on every type. A chip may carry a `next` : the value left once it is removed. Without it,
the criterion is cleared.

## The texts

`label` names the button and the panel. The words of the panels and of the chips come from
`components.filter` ; a criterion changes them with its own bundle, at its `path` : `all`, `search`,
`empty`, `unknown`, and for a period `since`, `until`, `between`.

## Without the bar

Every piece works alone, for a toolbar the bar does not draw : `FilterTrigger`, the panels
(`MenuFilterPanel`, `OptionFilterPicker`, `ChecklistPanel`, `RemoteFilterPicker`, `PeriodFilterPanel`,
`RangeFilterPanel`), `FilterChip`, `ClearFiltersChip`, `FilterSettingsButton`. `useFilterFormat` writes
the text of a period or of a range, `countActiveFilters` counts.

`ToolbarDisclosure` folds a bar away on a page where it takes too much room, and keeps the search
beside it : a text search is not a criterion of the bar.
