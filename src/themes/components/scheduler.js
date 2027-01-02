/**
 * Scheduler class name generators.
 *
 * Shared by the shell, its toolbar and every view : the agenda now, the month
 * grid, the time grid and the resource timeline later. What an event looks like
 * is decided in one place, so a chip in a month cell and a row in an agenda read
 * as the same object seen from two distances.
 *
 * @module themes/components/scheduler
 */

import cn from '../helpers/cn' ;

/** Root of the component. */
export const SCHEDULER = 'flex flex-col gap-3 w-full' ;

/** Navigation and view switching, above the view. */
export const SCHEDULER_TOOLBAR = 'flex flex-wrap items-center gap-2' ;

/**
 * Where a change is said out loud, and nowhere seen.
 *
 * A block that moves is an answer to a sighted reader and to nobody else : the
 * focus has not gone anywhere, so a screen reader has no reason to say a word.
 * This is the one place in the family that exists for what cannot be looked at.
 */
export const SCHEDULER_LIVE = 'sr-only' ;

/** The label naming the span being looked at. */
export const SCHEDULER_PERIOD = 'text-lg font-semibold first-letter:uppercase' ;

/**
 * The agenda, as a column of day groups.
 *
 * It declares a **container**, and its rows answer to that rather than to the
 * viewport. The width that matters to an agenda is its own : the same component
 * sits full-width on a phone, in a 360-pixel panel beside a desktop layout, and
 * in a narrow sidebar — and all three want the same treatment for the same
 * reason. A viewport breakpoint would give the phone the right one and the other
 * two the wrong one.
 */
export const SCHEDULER_AGENDA = '@container flex flex-col gap-4' ;

/** One day of the agenda. */
export const SCHEDULER_AGENDA_DAY = 'flex flex-col gap-2' ;

/**
 * The date heading a day group.
 *
 * It carries its own bottom margin rather than leaning on the group's gap : a
 * date needs more air under it than two rows need between them, otherwise the
 * heading reads as belonging to the first event rather than to all of them.
 */
export const SCHEDULER_AGENDA_DAY_HEADER = 'flex items-baseline gap-2 mb-1 text-sm font-semibold first-letter:uppercase' ;

/** Today's heading, so the eye finds it without counting. */
export const SCHEDULER_AGENDA_DAY_TODAY = 'text-primary' ;

/**
 * One row : the time beside the event, or above it.
 *
 * Given room across, the times sit in a fixed gutter — that is what lets the eye
 * run down a column of start times without reading anything else. Narrow, that
 * gutter is not affordable : sixty-four pixels of it plus the gap is a sixth of a
 * phone, and what pays for it is the title, the one thing the row exists to show.
 * So below `@md` the time moves onto its own line above the card. It costs a line
 * and buys back the whole width.
 */
export const SCHEDULER_AGENDA_ROW = 'flex flex-col gap-0.5 @md:flex-row @md:items-stretch @md:gap-3' ;

/**
 * The time : a full-width line when the agenda is narrow, a fixed right-aligned
 * gutter once it is wide enough to spare one.
 *
 * The two bounds read as `18:00 – 20:00` on one line when stacked, and split in
 * two when the gutter is all there is — see the break in `SchedulerAgenda`, which
 * is toggled by the same container query.
 */
export const SCHEDULER_AGENDA_TIME = 'w-full shrink-0 ps-1 text-start @md:w-16 @md:ps-0 @md:pt-1 @md:text-end font-mono text-xs tabular-nums text-muted' ;

/**
 * An event, as a card in a list.
 *
 * `rounded-field` rather than `rounded-box` : the theme gives three radii, and the
 * one for boxes is meant for a card or a modal. An event is closer to a field —
 * it is what buttons, inputs and tabs use, and what `Calendar` already gives its
 * day cells. Either way the value comes from the theme, so a rounder theme rounds
 * these too.
 */
export const SCHEDULER_EVENT = 'flex-1 min-w-0 rounded-field border border-base-300 border-s-4 px-3 py-2' ;

/**
 * The focus ring of the family, from `barList`'s.
 *
 * Every event in every view has been a `<button>` for several lots and none of
 * them showed where the focus was — which makes tabbing through a week a walk in
 * the dark. One outline, everywhere, so a reader crossing an agenda, a month and
 * a grid is following the same mark.
 *
 * @safelist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-content
 */
export const SCHEDULER_FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-content' ;

/**
 * The same ring, drawn **inside** the element.
 *
 * A placed block touches its neighbours : an outline offset outwards is drawn
 * over the card beside it, and on a busy day the ring of the focused block reads
 * as a border of the one next to it. Inside, it belongs to what it marks.
 *
 * @safelist focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-base-content
 */
export const SCHEDULER_FOCUS_INSET = 'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-base-content' ;

/**
 * An event card that opens something.
 *
 * A `<button>` centres its text and shows no hand ; a card that reads as a
 * paragraph and answers as a control has to say so. It is added **only** where
 * something listens — an agenda nobody wired stays a list, and a list is not a
 * row of dead buttons.
 */
export const SCHEDULER_EVENT_INTERACTIVE = `w-full text-start cursor-pointer hover:border-base-content/30 ${ SCHEDULER_FOCUS }` ;

