# `core/` — pure JavaScript

The functions of this folder know nothing of React, of the browser or of Next : they take values and return values.
They are kept apart so that the folder can one day leave this package, as it is, for a library of its own.

## The rule

A file of `core/` imports **nothing** but :

- the JavaScript standard library — `Intl` included ;
- another file of `core/`, by a relative path.

So no `react`, no `next/*`, no `window`, `document`, `localStorage` or `navigator`, and no file of `components/`,
`helpers/`, `hooks/` or any other folder of this package. A pure dependency (a date library…) is discussed before it
comes in.

## The layout

- `core/<domain>/<function>.js` — one function per file, exported by default, with a full JSDoc block and an
  `@example`.
- Imported as `oihana-next-ui/core/<domain>/<function>`.
- Tested in `tests/core/<domain>/<function>.test.js` (`bun test tests/core`) rather than shown in the lab.

## Domains

| Folder | What |
|:--|:--|
| `date/` | days written `YYYY-MM-DD` and whether one is real, the date in a named time zone |
| `i18n/` | translated fields `{ fr , en }`, plural forms by `Intl.PluralRules` |
| `lists/` | lists and ranges of days written in one string — `a,b`, `2026-07-01..2026-07-31` |
| `numbers/` | sums that stay `null` without data, running totals, round graduations, sizes in bytes |
| `recent/` | « recently viewed » lists, per owner and per scope |
| `schema/` | schema.org things : a person's name, an address on one line or in rows, contacts, a Maps link |
| `seasons/` | which season dresses the page on a day |
| `trees/` | trees kept as a flat list (each item names its parent) or nested : rows, ancestors, branches, search |
| `url/` | an address with some query parameters changed, defaults and pagination left out |
