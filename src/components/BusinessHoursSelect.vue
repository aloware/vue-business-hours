<template>
  <div>
    <select ref="hoursSelect"
            :name="optionName"
            :disabled="isDisabled"
            v-model="selected"
            @change="inputEventHandler">
      <option value
              disabled
              v-show="isFirstRow(index) && onlyOneRow(hours)">
        {{ defaultText }}
      </option>
      <option value="24hrs"
              v-show="isFirstRow(index)"
              v-if="is24hrsVisible">
        {{ localization.t24hours }}
      </option>
      <option :key="time"
              :value="time"
              :selected="time == selected"
              v-for="time in filteredTimes">
        {{ frontendTimeFormat(time) }}
      </option>
      <option value="2400"
              v-show="showMidnightOption">
        {{ localization.midnight }}
      </option>
    </select>
  </div>
</template>

<script>
import { helperMixin } from '../mixins/helperMixin';
import { formFieldMixin } from '../mixins/formFieldMixin';
export default {
  name: 'BusinessHoursSelect',
  compatConfig: { MODE: 3 },
  mixins: [helperMixin, formFieldMixin],
  props: {
    isDisabled: {
      type: Boolean,
      default: false
    },
    is24hrsVisible: {
      type: Boolean,
      default: true
    }
  }
};
</script>
<style scoped>
.placeholder-text {
  color: #878686;
}
</style>