/** The same event, once it is over. */
export const SCHEDULER_EVENT_PAST = 'opacity-75' ;

/** A cancelled event : struck through, the way a blackout day is in the calendar. */
export const SCHEDULER_EVENT_CANCELLED = 'line-through' ;

/** A postponed event : still there, no longer firm. */
export const SCHEDULER_EVENT_POSTPONED = 'border-dashed' ;

/** Said of an event whose span runs past the day it is drawn in. */
export const SCHEDULER_EVENT_CONTINUES = 'text-muted' ;

/**
 * The month grid.
 *
 * A container, like the agenda : seven columns need roughly 90 pixels each before
 * a title is worth printing, and below that the cells show density instead. What
 * decides is the grid's own width, never the window's.
 */
export const SCHEDULER_MONTH = '@container flex flex-col' ;

/** The weekday header row. */
export const SCHEDULER_MONTH_WEEKDAYS = 'grid grid-cols-7 border-b border-base-300' ;

/** One weekday name. */
export const SCHEDULER_MONTH_WEEKDAY = 'truncate px-1 py-1.5 text-center text-xs font-semibold uppercase text-muted' ;

/** One week row. */
export const SCHEDULER_MONTH_WEEK = 'grid grid-cols-7' ;

/** One day cell. */
export const SCHEDULER_MONTH_CELL = 'flex min-h-14 flex-col gap-0.5 border-b border-e border-base-300 p-1 text-start @2xl:min-h-24' ;

/** A cell of the previous or next month — present for the grid's sake, not for its own. */
export const SCHEDULER_MONTH_CELL_OUTSIDE = 'bg-base-200/70' ;

/** The cell the reader is most likely looking for. */
export const SCHEDULER_MONTH_CELL_TODAY = 'bg-primary/10' ;

/** The day number. */
export const SCHEDULER_MONTH_DAYNUM = 'px-0.5 text-xs font-medium tabular-nums text-base-content/80' ;

/** Today's number, marked the way the calendar marks it. */
export const SCHEDULER_MONTH_DAYNUM_TODAY = 'inline-flex size-5 items-center justify-center rounded-full bg-primary font-semibold text-primary-content' ;

/** The number of a day outside the month. */
export const SCHEDULER_MONTH_DAYNUM_OUTSIDE = 'text-muted' ;

/**
 * Height of one rail, in pixels : the chip's `leading-5` plus the `gap-y-0.5`
 * between two of them.
 *
 * It is a number rather than a class because the cells have to **reserve** the
 * space the rails take — the rails are an overlay, and a layout that lets them
 * float over the day numbers is the classic way a month grid ends up unreadable.
 * Kept next to the classes it is derived from, so the two move together.
 */
export const MONTH_RAIL_HEIGHT = 22 ;

/** Height reserved above the rails for the day number. */
export const MONTH_HEADER_HEIGHT = 24 ;

/** The rails, laid over the seven columns of a week. */
export const SCHEDULER_MONTH_RAILS = 'pointer-events-none absolute inset-x-0 top-6 grid grid-cols-7 gap-y-0.5 px-1' ;

/** « +2 more ». */
export const SCHEDULER_MONTH_MORE = 'w-full truncate rounded-field px-1 text-start text-xs font-medium text-muted hover:bg-base-300' ;

/** The dots standing in for the chips when the grid is too narrow to name anything. */
export const SCHEDULER_MONTH_DOTS = 'flex flex-wrap gap-0.5 px-0.5 @2xl:hidden' ;

/** One dot. */
export const SCHEDULER_MONTH_DOT = 'size-1.5 rounded-full' ;

/** An event as a chip : one line, in a cell, sized by its span. */
export const SCHEDULER_EVENT_CHIP = 'pointer-events-auto flex min-w-0 items-center rounded-field border-s-2' ;

/**
 * The two sizes a chip comes in.
 *
 * `sm` is calibrated for a month cell, where the rail height is fixed and every
 * pixel is contested. `md` is for a list — the day popover, and the editor later —
 * where the same text at the cell's size is simply too small to read, especially
 * on the phone where that list takes the whole screen.
 */
export const chipSizeMap =
{
    sm : 'gap-1 px-1 text-xs leading-5' ,
    md : 'gap-2 px-2 py-1 text-sm leading-6' ,
} ;

/** The sizes {@link chipSizeMap} covers. */
export const chipSizes = Object.keys( chipSizeMap ) ;

/** A chip whose event started before the row it is drawn in. */
export const SCHEDULER_EVENT_CHIP_FROM = 'rounded-s-none border-s-0' ;

/** A chip whose event runs past the row it is drawn in. */
export const SCHEDULER_EVENT_CHIP_TO = 'rounded-e-none' ;

/**
 * The time grid — one column per day, hours down the side.
 *
 * A container again : seven columns of events need width, and what decides is
 * the grid's own. Below it the columns keep a floor and the area scrolls
 * sideways, because squeezing seven days into a phone does not make a week
 * readable — it makes it wrong.
 */
export const SCHEDULER_TIMEGRID = '@container flex flex-col overflow-hidden rounded-box border border-base-300' ;

/** The row naming the days, above everything and outside the scroll up and down. */
export const SCHEDULER_TIMEGRID_HEAD = 'flex border-b border-base-300 bg-base-100' ;

