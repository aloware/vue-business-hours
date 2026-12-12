// Runs on Vue 3 (npm test) and on Vue 2.7 (npm run test:vue2), so it sticks to what both test-utils versions share
import { afterEach, describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import { nextTick, reactive } from 'vue';
import BusinessHours from '../src/entry.js';

const closedSunday = () => [{ id: 'sun', open: '', close: '', isOpen: false }];
const mondayHours = (...rows) =>
  rows.map(([open, close], index) => ({ id: `mon-${index}`, open, close, isOpen: true }));

let wrapper = null;

function mountHours(props) {
  wrapper = mount(BusinessHours, { propsData: props });
  return wrapper;
}

function weekWith(monday) {
  return reactive({ sunday: closedSunday(), monday });
}

function lastHours(w) {
  const events = w.emitted('updated-hours');
  return events ? events[events.length - 1][0] : undefined;
}

// test-utils 1 returns a WrapperArray, 2 a plain array
function all(w, selector) {
  const found = w.findAll(selector);
  return found.wrappers || found;
}

function dayRows(w, index) {
  return all(w, '.business-hours-container > *')[index];
}

afterEach(() => {
  if (wrapper) {
    wrapper.unmount ? wrapper.unmount() : wrapper.destroy();
  }
  wrapper = null;
});

describe('BusinessHours', () => {
  it('shows a row for each day, with its name', () => {
    const w = mountHours({ days: weekWith(mondayHours(['0900', '1700'])) });

    expect(all(w, '.flex-table')).toHaveLength(2);
    expect(dayRows(w, 0).find('.day').text()).toBe('Sunday');
    expect(dayRows(w, 1).find('.day').text()).toBe('Monday');
  });

  it("draws the classic switch with the day's state, label, size and color", () => {
    const w = mountHours({ days: weekWith(mondayHours(['0900', '1700'])), color: '#00a344', switchWidth: 40 });
    const sunday = dayRows(w, 0).find('.vue-js-switch');
    const monday = dayRows(w, 1).find('.vue-js-switch');

    expect(sunday.classes()).not.toContain('toggled');
    expect(sunday.find('.v-switch-label').text()).toBe('Closed');
    expect(monday.classes()).toContain('toggled');
    expect(monday.find('.v-switch-label').text()).toBe('Open');
    expect(monday.find('.v-switch-core').element.style.width).toBe('40px');
    expect(monday.find('.v-switch-core').element.style.backgroundColor).toBe('rgb(0, 163, 68)');
    expect(monday.find('.v-switch-button').element.style.transform).toBe('translate3d(18px, 3px, 0px)');
  });

  it('opens a closed day from its switch and reports the new hours', async () => {
    const days = weekWith(mondayHours(['0900', '1700']));
    const w = mountHours({ days });

    await dayRows(w, 0).find('.v-switch-input').trigger('change');

    expect(lastHours(w)).toEqual({ sunday: [{ id: 'sun', open: '', close: '', isOpen: true }] });
    expect(dayRows(w, 0).find('.vue-js-switch').classes()).toContain('toggled');
    expect(days.sunday[0].isOpen).toBe(true);
  });

  it('closes an open day from its switch and drops its extra rows', async () => {
    const w = mountHours({ days: weekWith(mondayHours(['0900', '1200'], ['1300', '1700'])) });

    await dayRows(w, 1).find('.v-switch-input').trigger('change');

    expect(lastHours(w)).toEqual({ monday: [{ id: 'mon-0', open: '', close: '', isOpen: false }] });
    expect(all(dayRows(w, 1), '.flex-table')).toHaveLength(1);
  });

  it('keeps the closing times after a newly chosen opening time', async () => {
    const w = mountHours({ days: weekWith(mondayHours(['0900', '1700'])), type: 'select' });
    const [opens] = all(dayRows(w, 1), 'select');

    await opens.setValue('1000');

    expect(lastHours(w)).toEqual({ monday: [{ id: 'mon-0', open: '1000', close: '', isOpen: true }] });
    const closes = all(dayRows(w, 1), 'select')[1];
    const values = all(closes, 'option').map(o => o.element.value);
    expect(values).toContain('1030');
    expect(values).not.toContain('0930');
  });

  it('collapses a day to one row when 24 hours is chosen', async () => {
    const w = mountHours({
      days: weekWith(mondayHours(['0900', '1200'], ['1300', '1700'])),
      type: 'select'
    });

    await all(dayRows(w, 1), 'select')[0].setValue('24hrs');

    expect(lastHours(w)).toEqual({ monday: [{ id: 'mon-0', open: '24hrs', close: '24hrs', isOpen: true }] });
  });

  it('adds a row from Add hours and removes it with its remove button', async () => {
    const days = weekWith(mondayHours(['0900', '1200']));
    const w = mountHours({ days });

    await dayRows(w, 1).find('.add-hours').trigger('click');

    expect(lastHours(w).monday).toHaveLength(2);
    const removeButtons = all(dayRows(w, 1), '.font-awesome-button');
    expect(removeButtons).toHaveLength(2);
    const icon = removeButtons[1].find('svg');
    expect(icon.attributes('data-icon')).toBe('xmark');
    expect(icon.attributes('viewBox')).toBe('0 0 384 512');
    expect(icon.find('path').attributes('d')).toMatch(/^M342\.6/);

    await removeButtons[1].trigger('click');

    expect(lastHours(w).monday).toEqual([{ id: 'mon-0', open: '0900', close: '1200', isOpen: true }]);
    expect(days.monday).toHaveLength(1);
  });

  it('explains an opening time that comes after the closing time', () => {
    const w = mountHours({ days: weekWith(mondayHours(['1700', '0900'])) });

    const texts = all(dayRows(w, 1), '.time-errors li').map(e => e.text());
    expect(texts).toContain('Please enter an opening time that is before the closing time.');
    expect(dayRows(w, 1).find('.add-hours').exists()).toBe(false);
  });

  it('shows the times in the 12-hour format, or 24-hour when asked', () => {
    const w = mountHours({ days: weekWith(mondayHours(['0900', '1700'])) });
    expect(all(dayRows(w, 1), 'input.time-input')[1].element.value).toBe('05:00 PM');
    wrapper.unmount ? wrapper.unmount() : wrapper.destroy();

    const w24 = mountHours({ days: weekWith(mondayHours(['0900', '1700'])), type: 'select', hourFormat24: true });
    const labels = all(w24, 'option').map(o => o.text());
    expect(labels).toContain('13:00');
    expect(labels).not.toContain('01:00 PM');
  });

  it('toggles a day from the modern switch', async () => {
    const w = mountHours({ days: weekWith(mondayHours(['0900', '1700'])), variant: 'modern', type: 'select' });
    const toggle = dayRows(w, 1).find('.bh-switch');
    expect(toggle.attributes('aria-checked')).toBe('true');

    await toggle.trigger('click');

    expect(lastHours(w)).toEqual({ monday: [{ id: 'mon-0', open: '', close: '', isOpen: false }] });
    expect(dayRows(w, 1).find('.bh-switch').attributes('aria-checked')).toBe('false');
    expect(dayRows(w, 1).find('.bh-switch__text').text()).toBe('Closed');
  });

  it('keeps the default texts a partial localization leaves out', async () => {
    const w = mountHours({ days: weekWith(mondayHours(['0900', '1700'])), localization: { switchOpen: 'Abierto' } });
    await nextTick();

    expect(dayRows(w, 1).find('.v-switch-label').text()).toBe('Abierto');
    expect(dayRows(w, 0).find('.v-switch-label').text()).toBe('Closed');
    expect(dayRows(w, 1).find('.add-hours').text()).toBe('Add hours');
  });

  it('registers itself through use() on a Vue 2 constructor or a Vue 3 app', () => {
    const registered = [];
    BusinessHours.install({ component: (name, component) => registered.push([name, component]) });

    expect(registered).toEqual([['BusinessHours', BusinessHours]]);
  });
});
