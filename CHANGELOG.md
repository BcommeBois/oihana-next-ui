# Oihana Next UI — Changelog

A modular Next.js UI component library built with React 19, Tailwind CSS v4 and DaisyUI v5.

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](http://keepachangelog.com/) and this project adheres to [Semantic Versioning](http://semver.org/).

## [Unreleased]

### Fixed - The side menu of a phone, with the keyboard and a screen reader (2026-12-28)

- `Drawer`, and so `Dashboard` : opening the menu left the focus in the page behind it, and `Escape` did nothing. The focus now goes into the menu, the page behind is out of reach, `Escape`
  closes, and the focus goes back to the button. A magnified page on a computer has the same menu.
- What closes it, beside the menu, is a real button while it is open. The hidden checkbox behind it is no longer reached by the keyboard.

### Added - One group of the menu open at a time (2026-12-28)

- `NavigationProvider` : `exclusive`, or `navigationExclusive` on `ApplicationProviders`. Opening a group closes its neighbours, not the group it is in. Off by default.
- `Navbar` : `hideTitleFrom` takes the title out of the bar from `md`, `lg` or `xl` up, where the logo of the side menu says it already. Shown everywhere by default.