/** The all-day band, between the day names and the hours. */
export const SCHEDULER_TIMEGRID_ALLDAY = 'flex border-b border-base-300 bg-base-100' ;

/** What holds the days of these two rows : it follows the hours when they scroll sideways. */
export const SCHEDULER_TIMEGRID_STRIP = 'min-w-0 flex-1 overflow-hidden' ;

/** The scrolling part : the hours. */
export const SCHEDULER_TIMEGRID_BODY = 'flex scroll-ps-14 overflow-y-auto overflow-x-auto' ;

/** The hour gutter, on the inline-start edge of every row. It stays there when the days scroll sideways. */
export const SCHEDULER_TIMEGRID_GUTTER = 'sticky start-0 w-14 shrink-0 border-e border-base-300 bg-base-100' ;

/** The gutter over the events, once they scroll under it. Before that, the dot of the current hour overlaps it. */
export const SCHEDULER_TIMEGRID_GUTTER_OVER = 'z-30' ;

/** One hour label, hung on its own line. */
export const SCHEDULER_TIMEGRID_HOUR = 'absolute end-1 -translate-y-1/2 font-mono text-xs tabular-nums text-muted' ;

/** The columns, side by side. */
export const SCHEDULER_TIMEGRID_COLUMNS = 'relative flex flex-1' ;

/** One day column. */
export const SCHEDULER_TIMEGRID_COLUMN = 'relative min-w-24 flex-1 border-e border-base-200 last:border-e-0' ;

/** A column standing for a day off. */
export const SCHEDULER_TIMEGRID_COLUMN_WEEKEND = 'bg-base-200/40' ;

/** A line at the hour. */
export const SCHEDULER_TIMEGRID_LINE = 'pointer-events-none absolute inset-x-0 border-t border-base-300' ;

/** A line at the half hour — present, and quieter. */
export const SCHEDULER_TIMEGRID_LINE_HALF = 'pointer-events-none absolute inset-x-0 border-t border-base-200' ;

/** The day name and number, above a column. */
export const SCHEDULER_TIMEGRID_DAY = 'flex min-w-24 flex-1 flex-col items-center border-e border-base-200 py-1 last:border-e-0' ;

/** The weekday, above its number. */
export const SCHEDULER_TIMEGRID_DAY_NAME = 'text-xs font-medium uppercase text-muted' ;

/** The day number. */
export const SCHEDULER_TIMEGRID_DAY_NUMBER = 'text-base font-semibold tabular-nums' ;

/** Today's number, marked as it is everywhere else. */
export const SCHEDULER_TIMEGRID_DAY_TODAY = 'inline-flex size-7 items-center justify-center rounded-full bg-primary text-primary-content' ;

/**
 * An event, placed on the axis.
 *
 * Carries neither padding nor leading : both belong to the block's *mode*, and
 * a mode class is appended after this one so it wins the cascade.
 */
export const SCHEDULER_TIMEGRID_EVENT = `absolute overflow-hidden rounded-field border-s-4 px-1.5 text-xs ${ SCHEDULER_FOCUS_INSET }` ;

/**
 * Height, in pixels, a card needs before its title and its span can sit on two
 * lines : two lines of `text-xs` at 1.25 plus the padding. Fixed : more space in the texts does not change it.
 *
 * Below it the card goes to one line, because **a card too short for what it
 * prints does not overflow — it cuts a line of text in half**, which is how a
 * half-hour slot at the default zoom ends up unreadable. The threshold is in
 * pixels rather than in minutes on purpose : what decides is the room there is,
 * and the same half hour is comfortable at 96 px an hour.
 */
export const TIMEGRID_STACKED_HEIGHT = 34 ;

/** A card with the room for its title over its span. */
export const SCHEDULER_TIMEGRID_EVENT_STACKED = 'py-0.5 leading-[1.25]' ;

/**
 * A card that has room for one line : the title, and the start time after it.
 *
 * The line is **centred** rather than hung from the top. A stacked card fills its
 * own height, so where its text starts is where the event starts ; a single line
 * in a card twice its height only looks dropped in.
 */
export const SCHEDULER_TIMEGRID_EVENT_COMPACT = 'flex items-center py-0 leading-none' ;

/** The line itself, inside a compact card : the two texts share a baseline. */
export const SCHEDULER_TIMEGRID_EVENT_LINE = 'flex w-full min-w-0 items-baseline gap-1' ;

/**
 * An event that answers to a drag.
 *
 * Deliberately **without** `touch-none` : a finger has to be able to scroll the
 * grid, and a surface that refuses to scroll wherever an event happens to sit
 * makes a busy day unreachable. The scroll is refused later, once the long press
 * has said this is a drag — see {@link module:hooks/usePointerDrag}.
 */
export const SCHEDULER_TIMEGRID_EVENT_MOVABLE = 'cursor-grab select-none' ;

/** The block left behind at the position a drag started from. */
export const SCHEDULER_TIMEGRID_EVENT_GHOST = 'opacity-40' ;

/** The block following the pointer : above everything, and never a target itself. */
export const SCHEDULER_TIMEGRID_EVENT_DRAGGING = 'pointer-events-none z-30 cursor-grabbing shadow-lg ring-2 ring-base-content/20' ;

