# The standards, and where the library stands

Which texts apply, what they ask, and, criterion by criterion, what the library does, what it does not do yet, and what
is yours. What the components do in practice is in [Accessibility](README.md).

State on 2 January 2027. The laws and the standards move : follow the links before you rely on a date. This page is not
legal advice.

🚨 **Using the library does not make a site conform.** WCAG judges
[full pages](https://www.w3.org/WAI/WCAG22/Understanding/conformance), with your texts, your images and your colours in
them. The library has not been audited by a third party, and it claims no conformance.

## The texts to follow

| Text | What it is | Where it stands |
|---|---|---|
| [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | The criteria of the W3C, in three levels : A, AA, AAA. The level asked for is most often AA, which includes A | A recommendation since 5 October 2023. It adds nine criteria to 2.1, six of them in A and AA, and removes 4.1.1 |
| [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/) | How a tab, a dialog, a tree or a slider answers to the keyboard and to a screen reader | Advice, not an obligation |
| [EN 301 549](https://digital-strategy.ec.europa.eu/en/policies/web-accessibility-directive-standards-and-harmonisation) | The European standard, which takes the criteria of WCAG for the web | 3.2.1, with WCAG 2.1 AA, is the one that counts in law. [4.1.1](https://nda.ie/news/en301549-published), with WCAG 2.2 AA, came out on 2 September 2026 : it counts once the Official Journal of the Union names it, which we could not confirm |
| [RGAA](https://accessibilite.numerique.gouv.fr/) | The French method to check a site : 106 criteria, each with its tests | 4.1.2, on WCAG 2.1 AA. Version 5 was announced for the end of 2026 ; the official site still shows 4.1.2 |

**Aim at WCAG 2.2 AA.** It holds all that 2.1 AA asks, so it answers to the texts of today and to those that come.

## Who has to

In France, two obligations live side by side :

- **The public bodies, those with a mission of public service, and the companies over 250 million euros of turnover in
  France** follow the RGAA. They publish an
  [accessibility statement](https://accessibilite.numerique.gouv.fr/obligations/declaration-accessibilite/), linked from a page one reaches
  from the home page, and a [plan over three years at most](https://accessibilite.numerique.gouv.fr/obligations/schema-pluriannuel/).
  Who is concerned : [the scope](https://accessibilite.numerique.gouv.fr/obligations/champ-application/).
- **Since 28 June 2025, a list of products and services open to consumers**, by the European directive 2019/882 :
  online shops, banking, e-books, telephony, parts of passenger transport. A company with fewer than ten people and under
  2 million euros may be exempt :
  [the sheet of Service Public](https://entreprendre.service-public.gouv.fr/actualites/A18669).

A tool used only inside a company may be under other rules. Ask whoever follows the law in yours.

## Criterion by criterion

All the criteria of WCAG 2.2, levels A and AA. The code was read for each ; the contrast of the fields, the size of the
buttons and the hidden focus were measured in the lab, on the page of the fields.

- **Done** : the component does it, as long as you use it as its page says.
- **Partly** : something is missing, and it is written.
- **Yours** : only the application can do it.

### What one sees and hears

| Criterion | | What is done, what is missing |
|---|---|---|
| 1.1.1 Text for what is not text | Yours | A chart, a map and a button with an icon take a name, and say nothing without one. The `alt` of your images |
| 1.2.1 to 1.2.5 Sound and video | Yours | `VideoPlayer` shows the captions you give in `tracks`. The captions, the transcript and the description of the image are to be made |
| 1.3.1 Structure | Partly | Labels, groups, lists and tables are real ones. The order of your titles |
| 1.3.2 Order of reading | Yours | The components follow the order of the page |
| 1.3.3 Shape and place | Yours | Do not write « the button on the right » |
| 1.3.4 Orientation | Done | Nothing locks the screen upright or sideways |
| 1.3.5 Purpose of a field | Partly | `InputEmail`, `InputUrl`, the fields of a card and `InputPin` tell the browser what they are. 🚨 A plain `Input` says `off` : give it `autoComplete="name"`, `"street-address"`…, and `"current-password"` to `InputPassword` |
| 1.4.1 Not by colour alone | Partly | The charts have a legend, `Delta` a sign. A `Status` is only a dot, and a link of `Markdown` with `linkColor` only a colour |
| 1.4.2 Sound that starts by itself | Done | No player starts unless you ask for it, and a `background` video is silent |
| 1.4.3 Contrast of the texts, 4.5:1 | Partly | The ink and `text-muted` hold it on `base-100` and `base-200`. `primary` as a text does not, nor do some colours of a code |
| 1.4.4 Texts at 200 % | Partly | With the zoom of the browser, and with [the setting](README.md#larger-texts). The charts stop at 150 %, and so do some names of a `Dock` |
| 1.4.5 Images of texts | Done | The texts are texts |
| 1.4.10 Narrow page, without scrolling sideways | Partly | The dashboards of the lab hold at 390 px with texts at 200 %. A table, a planning, a map and a chart may scroll, as the criterion allows |
| 1.4.11 Contrast of the controls, 3:1 | Partly | In more contrast, the edges hold it, and the W3C [accepts a setting of the reader](https://www.w3.org/WAI/WCAG22/Techniques/general/G174) for this criterion, when its button is seen and the page it gives holds the others. Without `display`, 🚨 the edge of a field, a select or a checkbox is at 1.75:1 in the dark theme, 1.44:1 in the light one : give [`--field-edge`](README.md#colours). The focus holds 3:1 |
| 1.4.12 Space in the texts | Partly | The setting gives the values of the criterion. What has a counted height cuts a name earlier : the planning, `CellGrid`, the badges, the chips |
| 1.4.13 What shows under the pointer | Partly | 🚨 The bubble of a `Tooltip` goes when the pointer moves onto it. With `float`, Escape closes it ; without, it does not. Put nothing in it that is not said elsewhere |

### The keyboard, the pointer and the time

| Criterion | | What is done, what is missing |
|---|---|---|
| 2.1.1 Keyboard | Done | Each component has its keys, dragging included. A signature drawn by hand is an exception of the criterion |
| 2.1.2 No trap | Done | A window keeps the focus, and Escape closes it, unless you forbid it |
| 2.1.4 Keys of one letter | Yours | Those of a viewer are heard only in it. `useHotkeys` listens to the whole page : give it a `scope`, or a way to turn it off with `enabled` |
| 2.2.1 Time limits | Partly | A toast with a button waits while it has the pointer or the focus. One without a button leaves after 4 s : `delay : 0` for a message that matters |
| 2.2.2 Stop what moves | Partly | A `background` video has its button to pause, and [less motion](README.md#motion) stops the rest. Your own animations |
| 2.3.1 No flashes | Yours | No component is made to flash. Your videos |
| 2.4.1 Skip what repeats | Done | The links of `Dashboard`, or `SkipLinks` |
| 2.4.2 Title of the page | Yours | `metadata` of Next, `I18nMetas` when the language changes |
| 2.4.3 Order of the focus | Done | The focus goes into what opens, and back to what opened it. The order of your own page |
| 2.4.4 Purpose of a link | Yours | Not « click here » |
| 2.4.5 Two ways to a page | Partly | The menu, and the search of a `Dashboard` when you turn `search` on |
| 2.4.6 Titles and labels | Yours | |
| 2.4.7 The focus is seen | Done | `outline-focus`, and a test refuses a pale outline |
| 2.4.11 The focus is not hidden *(2.2)* | Partly | What takes the focus is scrolled out from under the bar of a `Dashboard` and a fixed `Dock`. For a bar of yours, [give its height](README.md#the-keyboard). Not checked : the header that stays at the top of a `Modal` |
| 2.5.1 Gestures | Partly | The image viewer and the maps have buttons to zoom. A `SwipeableListItem` needs yours |
| 2.5.2 A press one can take back | Partly | A button acts when the finger leaves it. The − and + of `InputCounter`, and the keys of a `NumericKeypad` that repeat, act as it lands : the other key takes it back |
| 2.5.3 The name says the label | Yours | With both, `aria-label` holds the words one reads |
| 2.5.4 Moving the device | Done | Nothing listens to it |
| 2.5.7 Without dragging *(2.2)* | Partly | 🚨 The sortable lists, grids, tables, trees and the `Kanban` move with the mouse or the keyboard, not with single presses, and the keyboard [is not enough here](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements). Add « Up » and « Down » buttons, or a menu « Move to » |
| 2.5.8 Size of what one presses, 24 px *(2.2)* | Partly | Most are larger. The cross of a chip in `InputTags` is 12 px, a flag of `FlagMenu` about 20 px high : they hold only by the room around them |

### What one understands

| Criterion | | What is done, what is missing |
|---|---|---|
| 3.1.1 Language of the page | Done | `lang` of `<html>` follows the one chosen. Give the first one in your root layout |
| 3.1.2 Language of a part | Partly | The list of the languages says each in its own. Put `lang` on your quotes |
| 3.2.1, 3.2.2 Nothing changes by surprise | Yours | A field only calls you. Do not change page in its `onChange` |
| 3.2.3, 3.2.4 The same place, the same name | Yours | |
| 3.2.6 Help at the same place *(2.2)* | Yours | If you offer help, keep it there on every page |
| 3.3.1 The error is told | Partly | The text of an error is always written, read with its field, and the field told wrong where its role takes it : a radio leaves it to its group, a `FileDropzone` and a `SignaturePad` only have the text. 🚨 `AudioRecorder` and `PhotoCapture` only show theirs : say it in an `Alert` too |
| 3.3.2 Labels and help | Done | `label` and `helper`. Give a `label` to each field |
| 3.3.3 How to correct | Yours | Write what is expected, not « invalid » |
| 3.3.4 Before what cannot be undone | Partly | `ConfirmModal`, `ConfirmTypedModal`, `RevokeButton`, `useUndo`. To you to place them |
| 3.3.7 Not the same thing twice *(2.2)* | Yours | Fill in what was given one step before |
| 3.3.8 Sign in without a puzzle *(2.2)* | Partly | `InputPassword` and `InputPin` can be pasted into, and take the password manager. No puzzle to solve in your sign-in |

### What a screen reader is told

| Criterion | | What is done, what is missing |
|---|---|---|
| 4.1.2 Name, role, value | Partly | The components give their role and their state. The names come from you : `label`, `title`, `ariaLabel` |
| 4.1.3 Messages | Partly | A toast, an `Alert`, a page that changes, an item that moves. An `EmptyState` with `announce` |

4.1.1 is no longer in WCAG 2.2.

## What goes further

Some of what the reader may set answers to criteria of level AAA, which no text above asks for : a stronger contrast of the
texts (1.4.6), fewer animations (2.3.3). They are there for comfort. The level is not reached.

## What is missing, in order

1. Moving an item without dragging (2.5.7).
2. The bubble of a `Tooltip` one can move onto and close (1.4.13).
3. The error of `AudioRecorder` and `PhotoCapture`, told to a screen reader (3.3.1).
4. The focus behind the header of a `Modal`, to check (2.4.11).

## To publish a statement

It speaks of your site, after a check of it, never of the library. This page gives the first draft of the list of what
does not conform : take the lines **Partly** of the components you use, then add what you find in your pages.
The [model of the RGAA](https://accessibilite.numerique.gouv.fr/obligations/declaration-accessibilite/) says what it must hold.
