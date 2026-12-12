<template>
  <label :class="['vue-js-switch', { toggled: checked }]">
    <input
      type="checkbox"
      class="v-switch-input"
      :checked="checked"
      @change.stop="toggle"
    />
    <div class="v-switch-core" :style="coreStyle">
      <div class="v-switch-button" :style="buttonStyle"></div>
    </div>
    <span v-if="checked" class="v-switch-label v-left" :style="labelStyle">{{
      labels.checked
    }}</span>
    <span v-else class="v-switch-label v-right" :style="labelStyle">{{
      labels.unchecked
    }}</span>
  </label>
</template>

<script>
// Markup, inline styles and class names copy vue-js-toggle-button 1.3 (MIT, Yev Vlasenko); pages restyle
// .vue-js-switch and its v-switch-* parts, so keep the names
const COLOR_UNCHECKED = '#bfcbd9';
const MARGIN = 3;
const SPEED = 300;

const px = value => `${value}px`;

export default {
  name: 'BusinessHoursToggle',
  compatConfig: { MODE: 3 },
  emits: ['change'],
  props: {
    checked: {
      type: Boolean,
      default: false
    },
    labels: {
      type: Object,
      required: true
    },
    color: {
      type: String,
      required: true
    },
    width: {
      type: Number,
      default: 50
    },
    height: {
      type: Number,
      default: 22
    },
    fontSize: {
      type: Number,
      default: null
    }
  },
  computed: {
    coreStyle: function() {
      return {
        width: px(this.width),
        height: px(this.height),
        backgroundColor: this.checked ? this.color : COLOR_UNCHECKED,
        borderRadius: px(Math.round(this.height / 2))
      };
    },
    buttonStyle: function() {
      const left = this.checked ? this.width - this.height + MARGIN : MARGIN;

      return {
        width: px(this.height - MARGIN * 2),
        height: px(this.height - MARGIN * 2),
        transition: `transform ${SPEED}ms`,
        transform: `translate3d(${px(left)}, ${px(MARGIN)}, 0px)`
      };
    },
    labelStyle: function() {
      return {
        lineHeight: px(this.height),
        fontSize: this.fontSize ? px(this.fontSize) : null
      };
    }
  },
  methods: {
    toggle: function() {
      this.$emit('change', !this.checked);
    }
  }
};
</script>

<style lang="scss" scoped>
.vue-js-switch {
  display: inline-block;
  position: relative;
  vertical-align: middle;
  user-select: none;
  font-size: 10px;
  cursor: pointer;

  .v-switch-input {
    opacity: 0;
    position: absolute;
    width: 1px;
    height: 1px;
  }

  .v-switch-label {
    position: absolute;
    top: 0;
    font-weight: 600;
    color: white;
    z-index: 1;

    &.v-left {
      left: 10px;
    }

    &.v-right {
      right: 10px;
    }
  }

  .v-switch-core {
    display: block;
    position: relative;
    box-sizing: border-box;

    outline: 0;
    margin: 0;

    transition: border-color 0.3s, background-color 0.3s;
    user-select: none;

    .v-switch-button {
      display: block;
      position: absolute;
      overflow: hidden;

      top: 0;
      left: 0;

      border-radius: 100%;
      background-color: #fff;
      z-index: 2;
    }
  }
}
</style>