/**
 * Height, in pixels, below which a card shows only its closing handle.
 *
 * Two eight-pixel strips on a twenty-four pixel card leave eight pixels to take
 * the block by, which takes the move away to give the resize. The closing edge
 * is the one that gets adjusted, so it is the one that stays.
 */
export const TIMEGRID_BOTH_HANDLES_HEIGHT = 28 ;

/**
 * A resize handle : a strip along an edge of a card.
 *
 * **Hidden, and inert, wherever there is no hover.** A finger cannot aim at eight
 * pixels, and a handle that only *looks* absent would still swallow the press
 * that was meant to move the block. The `hover: hover` guard is what keeps a
 * tablet from inheriting a desktop affordance ; touch resizing goes through the
 * editor instead.
 *
 * @safelist [@media(hover:hover)]:group-hover:opacity-100
 */
export const SCHEDULER_TIMEGRID_HANDLE = 'pointer-events-none absolute inset-x-0 z-10 flex h-2 items-center justify-center opacity-0 [@media(hover:hover)]:group-hover:pointer-events-auto [@media(hover:hover)]:group-hover:opacity-100' ;

/** The handle of the opening edge. */
export const SCHEDULER_TIMEGRID_HANDLE_START = 'top-0 cursor-ns-resize' ;

/** The handle of the closing edge. */
export const SCHEDULER_TIMEGRID_HANDLE_END = 'bottom-0 cursor-ns-resize' ;

/** What a handle actually shows : a grip, not a bar across the card. */
export const SCHEDULER_TIMEGRID_HANDLE_GRIP = 'h-0.5 w-5 rounded-full bg-base-content/40' ;

/** A card whose edges answer to a drag. */
export const SCHEDULER_TIMEGRID_EVENT_RESIZABLE = 'group' ;

/**
 * The range being drawn on an empty column.
 *
 * Dashed, because it does not exist yet — and its text is `base-content`, never
 * the accent it is tinted with : the contrast of a token is only guaranteed
 * against its own `-content` pair.
 */
export const SCHEDULER_TIMEGRID_DRAFT = 'pointer-events-none absolute z-30 flex items-center overflow-hidden rounded-field border-2 border-dashed border-primary bg-primary/10 px-1.5 text-xs leading-none text-base-content' ;

/** A column that answers to a press on its empty space. */
export const SCHEDULER_TIMEGRID_COLUMN_CREATABLE = 'cursor-cell' ;

/**
 * The body of the event panel.
 *
 * A container again : the panel is a phone-wide sheet as readily as a side
 * panel, and what decides the row layout is its own width — never the window's.
 */
export const SCHEDULER_PANEL = '@container flex flex-col' ;

/**
 * When the event happens, said in one line.
 *
 * Every block of the panel carries its **own** vertical padding rather than
 * leaning on a gap : the rows are separated by a rule, and a rule wants the same
 * air above it as below it — which a single gap cannot give it.
 */
export const SCHEDULER_PANEL_WHEN = 'flex flex-wrap items-center gap-2 py-3 text-sm font-medium' ;

/** Where a rescheduled event used to sit. */
export const SCHEDULER_PANEL_PREVIOUS = 'border-t border-base-200 py-3 text-xs text-muted first-letter:uppercase' ;

/**
 * One property : its name, and its value.
 *
 * Side by side as soon as there is room, and the label column stays **narrow** :
 * a wide one leaves a canyon between `Location` and `Salle Bleue`, and two things
 * that far apart stop reading as one line.
 *
 * The vertical padding is what makes a list of rules read as a list rather than
 * as a stack of cramped bands — a value pressed against the rule above it reads
 * as belonging to the row before.
 */
export const SCHEDULER_PANEL_ROW = 'grid gap-0.5 border-t border-base-200 py-3 @sm:grid-cols-[6.5rem_1fr] @sm:gap-3' ;

/** The name of a property. */
export const SCHEDULER_PANEL_LABEL = 'text-xs font-semibold uppercase tracking-wide text-muted' ;

/** Its value — free text from a payload, so it has to be allowed to wrap. */
export const SCHEDULER_PANEL_VALUE = 'text-sm break-words whitespace-pre-line' ;

/** The theme's colours, offered before any other. */
export const SCHEDULER_PANEL_SWATCHES = 'flex flex-wrap gap-1.5' ;

/** One of them. */
export const SCHEDULER_PANEL_SWATCH = 'size-6 rounded-field border border-base-300' ;

/** The one in force. */
export const SCHEDULER_PANEL_SWATCH_ON = 'ring-2 ring-base-content/50 ring-offset-1 ring-offset-base-100' ;

/** The editing form — its rows breathe like the reading ones. */
export const SCHEDULER_PANEL_FORM = 'flex flex-col gap-3 py-1' ;

/** The two ends of a span, side by side once there is room for them. */
export const SCHEDULER_PANEL_SPAN = 'grid gap-3 @sm:grid-cols-2' ;

/** Said where a value is shown but cannot be changed. */
export const SCHEDULER_PANEL_NOTE = 'text-xs text-muted' ;

/**
 * The resource timeline — time across, resources down.
 *
 * A container, like every other view : what decides whether the rows breathe is
 * the component's own width, never the window's.
 */
