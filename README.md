# Vue Business Hours

![npm](https://img.shields.io/npm/v/vue-business-hours)

Vue component for setting business hours in an administration panel. Option to use a text `<input>` and `<datalist>` component with 'autocomplete' functionality for greater flexbility to define business hours. Or a `<select>` component to limit options to predetermined times in 15, 30 and 60 minute increments.

[Demo](https://nifty-bassi-0eabe2.netlify.com/)

## Install

Version 2 runs on Vue 3 and on Vue 2.7. Vue 2.6 and older need version 1.

### From GitHub

This fork is not on npm (the npm package `vue-business-hours` is the original project), so install it from a tag:

```bash
npm install "git+https://github.com/aloware/vue-business-hours.git#v2.0.0"
```

Your bundler compiles the components from `src/` with your own Vue, so the same package works in a Vue 3 app and a
Vue 2.7 app. It needs a Vue single-file component loader and Sass, as any Vue app has.

Register it as a plugin in Vue 3:

```js
import { createApp } from 'vue';
import BusinessHours from 'vue-business-hours';

createApp(App).use(BusinessHours).mount('#app');
```

or in Vue 2.7:

```js
import Vue from 'vue';
import BusinessHours from 'vue-business-hours';

Vue.use(BusinessHours);
```

Or register it as a component with `app.component('BusinessHours', BusinessHours)` (Vue 3) or
`Vue.component('BusinessHours', BusinessHours)` (Vue 2.7).

### Script tag

`dist/VueBusinessHours.umd.min.js` is built for Vue 3's global build. Load it after Vue and Moment.js, with its stylesheet:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/aloware/vue-business-hours@v2.0.0/dist/VueBusinessHours.css" />
<script src="https://cdn.jsdelivr.net/npm/vue@3/dist/vue.global.prod.js"></script>
<script src="https://cdn.jsdelivr.net/npm/moment@2/min/moment.min.js"></script>
<script src="https://cdn.jsdelivr.net/gh/aloware/vue-business-hours@v2.0.0/dist/VueBusinessHours.umd.min.js"></script>
<script>
  Vue.createApp({ /* ... */ }).use(VueBusinessHours).mount('#app');
</script>
```

## Usage

This component can be used for regular business hours, holiday hours and/or other special hours with simple configuration changes.

```html
<div id="app">
  <!-- default -->
  <h2>Business Hours</h2>
  <business-hours :days="days"></business-hours>

  <!-- with options -->
  <h2>Holiday Hours</h2>
  <business-hours
    :days="holidays"
    name="holidayHours"
    type="select"
    :time-increment="60"
    color="#00af0b"
  ></business-hours>
</div>
```

In your `main.js`, `App.vue` or in `<script>` tags on your HTML page.

```js
createApp({
  data() {
    return {
      days: yourDaysObject,
      holidays: yourHolidaysObject
    };
  }
})
  .use(BusinessHours)
  .mount('#app');
```

The component changes the `days` object you pass in place, so keep it in reactive data.

Here's an example in an `App.vue` file fetching the `days` object with an Axios API call.

```html
<template>
  <h1>Business Hours</h1>
  <section v-if="errored">
    <p>
      Oops, something went wrong. Please check the console for more details.
    </p>
  </section>
  <section v-else>
    <div v-if="loading">Loading...</div>
    <business-hours v-else :days="businessHours"></business-hours>
  </section>
</template>

<script>
  import axios from 'axios';

  export default {
    data() {
      return {
        businessHours: {},
        loading: true,
        errored: false
      };
    },
    created() {
      this.getData('https://example.com/api/business-hours-endpoint').then(
        data => (this.businessHours = data)
      );
    },
    methods: {
      getData: function(endpoint) {
        return axios
          .get(endpoint)
          .then(response => {
            return response.data;
          })
          .catch(error => {
            // eslint-disable-next-line
            console.log(error);
            this.errored = true;
          })
          .finally(() => (this.loading = false));
      }
    }
  };
</script>
```

The width of the component is set by its containing element's width. For default usage, we recommend setting the containing element to 660px. If you adjust the toggle switch via the `switchWidth` prop to a value greater than the 90px default, you may need to set the containing element to wider than 660px.

## Properties

| Name          | Type    | Required | Default                    | Description                                                                                              |
| ------------- | ------- | -------- | -------------------------- | -------------------------------------------------------------------------------------------------------- |
| days          | Object  | yes      |                            | An object with days and business hours to be set by the component. See below for format.                 |
| name          | String  | no       | `businessHours`            | The name of the key which will correspond to the saved business hours.                                   |
| timeIncrement | Number  | no       | `30`                       | The number of minutes to increment the dropdown time options. Allowed values: `15`, `30` or `60` minutes |
| type          | String  | no       | `datalist`                 | The type of input component used. Allowed values: `datalist' or 'select'                                 |
| color         | String  | no       | `#2779bd`                  | The color of the toggle switch and Add hours button. Must be in hex color format leading with a`#`       |
| localization  | Object  | no       | [see below](#localization) | An object of all texts used in component                                                                 |
| switchWidth   | Number  | no       | `90`                       | Width of toggle switch                                                                                   |
| hourFormat24  | Boolean | no       | `false`                    | Use 24 hour format                                                                                       |
| variant       | String  | no       | `classic`                  | `classic` or `modern`. See [Modern variant](#modern-variant)                                             |

**Reminder**: Prop names [should always use kebab-case](https://vuejs.org/v2/style-guide/#Prop-name-casing-strongly-recommended) in templates and JSX.

### Modern variant

`variant="modern"` draws each day with a plain switch and Open or Closed beside it, "to" between the opening and
closing times, and a single select for a 24-hour day. It takes the font of the page around it, and on screens under
576px the hours move to a line under the day. `switchWidth` doesn't apply to it.

Its colors and sizes read these CSS custom properties, so a page can match its own forms. Set them on the component
or any ancestor:

| Property             | Default                   | Used for                                 |
| -------------------- | ------------------------- | ---------------------------------------- |
| `--bh-text`          | inherited                 | Day names and an open day's label        |
| `--bh-text-muted`    | `#667085`                 | "to" and a closed day's label            |
| `--bh-font-size`     | `13px`                    | All text and the selects                 |
| `--bh-border`        | `#d0d5dd`                 | Select borders                           |
| `--bh-radius`        | `6px`                     | Select corners                           |
| `--bh-control-bg`    | `#fff`                    | Select backgrounds                       |
| `--bh-hover`         | `rgba(16, 24, 40, 0.06)`  | A hovered remove button                  |
| `--bh-control-height`| `32px`                    | Select height                            |
| `--bh-switch-on`     | the `color` prop          | An open day's switch and focused selects |
| `--bh-switch-off`    | `#dcdfe6`                 | A closed day's switch                    |
| `--bh-focus`         | `rgba(18, 183, 106, 0.45)`| The switch's keyboard focus ring         |
| `--bh-divider`       | `#eaecf0`                 | The line between days on a phone         |

```html
<business-hours
  :days="days"
  type="select"
  variant="modern"
  color="#00a344"
  :localization="{ placeholderOpens: 'Opens', placeholderCloses: 'Closes' }"
></business-hours>
```

### Data

The `days` property should be supplied with a JSON object in the following format. The `open` and `close` time values must be in the 24 hour format with no colon. Midnight can be designated by `2400`. `24hrs` is also valid. The `id` property must be unique for each entry. The `isOpen` property should only be false if both `open` and `close` are empty.

Please note that the data object days keys must match the defaults found in the localization object [below](#localization). The most common holidays that US businesses usually close or have special hours have been included. If you wish to add any additional holidays or special days you will have to add them in a localization file, match their keys to the ones in your data object and pass them to the `localization` prop.

```javascript
{
  sunday: [
    {
      open: '',
      close: '',
      id: '5ca5578b0c5c7',
      isOpen: false
    }
  ],
  monday: [
    {
      open: '0800',
      close: '1700',
      id: '5ca5578b0c5d1',
      isOpen: true
    }
  ],
  tuesday: [
    {
      open: '0800',
      close: '1700',
      id: '5ca5578b0c5d8',
      isOpen: true
    }
  ],
  wednesday: [
    {
      open: '0800',
      close: '1700',
      id: '5ca5578b0c5df',
      isOpen: true
    }
  ],
  thursday: [
    {
      open: '0800',
      close: '1700',
      id: '5ca5578b0c5e6',
      isOpen: true
    }
  ],
  friday: [
    {
      open: '0800',
      close: '1700',
      id: '5ca5578b0c5ec',
      isOpen: true
    },
    {
      open: '1900',
      close: '2200',
      id: '5ca5578b0c5f2',
      isOpen: true
    }
  ],
  saturday: [
    {
      open: '24hrs',
      close: '24hrs',
      id: '5ca5578b0c5f8',
      isOpen: true
    }
  ]
}
```

### Localization

Set texts in the object to match your locale. Use appropriate `switchWidth` to fit your `switchOpen` and `switchClosed` text.

Keys you leave out fall back to the defaults below, so an object with only the texts you change is enough, such as
`{ switchOpen: 'Abierto', switchClosed: 'Cerrado' }`. `separator` sets the text between the opening and closing times;
it defaults to `-`, or to `to` in the modern variant.

```javascript
{
    switchOpen: 'Open',
    switchClosed: 'Closed',
    placeholderOpens: 'Opens',
    placeholderCloses: 'Closes',
    addHours: 'Add hours',
    open: {
        invalidInput: 'Please enter an opening time in the 12 hour format (ie. 08:00 AM). You may also enter "24 hours".',
        greaterThanNext: 'Please enter an opening time that is before the closing time.',
        lessThanPrevious: 'Please enter an opening time that is after the previous closing time.',
        midnightNotLast: "Midnight can only be selected for the day's last closing time."
    },
    close: {
        invalidInput: 'Please enter a closing time. You may also enter "24 hours" or "Midnight".',
        greaterThanNext: 'Please enter a closing time that is after the opening time.',
        lessThanPrevious: 'Please enter a closing time that is before the next opening time.',
        midnightNotLast: "Midnight can only be selected for the day's last closing time."
    },
    t24hours: '24 hours',
    midnight: 'Midnight',
    days: {
        monday: 'Monday',
        tuesday: 'Tuesday',
        wednesday: 'Wednesday',
        thursday: 'Thursday',
        friday: 'Friday',
        saturday: 'Saturday',
        sunday: 'Sunday',
        newYearsEve: 'New Year\'s Eve', // prettier-ignore
        newYearsDay: 'New Year\'s Day', // prettier-ignore
        martinLutherKingJrDay: 'Martin Luther King, Jr. Day',
        presidentsDay: 'Presidents\' Day', // prettier-ignore
        easter: 'Easter',
        memorialDay: 'Memorial Day',
        independenceDay: 'Independence Day',
        fourthOfJuly: '4th of July',
        laborDay: 'Labor Day',
        columbusDay: 'Columbus Day',
        veteransDay: 'Veterans Day',
        thanksgivingDay: 'Thanksgiving Day',
        christmasEve: 'Christmas Eve',
        christmas: 'Christmas',
    }
}
```

### Event Emitter

Vue Business Hours comes with an event emitter `@updated-hours` that allows you to access the updated values whenever hours are added, removed, reset or changed in the component.

Example usage in `App.vue`:

```html
<template>
  <business-hours :days="days" @updated-hours="updatedHours"></business-hours>
</template>

<script>
  import yourDaysObject from './path/to/yourDaysObject';

  export default {
    data() {
      return {
        days: yourDaysObject,
      };
    },
    methods: {
      updatedHours: function(val) {
        // do whatever you want here
        console.log(val);
      }
    }
  };
</script>
```

Check out the last example in the [demo](https://nifty-bassi-0eabe2.netlify.com/) to see this in action.

## Development

```bash
npm install
npm run serve        # the demo on Vue 3
npm test             # the tests on Vue 3
npm run lint
npm run build        # dist/: the UMD bundles, their stylesheet and the ES entry
```

The same demo and tests run on Vue 2.7 from a separate install in `vue2/`, so a change can be checked on both:

```bash
npm run setup:vue2
npm run serve:vue2
npm run test:vue2
```

Rebuild and commit `dist/` with each release.
