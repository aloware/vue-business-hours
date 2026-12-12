# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.1] - 2026-12-12

### Fixed

- Loads in Vite's dev server. The source imported two CommonJS modules, `uniqid` and Font Awesome's xmark icon file,
  which the dev server sends to the browser unbundled, so the package failed to load there. Builds were not affected.

### Removed

- The `uniqid` and `@fortawesome/free-solid-svg-icons` dependencies. The remove icon's path is inlined, and new rows
  get their ids from the time and a counter.

## [2.0.0] - 2026-12-12

Runs on Vue 3 and on Vue 2.7 from the same source. The markup, class names and styles are unchanged, so pages that
restyle the component keep working.

### Changed

- Needs Vue 2.7 or Vue 3. Vue 2.6 and older stay on 1.x.
- `dist/VueBusinessHours.umd.js` and `.umd.min.js` are built for Vue 3's global build. Apps that import the package
  through a bundler get the components from `src/`, compiled with their own Vue, as before.
- The classic switch is drawn by the package itself, with the same markup, inline styles and `.vue-js-switch` class
  names as vue-js-toggle-button.
- The remove button's icon is an inline SVG with the same markup and size as before.
- `install()` registers the component on every call, so each Vue 3 app that uses the plugin gets it. On Vue 2.7,
  `Vue.use()` still skips a plugin it has already installed.

### Removed

- The `vue-js-toggle-button`, `@fortawesome/vue-fontawesome`, `@fortawesome/fontawesome-svg-core` and `core-js`
  dependencies. Font Awesome's stylesheet is no longer added to the page when the remove button first shows.
- `dist/demo.html`.

### Added

- `npm test` and `npm run test:vue2` run the same tests on Vue 3 and Vue 2.7; `npm run serve:vue2` serves the demo on
  Vue 2.7.

## [1.5.1] - 2026-10-17

### Added

- `--bh-control-bg` and `--bh-hover` set the modern variant's select background and the remove button's hover, so
  a dark theme can draw them. They default to the colors used before.

## [1.5.0] - 2026-10-12

### Added

- `variant="modern"`: a plain switch with Open or Closed beside it, "to" between the times, one select for a 24-hour
  day, the page's font, a stacked layout under 576px, and colors and sizes from CSS custom properties.
- `localization.separator` sets the text between the opening and closing times.

### Changed

- `localization` accepts a partial object; keys left out fall back to the defaults.

## [1.4.2] - 2024-09-23

### Fixed

- Fixed bug when sending null hours and working hours not being recorded. Issue [#WAT-912](https://aloware.atlassian.net/browse/WAT-912)  

## [1.4.1] - 2020-02-15

### Fixed

- Fixed event emitter that was added in 1.4.0. Can now properly access updated values with `@updated-hours`. Issue [#12](https://github.com/sbarry50/vue-business-hours/issues/12)

## [1.4.0] - 2020-01-08

### Added

- Added localization for day names - Issue [#9](https://github.com/sbarry50/vue-business-hours/issues/9) PR [#10](https://github.com/sbarry50/vue-business-hours/pull/10) Thanks [Graker](https://github.com/graker)
- Added event emitter to access updated values - Issue [#6](https://github.com/sbarry50/vue-business-hours/issues/6) PR [#8](Added "change" emit to Business Hours day) Thanks [wilokecom](https://github.com/wilokecom)

## [1.3.0] - 2019-11-29

### Added

- Added localization, changeable switch width and 24h format - PR [#4](https://github.com/sbarry50/vue-business-hours/pull/4) Thanks [Drackokacka](https://github.com/Drackokacka)

### Changed

- CSS tweaks to account for adjustable toggle switch width
- Component width now set to 100% of containing element.

## [1.2.3] - 2019-05-17

### Changed

- Changed width of .business-hours-container to 600px

## [1.2.2] - 2019-04-30

### Changed

- Properly register subcomponents locally instead of globally.
- NPM package bug fixes
- Updated README.md

## [1.1.2] - 2019-04-26

### Changed

- NPM package bug fixes

## [1.1.0] - 2019-04-25

### Added

- Added business hour container component to allow for easier reuse for special hours or holiday hours.
- NPM package support added and published.

### Changed

- Demo changed to show implemention for regular business hours and holiday hours as well as different options

## [1.0.0] - 2019-04-24

### Added

- Text input with datalist autocompletion option in addition to original select
- Input/datalist validations
- Ability to control the color of the toggle switch and Add hours button with a `color` property

### Changed

- Major rewrite
- Component now generates time dropdown options based on `timeIncrement' property

### Removed

- Requirement for `times` data array used to populate the dropdown options.

## [0.1.0] - 2019-04-03

### First commit

- Select business hours vue component