export const SCHEDULER_TIMELINE = '@container flex flex-col overflow-hidden rounded-box border border-base-300' ;

/**
 * The one element that scrolls, in both directions.
 *
 * What takes the focus stops under the ruler and beside the names. A link among the names is always
 * in view : its focus does not move the hours.
 */
export const SCHEDULER_TIMELINE_BODY = 'overflow-auto scroll-ps-32 scroll-pt-8 @lg:scroll-ps-44 has-[.sticky_:focus]:scroll-ps-0' ;

/** The ruler, above the rows and staying there. */
export const SCHEDULER_TIMELINE_HEAD = 'sticky top-0 z-30 flex border-b border-base-300 bg-base-100' ;

/**
 * One mark on that ruler.
 *
 * The half-width shift is applied by the view rather than here : a day names a
 * *span* and belongs in the middle of it, an hour names an instant and belongs
 * on it — and the very first mark would lose its left half off the edge.
 */
export const SCHEDULER_TIMELINE_TICK = 'absolute top-1 whitespace-nowrap font-mono text-xs tabular-nums text-muted' ;

/**
 * The head of a row : the resource's name.
 *
 * Sticky rather than outside the scrolling area — two scrollers kept in step is
 * a synchronisation nobody wins, and a `sticky` column costs one declaration.
 */
export const SCHEDULER_TIMELINE_RESOURCE = 'sticky start-0 z-20 flex w-32 shrink-0 items-center border-e border-base-300 bg-base-100 px-2 @lg:w-44' ;

/** One resource, across the whole axis. */
export const SCHEDULER_TIMELINE_ROW = 'flex border-b border-base-200 last:border-b-0' ;

/** Where its events are placed. */
export const SCHEDULER_TIMELINE_TRACK = 'relative shrink-0' ;

/** Height of one lane. A row of three overlapping bookings is three lanes tall. */
export const TIMELINE_LANE_HEIGHT = 34 ;

/** An event, placed along the axis. */
export const SCHEDULER_TIMELINE_EVENT = `absolute flex items-center overflow-hidden rounded-field border-s-4 px-1.5 text-xs leading-none ${ SCHEDULER_FOCUS_INSET }` ;

/**
 * Width, in pixels, under which a block stops printing anything.
 *
 * A week of days makes an hour worth a handful of pixels — arithmetic that is
 * right and a rendering that is not. Below this, the padding, the radius and the
 * inline rule are dropped : a legitimate sliver should read as a mark, not as a
 * broken pill.
 */
export const TIMELINE_NARROW = 26 ;

/** A block too short to hold anything but its own colour. */
export const SCHEDULER_TIMELINE_EVENT_NARROW = 'px-0 rounded-sm border-s-0' ;

/**
 * The title of a block too narrow to hold it, written beside the bar.
 *
 * A sibling rather than a child : the block clips its own overflow, and this has
 * to escape it. Inert, so it never comes between the reader and the bar it names.
 */
export const SCHEDULER_TIMELINE_ASIDE = 'pointer-events-none absolute z-10 flex items-center whitespace-nowrap text-xs leading-none text-muted' ;

/** A grip on one edge of a block. */
export const SCHEDULER_TIMELINE_RULE = 'pointer-events-none absolute inset-y-0 z-10 w-2 opacity-0 [@media(hover:hover)]:group-hover:pointer-events-auto [@media(hover:hover)]:group-hover:opacity-100' ;

/**
 * The hours a resource is closed.
 *
 * Drawn from what the data says, and **only** from that : a resource declaring
 * no hours shades nothing. Silence is not a closure, and hatching a whole row
 * because a payload omitted its opening hours would state something nobody said.
 */
export const SCHEDULER_TIMELINE_CLOSED = 'pointer-events-none absolute inset-y-0 bg-base-content/[0.06]' ;

/** The range being drawn on an empty row. */
export const SCHEDULER_TIMELINE_DRAFT = 'pointer-events-none absolute inset-y-1 z-30 flex items-center overflow-hidden rounded-field border-2 border-dashed border-primary bg-primary/10 text-base-content' ;

/** Now, down the whole grid. */
export const SCHEDULER_TIMELINE_NOW = 'pointer-events-none absolute inset-y-0 z-20 border-s-2 border-error' ;

/** The line saying where now is. */
export const SCHEDULER_NOW = 'pointer-events-none absolute inset-x-0 z-20 border-t-2 border-error' ;

/** The dot anchoring that line to the inline-start edge. */
export const SCHEDULER_NOW_DOT = 'absolute -start-1 -top-1.5 size-2.5 rounded-full bg-error' ;

/**
 * DaisyUI tokens an event can be tinted with.
 *
 * **The text is never the token's colour.** A theme only guarantees a contrast
 * within its own pairs : `base-content` reads on the `base-*` surfaces, and
 * `<token>-content` reads on `<token>`. Nothing promises that `text-warning` is
 * legible on a wash of `warning` — and it is not, in either theme, which is how a
 * calendar ends up with events one has to squint at.
 *
 * So the hue lives where it cannot hurt : a 20 % wash for the fill and the
 * inline-start rule at full strength, which is what actually carries the colour
 * at a glance. The label stays `base-content`, on a surface still close enough to
 * `base-100` for that to hold.
 *
 * Each entry is a whole literal, so the three parts can never disagree and the
 * scanner always sees them.
 *
 * @safelist bg-primary/20 border-s-primary
 * @safelist bg-secondary/20 border-s-secondary
 * @safelist bg-accent/20 border-s-accent
 * @safelist bg-info/20 border-s-info
 * @safelist bg-success/20 border-s-success
 * @safelist bg-warning/20 border-s-warning
 * @safelist bg-error/20 border-s-error
 * @safelist bg-neutral/20 border-s-neutral
 */
