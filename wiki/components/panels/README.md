# `panels`

Content that sits beside, or over, what the reader is doing.

## Which one to reach for

| The need | Component |
|---|---|
| Two areas read together, whose sizes the reader chooses | `SplitView` |
| A column of a fixed width beside the content, a drawer on a phone | `SplitPanel` |
| A step apart, over the page : a cart, a form, a confirmation | `SidePanel` |
| A few settings hooked to their button | `AnchoredPanel` |
| A list of groups, and the content of the one chosen | `GroupBrowser` |

`SplitView` and `SplitPanel` cover nothing. `SidePanel` covers the page and keeps the focus until it
is closed.

## Two areas, one separator

```jsx
import SplitView from 'oihana-next-ui/components/panels/SplitView'

<SplitView
    defaultSize = { 35 }
    end         = { <Record id={ id } /> }
    minEnd      = { 320 }
    minStart    = { 220 }
    start       = { <List onSelect={ setId } /> }
/>
```

Sizes are in percent of the whole, for the first area. The least sizes are in pixels : when the
window narrows, the areas give way down to them.

| Gesture | What it does |
|---|---|
| Drag, mouse or finger | Moves the separator ; `Escape` gives up |
| Double click | Back to `defaultSize` |
| Arrows, with `Shift` for more | 2 %, or 10 % |
| `Home`, `End` | As far as the least sizes allow |
| `Enter`, with `collapsible` | Folds and unfolds the first area |

A folded area slides out, unless the device asks for less motion or `animate={ false }`. Its content
stays mounted.

`onChange` is called when the separator is released, not on the way.

### On a phone

Under `breakpoint` (`md`), the areas follow each other and the separator is gone. `breakpoint={ null }`
splits them on every screen, which mostly makes sense one above the other.

`breakpoint` is the width at 100 % : with [larger texts](../../display/application/README.md#the-size-of-the-texts),
the areas wait for a wider screen. For a class or a width of yours that goes with it,
`useScaledBreakpoint( 'md' )` gives the breakpoint in use.

### One above the other

`orientation="vertical"` shares a height, so the root needs one. Give it from the same breakpoint, or
the areas are squeezed on a phone :

```jsx
<SplitView className="md:h-96" end={ preview } orientation="vertical" start={ editor } />
```

### Kept on the device

`storageKey="customers.split"` keeps the size, and the fold. The page first shows `defaultSize`, then
the size kept. To keep it with the account instead, hold it yourself :

```jsx
<SplitView end={ … } onChange={ save } size={ preferences.split } start={ … } />
```

### Three areas

Put a `SplitView` in the `end` of another.