export const colorMap =
{
    primary   : 'bg-primary/20 border-s-primary text-base-content' ,
    secondary : 'bg-secondary/20 border-s-secondary text-base-content' ,
    accent    : 'bg-accent/20 border-s-accent text-base-content' ,
    info      : 'bg-info/20 border-s-info text-base-content' ,
    success   : 'bg-success/20 border-s-success text-base-content' ,
    warning   : 'bg-warning/20 border-s-warning text-base-content' ,
    error     : 'bg-error/20 border-s-error text-base-content' ,
    neutral   : 'bg-neutral/20 border-s-neutral text-base-content' ,
} ;

/** The tokens {@link colorMap} covers. */
export const colors = Object.keys( colorMap ) ;

/** Used when an event names no color of its own — visible on a `base-100` surface. */
export const DEFAULT_EVENT_COLOR = 'bg-base-200 border-s-base-content/40 text-base-content' ;

/**
 * The same tokens at full strength, for the dots that stand in for a whole event.
 *
 * {@link colorMap} washes its fill to 20 % because text has to stay legible on
 * top of it. A dot carries no text : it *is* the colour, and at six pixels a 20 %
 * wash is indistinguishable from grey — which is exactly how an event that had
 * named a colour ended up looking as though it had not.
 *
 * @safelist bg-primary bg-secondary bg-accent bg-info bg-success bg-warning bg-error bg-neutral
 */
export const dotMap =
{
    primary   : 'bg-primary' ,
    secondary : 'bg-secondary' ,
    accent    : 'bg-accent' ,
    info      : 'bg-info' ,
    success   : 'bg-success' ,
    warning   : 'bg-warning' ,
    error     : 'bg-error' ,
    neutral   : 'bg-neutral' ,
} ;

/**
 * Resolves a color into what a dot needs : a class, or an inline fill.
 *
 * @param {string} [color] - A token from {@link colors}, or any CSS color.
 * @returns {{ className: string, style: Object|undefined }}
 *
 * @example
 * resolveDotColor( 'info' )      // → { className : 'bg-info' , style : undefined }
 * resolveDotColor( '#7B1E3A' )   // → { className : '' , style : { backgroundColor : '#7B1E3A' } }
 */
export const resolveDotColor = ( color ) =>
{
    if ( !color )
    {
        return { className : 'bg-base-content/40' , style : undefined } ;
    }

    if ( color in dotMap )
    {
        return { className : dotMap[ color ] , style : undefined } ;
    }

    return { className : '' , style : { backgroundColor : color } } ;
} ;

/**
 * Resolves an event color into classes, or into an inline style when it is not a
 * DaisyUI token.
 *
 * @param {string} [color] - A token from {@link colors}, or any CSS color.
 * @returns {{ definition: Object, style: Object|undefined }}
 *
 * @example
 * resolveEventColor( 'primary' )
 * // → { definition : { 'bg-primary/20 border-s-primary text-base-content' : true } , style : undefined }
 *
 * resolveEventColor( '#7B1E3A' )
 * // → { definition : { 'text-base-content' : true } , style : { backgroundColor : 'color-mix(…)' , … } }
 */
export const resolveEventColor = ( color ) =>
{
    if ( !color )
    {
        return { definition : { [ DEFAULT_EVENT_COLOR ] : true } , style : undefined } ;
    }

    if ( color in colorMap )
    {
        return { definition : { [ colorMap[ color ] ] : true } , style : undefined } ;
    }

    // The parts of `colorMap`, the colour being inline : it never paints the text.
    return {
        definition : { 'text-base-content' : true } ,
        style :
        {
            backgroundColor        : `color-mix(in oklab, ${ color } 20%, transparent)` ,
            borderInlineStartColor : color ,
        } ,
    } ;
} ;

/**
 * Generates the className for the scheduler root.
 *
 * @param {Object} [props]
 * @param {Object} [props.after] - Class definitions to append.
 * @param {Object} [props.before] - Class definitions to prepend.
 * @param {string} [props.beforeClassName] - ClassName to prepend.
 * @param {string} [props.className] - ClassName to append.
 * @returns {string}
 */
export const getSchedulerClasses = ({ after , before , beforeClassName , className } = {} ) =>
    cn( beforeClassName , SCHEDULER , { ...before , ...after } , className ) ;

/**
 * Generates the className for the toolbar.
 *
 * @param {Object} [props]
 * @param {string} [props.className] - ClassName to append.
 * @returns {string}
 */
export const getSchedulerToolbarClasses = ({ className } = {} ) => cn( SCHEDULER_TOOLBAR , className ) ;

/**
 * Generates the className for the agenda view.
 *
 * @param {Object} [props]
 * @param {string} [props.className] - ClassName to append.
 * @returns {string}
 */
export const getAgendaClasses = ({ className } = {} ) => cn( SCHEDULER_AGENDA , className ) ;

/**
 * Generates the className for a day group of the agenda.
 *
 * @param {Object} [props]
 * @param {string} [props.className] - ClassName to append.
 * @returns {string}
 */
export const getAgendaDayClasses = ({ className } = {} ) => cn( SCHEDULER_AGENDA_DAY , className ) ;

/**
 * Generates the className for the heading of a day group.
 *
 * @param {Object} [props]
 * @param {boolean} [props.today] - The group is today's.
 * @param {string} [props.className] - ClassName to append.
 * @returns {string}
 */
export const getAgendaDayHeaderClasses = ({ today , className } = {} ) => cn
(
    SCHEDULER_AGENDA_DAY_HEADER ,
    { ...today && { [ SCHEDULER_AGENDA_DAY_TODAY ] : true } } ,
    className ,
) ;

/**
 * Generates the className for one row of the agenda.
 *
 * @param {Object} [props]
 * @param {string} [props.className] - ClassName to append.
 * @returns {string}
 */
export const getAgendaRowClasses = ({ className } = {} ) => cn( SCHEDULER_AGENDA_ROW , className ) ;

/**
 * Generates the className of an event card, and the inline style a free color needs.
 *
 * @param {Object} [props]
 * @param {Object} [props.after] - Class definitions to append.
 * @param {Object} [props.before] - Class definitions to prepend.
 * @param {string} [props.beforeClassName] - ClassName to prepend.
 * @param {string} [props.className] - ClassName to append.
 * @param {string} [props.color] - A token from {@link colors}, or any CSS color.
 * @param {boolean} [props.dragging] - The card is the one following the pointer.
 * @param {boolean} [props.ghost] - The card is the trace left where a drag began.
 * @param {boolean} [props.movable] - The card answers to a drag.
 * @param {boolean} [props.past] - The event is over.
 * @param {string} [props.status] - One of the statuses of a normalized record.
 * @returns {{ className: string, style: Object|undefined }}
 *
 * @example
 * const { className , style } = getSchedulerEventClasses({ color : 'primary' , status : 'cancelled' }) ;
 */
export const getSchedulerEventClasses = ({ after , before , beforeClassName , className , color , dragging , ghost , movable , past , status } = {} ) =>
{
    const { definition , style } = resolveEventColor( color ) ;

    return {
        className : cn
        (
            beforeClassName ,
            SCHEDULER_EVENT ,
            {
                ...before ,
                ...definition ,
                ...past && { [ SCHEDULER_EVENT_PAST ] : true } ,
                ...status === 'cancelled' && { [ SCHEDULER_EVENT_CANCELLED ] : true } ,
                ...status === 'postponed' && { [ SCHEDULER_EVENT_POSTPONED ] : true } ,
                ...movable && { [ SCHEDULER_TIMEGRID_EVENT_MOVABLE ] : true } ,
                ...ghost && { [ SCHEDULER_TIMEGRID_EVENT_GHOST ] : true } ,
                ...dragging && { [ SCHEDULER_TIMEGRID_EVENT_DRAGGING ] : true } ,
                ...after ,
            } ,
            className ,
        ) ,
        style ,
    } ;
} ;

/**
 * Generates the className of an event chip, and the inline style a free color needs.
 *
 * The chip is the compact form of an event — a month cell, an all-day band, a
 * timeline row. It shares its colour resolution with the card, so the same event
 * reads as the same object whether it is a row in an agenda or a bar in a grid.
 *
 * @param {Object} [props]
 * @param {string} [props.className] - ClassName to append.
 * @param {string} [props.color] - A token from {@link colors}, or any CSS color.
 * @param {boolean} [props.continuesBefore] - The event started before this row.
 * @param {boolean} [props.continuesAfter] - The event runs past this row.
 * @param {boolean} [props.past] - The event is over.
 * @param {'sm'|'md'} [props.size='sm'] - `sm` for a month cell, `md` for a list.
 * @param {string} [props.status] - One of the statuses of a normalized record.
 * @returns {{ className: string, style: Object|undefined }}
 */
export const getSchedulerChipClasses = ({ className , color , continuesBefore , continuesAfter , past , size = 'sm' , status } = {} ) =>
{
    const { definition , style } = resolveEventColor( color ) ;

    return {
        className : cn
        (
            SCHEDULER_EVENT_CHIP ,
            chipSizeMap[ size ] ?? chipSizeMap.sm ,
            // Placed on a rail beside its neighbours, like a block : inside.
            // A chip that is not a control never matches `focus-visible` anyway.
            SCHEDULER_FOCUS_INSET ,
            {
                ...definition ,
                // A bar cut at a row edge loses the corner and the rule on that side,
                // so the eye reads one span across two rows rather than two events.
                ...continuesBefore && { [ SCHEDULER_EVENT_CHIP_FROM ] : true } ,
                ...continuesAfter && { [ SCHEDULER_EVENT_CHIP_TO ] : true } ,
                ...past && { [ SCHEDULER_EVENT_PAST ] : true } ,
                ...status === 'cancelled' && { [ SCHEDULER_EVENT_CANCELLED ] : true } ,
                ...status === 'postponed' && { [ SCHEDULER_EVENT_POSTPONED ] : true } ,
            } ,
            className ,
        ) ,
        style ,
    } ;
} ;

/**
 * Generates the className of a month day cell.
 *
 * @param {Object} [props]
 * @param {string} [props.className] - ClassName to append.
 * @param {boolean} [props.outside] - The day belongs to a neighbouring month.
 * @param {boolean} [props.today] - The day is today.
 * @returns {string}
 */
export const getMonthCellClasses = ({ className , outside , today } = {} ) => cn
(
    SCHEDULER_MONTH_CELL ,
    // A cell fills its share of the grid, edge to edge : an outline drawn outside
    // it lands on its neighbours.
    SCHEDULER_FOCUS_INSET ,
    {
        ...outside && { [ SCHEDULER_MONTH_CELL_OUTSIDE ] : true } ,
        ...today && { [ SCHEDULER_MONTH_CELL_TODAY ] : true } ,
    } ,
    className ,
) ;

/**
 * Generates the className of a month day number.
 *
 * @param {Object} [props]
 * @param {boolean} [props.outside] - The day belongs to a neighbouring month.
 * @param {boolean} [props.today] - The day is today.
 * @returns {string}
 */
export const getMonthDayNumberClasses = ({ outside , today } = {} ) => cn
(
    SCHEDULER_MONTH_DAYNUM ,
    {
        ...today && { [ SCHEDULER_MONTH_DAYNUM_TODAY ] : true } ,
        ...outside && !today && { [ SCHEDULER_MONTH_DAYNUM_OUTSIDE ] : true } ,
    } ,
) ;

/* ── SlotPicker ──────────────────────────────────────────────────────────── */

/** Root of the picker. A container, like every view of the family. */
export const SLOTPICKER = '@container flex flex-col gap-3 w-full' ;

/**
 * The two halves : a month, and the slots of the day it points at.
 *
 * Side by side once the component is wide enough to hold both, stacked below —
 * and it is the **component's** width that decides, never the window's. A picker
 * in a booking column on a desktop wants the stacked layout for the same reason
 * a phone does.
 */
export const SLOTPICKER_BODY = 'flex flex-col gap-4 @2xl:flex-row @2xl:items-start' ;

/**
 * The calendar side.
 *
 * **No width of its own.** `Calendar` is an `inline-flex` of square day cells —
 * `btn btn-sm btn-square`, shared with the seven date inputs — so it already
 * knows how wide a month is. Imposing a column wider than that leaves a band of
 * nothing between the month and the rule beside it.
 *
 * Stacked, it is **centred** rather than stretched : those cells are squares by
 * design, and pulling a seven-column grid across a phone would leave each of
 * them sitting at the left of its column, ragged. Centring is what a fixed-width
 * block does honestly in a wider space.
 */
export const SLOTPICKER_CALENDAR = 'flex w-full shrink-0 justify-center @2xl:block @2xl:w-auto' ;

/** The slots side, separated by a rule only when it sits beside the month. */
export const SLOTPICKER_PANE = 'min-w-0 flex-1 @2xl:border-s @2xl:border-base-300 @2xl:ps-4' ;

/** The line saying which day is being looked at, and how much is free in it. */
export const SLOTPICKER_HEAD = 'flex flex-wrap items-baseline justify-between gap-2 pb-2' ;

/** The day itself. */
export const SLOTPICKER_DAY = 'font-semibold first-letter:uppercase' ;

/** How many slots there are — the answer before the reader counts them. */
export const SLOTPICKER_COUNT = 'text-sm text-muted' ;

/** One group of slots : a half-day, or a resource. */
export const SLOTPICKER_GROUP = 'flex flex-col gap-1.5' ;

/** Its heading. */
export const SLOTPICKER_GROUP_LABEL = 'text-xs font-semibold uppercase tracking-wide text-muted' ;

/** The groups, one under another. */
export const SLOTPICKER_GROUPS = 'flex flex-col gap-4' ;

/**
 * The slots themselves.
 *
 * A grid that fills rather than a flex row : times are all the same width, so
 * they line up in columns and the eye runs down them. `minmax` keeps a target a
 * thumb can hit at any width.
 */
export const SLOTPICKER_GRID = 'grid gap-1.5 grid-cols-[repeat(auto-fill,minmax(5rem,1fr))]' ;

/** One free slot. `rounded-field`, like every other control of the theme. */
export const SLOTPICKER_SLOT = `rounded-field border border-base-300 px-2 py-2 text-center font-mono text-sm tabular-nums transition-colors hover:border-primary hover:text-primary ${ SCHEDULER_FOCUS }` ;

/** The one that was chosen. */
export const SLOTPICKER_SLOT_ON = 'border-primary bg-primary font-semibold text-primary-content hover:text-primary-content' ;

/**
 * Generates the className of a slot.
 *
 * @param {Object} [props]
 * @param {string} [props.className] - ClassName to append.
 * @param {boolean} [props.selected] - The slot is the chosen one.
 * @returns {string}
 */
export const getSlotClasses = ({ className , selected } = {} ) => cn
(
    SLOTPICKER_SLOT ,
    { ...selected && { [ SLOTPICKER_SLOT_ON ] : true } } ,
    className ,
) ;

export default getSchedulerClasses ;
