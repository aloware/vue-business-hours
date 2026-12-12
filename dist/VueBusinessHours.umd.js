(function(global2, factory) {
  typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory(require("moment"), require("vue")) : typeof define === "function" && define.amd ? define(["moment", "vue"], factory) : (global2 = typeof globalThis !== "undefined" ? globalThis : global2 || self, global2.VueBusinessHours = factory(global2.moment, global2.Vue));
})(this, (function(moment, vue) {
  "use strict";
  function getDefaultExportFromCjs(x) {
    return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, "default") ? x["default"] : x;
  }
  function getAugmentedNamespace(n) {
    if (Object.prototype.hasOwnProperty.call(n, "__esModule")) return n;
    var f = n.default;
    if (typeof f == "function") {
      var a = function a2() {
        var isInstance = false;
        try {
          isInstance = this instanceof a2;
        } catch {
        }
        if (isInstance) {
          return Reflect.construct(f, arguments, this.constructor);
        }
        return f.apply(this, arguments);
      };
      a.prototype = f.prototype;
    } else a = {};
    Object.defineProperty(a, "__esModule", { value: true });
    Object.keys(n).forEach(function(k) {
      var d = Object.getOwnPropertyDescriptor(n, k);
      Object.defineProperty(a, k, d.get ? d : {
        enumerable: true,
        get: function() {
          return n[k];
        }
      });
    });
    return a;
  }
  var faXmark = {};
  var hasRequiredFaXmark;
  function requireFaXmark() {
    if (hasRequiredFaXmark) return faXmark;
    hasRequiredFaXmark = 1;
    (function(exports2) {
      Object.defineProperty(exports2, "__esModule", { value: true });
      var prefix = "fas";
      var iconName = "xmark";
      var width = 384;
      var height = 512;
      var aliases = [128473, 10005, 10006, 10060, 215, "close", "multiply", "remove", "times"];
      var unicode = "f00d";
      var svgPathData = "M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z";
      exports2.definition = {
        prefix,
        iconName,
        icon: [
          width,
          height,
          aliases,
          unicode,
          svgPathData
        ]
      };
      exports2.faXmark = exports2.definition;
      exports2.prefix = prefix;
      exports2.iconName = iconName;
      exports2.width = width;
      exports2.height = height;
      exports2.ligatures = aliases;
      exports2.unicode = unicode;
      exports2.svgPathData = svgPathData;
      exports2.aliases = aliases;
    })(faXmark);
    return faXmark;
  }
  var faXmarkExports = /* @__PURE__ */ requireFaXmark();
  function commonjsRequire(path) {
    throw new Error('Could not dynamically require "' + path + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
  }
  var uniqid$1 = { exports: {} };
  const __viteBrowserExternal = {};
  const __viteBrowserExternal$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
    __proto__: null,
    default: __viteBrowserExternal
  }, Symbol.toStringTag, { value: "Module" }));
  const require$$0 = /* @__PURE__ */ getAugmentedNamespace(__viteBrowserExternal$1);
  var hasRequiredUniqid;
  function requireUniqid() {
    if (hasRequiredUniqid) return uniqid$1.exports;
    hasRequiredUniqid = 1;
    var pid = typeof process !== "undefined" && process.pid ? process.pid.toString(36) : "";
    var address = "";
    if (typeof __webpack_require__ !== "function" && typeof commonjsRequire !== "undefined") {
      var mac = "", os = require$$0;
      if (os.networkInterfaces) var networkInterfaces = os.networkInterfaces();
      if (networkInterfaces) {
        loop:
          for (let interface_key in networkInterfaces) {
            const networkInterface = networkInterfaces[interface_key];
            const length = networkInterface.length;
            for (var i = 0; i < length; i++) {
              if (networkInterface[i] !== void 0 && networkInterface[i].mac && networkInterface[i].mac != "00:00:00:00:00:00") {
                mac = networkInterface[i].mac;
                break loop;
              }
            }
          }
        address = mac ? parseInt(mac.replace(/\:|\D+/gi, "")).toString(36) : "";
      }
    }
    uniqid$1.exports = uniqid$1.exports.default = function(prefix, suffix) {
      return (prefix ? prefix : "") + address + pid + now().toString(36) + (suffix ? suffix : "");
    };
    uniqid$1.exports.process = function(prefix, suffix) {
      return (prefix ? prefix : "") + pid + now().toString(36) + (suffix ? suffix : "");
    };
    uniqid$1.exports.time = function(prefix, suffix) {
      return (prefix ? prefix : "") + now().toString(36) + (suffix ? suffix : "");
    };
    function now() {
      var time = Date.now();
      var last = now.last || time;
      return now.last = time > last ? time : last + 1;
    }
    return uniqid$1.exports;
  }
  var uniqidExports = requireUniqid();
  const uniqid = /* @__PURE__ */ getDefaultExportFromCjs(uniqidExports);
  const helperMixin = {
    props: {
      localization: {
        type: Object
      }
    },
    methods: {
      titleCase: function(str) {
        return str.split("-").map(function capitalize(part) {
          return part.charAt(0).toUpperCase() + part.slice(1);
        }).join(" ");
      },
      frontendTimeFormat: function(value) {
        return moment(value, "HHmm").format(
          this.hourFormat24 ? "HH:mm" : "hh:mm A"
        );
      },
      backendTimeFormat: function(value) {
        return moment(value, "hh:mm A").format("HHmm");
      },
      isValidFrontendTime: function(value) {
        return moment(
          value,
          this.hourFormat24 ? "HH:mm" : "hh:mm A",
          true
        ).isValid();
      },
      isValidBackendTime: function(value) {
        return moment(value, "HHmm", true).isValid();
      },
      frontendInputFormat: function(value) {
        if (value === "24hrs") {
          value = this.localization.t24hours;
        } else if (value === "2400") {
          value = this.localization.midnight;
        } else if (this.isValidBackendTime(value)) {
          value = this.frontendTimeFormat(value);
        } else if (value === "") {
          value = "";
        }
        return value;
      },
      backendInputFormat: function(value) {
        if (value === this.localization.midnight || value === this.localization.midnight.toLowerCase()) {
          return "2400";
        } else if (value.toLowerCase() === this.localization.t24hours.toLowerCase()) {
          return "24hrs";
        } else if (this.isValidFrontendTime(value)) {
          return this.backendTimeFormat(value);
        } else {
          return value;
        }
      },
      isEven: function(value) {
        return value % 2 == 0 ? true : false;
      },
      isFirstInput: function(inputNum) {
        return inputNum === 1;
      },
      isLastInput: function(inputNum, totalInputs) {
        return inputNum === totalInputs;
      },
      isFirstRow: function(index) {
        return index === 0;
      },
      isLastRow: function(index, hours) {
        return index === hours.length - 1;
      },
      isMiddleRow: function(index, hours) {
        return !this.isFirstRow(index) && !this.isLastRow(index, hours);
      },
      onlyOneRow: function(hours) {
        return hours.length === 1;
      },
      getPrevious: function(type, index, inputNum) {
        if (inputNum === 1) {
          return;
        }
        return this.isEven(inputNum) ? type[index].open : type[index - 1].close;
      },
      getNext: function(type, index, inputNum, totalInputs) {
        if (inputNum === totalInputs) {
          return;
        }
        return this.isEven(inputNum) ? type[index + 1].open : type[index].close;
      }
    }
  };
  const validationMixin = {
    data() {
      return {
        validations: [],
        errors: {
          open: {
            invalidInput: this.localization.open.invalidInput,
            greaterThanNext: this.localization.open.greaterThanNext,
            lessThanPrevious: this.localization.open.lessThanPrevious,
            midnightNotLast: this.localization.open.midnightNotLast
          },
          close: {
            invalidInput: this.localization.close.invalidInput,
            lessThanPrevious: this.localization.close.lessThanPrevious,
            greaterThanNext: this.localization.close.greaterThanNext,
            midnightNotLast: this.localization.close.midnightNotLast
          }
        }
      };
    },
    created() {
      this.runValidations();
    },
    computed: {},
    methods: {
      defaultValidation: function() {
        return {
          invalidInput: false,
          greaterThanNext: false,
          lessThanPrevious: false,
          midnightNotLast: false
        };
      },
      defaultValidations: function() {
        return {
          anyErrors: false,
          open: this.defaultValidation(),
          close: this.defaultValidation()
        };
      },
      isValidInput: function(input) {
        return this.isValidBackendTime(input) || input === "2400" || input === "24hrs" || input === "";
      },
      resetValidations: function() {
        let validations = [];
        this.hours.forEach((hour, index) => {
          validations[index] = this.defaultValidations();
        });
        this.validations = validations;
      },
      runValidations: function() {
        let inputNum = 1;
        this.resetValidations();
        this.hours.forEach((hour, index) => {
          this.runValidation(hour.open, index, inputNum, "open");
          inputNum++;
          this.runValidation(hour.close, index, inputNum, "close");
          inputNum++;
        });
        this.updateAnyErrors();
      },
      runValidation: function(value, index, inputNum, whichTime) {
        if (this.isValidBackendTime(value)) {
          this.validations[index][whichTime] = this.runInputValidation(
            value,
            index,
            inputNum,
            this.totalInputs
          );
        }
        this.validations[index][whichTime].invalidInput = !this.isValidInput(
          value
        ) ? true : false;
        this.updateAdjacentValidations(index, whichTime, inputNum);
      },
      runInputValidation: function(value, index, inputNum, totalInputs) {
        const prevTime = this.getPrevious(this.hours, index, inputNum);
        const nextTime = this.getNext(this.hours, index, inputNum, totalInputs);
        let validations = this.defaultValidation();
        validations.midnightNotLast = value === "2400" && !this.isLastInput(inputNum, totalInputs) ? true : false;
        if (prevTime === void 0) {
          validations.greaterThanNext = value >= nextTime && nextTime !== "" ? true : false;
        } else if (nextTime === void 0) {
          validations.lessThanPrevious = value <= prevTime && prevTime !== "" ? true : false;
        } else {
          validations.lessThanPrevious = value <= prevTime && prevTime !== "" ? true : false;
          validations.greaterThanNext = value >= nextTime && nextTime !== "" ? true : false;
        }
        return validations;
      },
      updateAdjacentValidations: function(index, whichTime, inputNum) {
        const prevIndex = index - 1;
        const nextIndex = index + 1;
        const currentValidations = this.validations[index][whichTime];
        let prevValidations = this.getPrevious(this.validations, index, inputNum);
        let nextValidations = this.getNext(
          this.validations,
          index,
          inputNum,
          this.totalInputs
        );
        if (prevValidations !== void 0) {
          if (currentValidations.lessThanPrevious) {
            prevValidations.greaterThanNext = true;
          } else if (!currentValidations.lessThanPrevious) {
            prevValidations.greaterThanNext = false;
          }
        }
        if (nextValidations !== void 0) {
          if (currentValidations.greaterThanNext) {
            nextValidations.lessThanPrevious = true;
          } else if (!currentValidations.greaterThanNext) {
            nextValidations.lessThanPrevious = false;
          }
        }
        if (!this.isFirstInput(inputNum) && whichTime === "open") {
          this.validations[prevIndex].close = prevValidations;
        } else if (whichTime === "close") {
          this.validations[index].open = prevValidations;
        }
        if (!this.isLastInput(inputNum, this.totalInputs) && whichTime === "close") {
          this.validations[nextIndex].open = nextValidations;
        } else if (whichTime === "open") {
          this.validations[index].close = nextValidations;
        }
      },
      updateAnyErrors: function() {
        this.validations.forEach(
          (validation, index) => this.validations[index].anyErrors = this.anyErrors(validation)
        );
      },
      anyErrors: function(validation) {
        return this.anyError(validation.open) || this.anyError(validation.close) ? true : false;
      },
      anyError: function(validation) {
        return Object.keys(validation).some((key) => {
          return validation[key] === true;
        });
      },
      activeErrors: function(index) {
        const validations = this.validations[index];
        let errors = [];
        Object.keys(validations).forEach((key) => {
          if (typeof validations[key] === "object") {
            let validation = validations[key];
            Object.keys(validation).filter((key2) => {
              return validation[key2] === true;
            }).forEach((error) => {
              errors.push({
                whichTime: key,
                error
              });
            });
          }
        });
        return errors;
      },
      errorMessage: function(whichTime, error) {
        return this.errors[whichTime][error];
      }
    }
  };
  const formFieldMixin = {
    emits: ["input-change"],
    data() {
      return {
        selected: this.selectedTime,
        times: []
      };
    },
    props: {
      name: {
        type: String,
        required: true
      },
      day: {
        type: String,
        required: true
      },
      hours: {
        type: Array,
        required: true
      },
      index: {
        type: Number,
        required: true
      },
      inputNum: {
        type: Number,
        required: true
      },
      totalInputs: {
        type: Number,
        required: true
      },
      selectedTime: {
        type: String,
        required: true
      },
      timeIncrement: {
        type: Number,
        required: true
      },
      localization: {
        type: Object
      },
      hourFormat24: {
        type: Boolean
      }
    },
    created() {
      this.times = this.generateTimes(this.timeIncrement);
    },
    watch: {
      selectedTime: function() {
        this.selected = this.selectedTime;
      }
    },
    computed: {
      whichTime: function() {
        return this.isEven(this.inputNum) ? "close" : "open";
      },
      defaultText: function() {
        return this.whichTime === "open" ? this.localization.placeholderOpens : this.localization.placeholderCloses;
      },
      optionName: function() {
        return this.name + "[" + this.day + "][" + this.index + "][" + this.whichTime + "]";
      },
      filteredTimes: function() {
        let prevTime = this.getPrevious(this.hours, this.index, this.inputNum), nextTime = this.getNext(
          this.hours,
          this.index,
          this.inputNum,
          this.totalInputs
        ), filteredTimes = this.times;
        if (!this.isFirstRow(this.index) && prevTime === "") {
          prevTime = this.getPrevious(this.hours, this.index, this.inputNum - 1);
        }
        if (this.isFirstInput(this.inputNum)) {
          filteredTimes = this.getFiltered("before", nextTime, filteredTimes);
        } else if (this.isLastInput(this.inputNum, this.totalInputs)) {
          filteredTimes = this.getFiltered("after", prevTime, filteredTimes);
        } else {
          filteredTimes = this.getFiltered("before", nextTime, filteredTimes);
          filteredTimes = this.getFiltered("after", prevTime, filteredTimes);
        }
        return filteredTimes;
      },
      showMidnightOption: function() {
        return this.isLastRow(this.index, this.hours) && this.whichTime === "close" && this.hours[this.index].open !== "24hrs" && this.hours[this.index].close !== "24hrs";
      }
    },
    methods: {
      inputEventHandler: function(e) {
        this.$emit("input-change", e.target.value);
      },
      generateTimes: function(timeIncrement) {
        let currentTime = "0000", times = [];
        while (!times.includes(currentTime)) {
          times.push(currentTime);
          currentTime = moment(currentTime, "HHmm").add(timeIncrement, "minutes").format("HHmm");
        }
        return times;
      },
      getFiltered: function(when, adjacentTime, collection) {
        if (this.isLastInput(this.inputNum, this.totalInputs) && this.hours[this.index].open === "") {
          collection = collection.filter((value) => value > adjacentTime);
          collection.shift();
          return collection;
        }
        if (adjacentTime === "") {
          return collection;
        }
        if (when === "before") {
          collection = collection.filter((value) => value < adjacentTime);
        } else if (when === "after") {
          collection = collection.filter((value) => value > adjacentTime);
        }
        return collection;
      }
    }
  };
  const _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  const _sfc_main$4 = {
    name: "BusinessHoursDatalist",
    compatConfig: { MODE: 3 },
    mixins: [helperMixin, formFieldMixin],
    props: {
      anyError: {
        type: Boolean,
        required: true
      }
    },
    computed: {
      formattedTime: function() {
        return this.frontendInputFormat(this.selected);
      },
      datalistID: function() {
        return this.name.replace("_", "-") + "-" + this.day + "-" + this.index + "-" + this.whichTime;
      }
    }
  };
  const _hoisted_1$3 = ["list", "placeholder", "value"];
  const _hoisted_2$2 = ["id"];
  const _hoisted_3$1 = { key: 0 };
  const _hoisted_4$1 = { key: 1 };
  const _hoisted_5$1 = ["name", "value"];
  function _sfc_render$4(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("div", null, [
      vue.createElementVNode("input", {
        class: vue.normalizeClass(["time-input", [$props.anyError ? "has-error" : ""]]),
        type: "text",
        list: $options.datalistID,
        placeholder: _ctx.defaultText,
        onChange: _cache[0] || (_cache[0] = (...args) => _ctx.inputEventHandler && _ctx.inputEventHandler(...args)),
        value: $options.formattedTime
      }, null, 42, _hoisted_1$3),
      vue.createElementVNode("datalist", { id: $options.datalistID }, [
        _ctx.isFirstRow(_ctx.index) ? (vue.openBlock(), vue.createElementBlock("option", _hoisted_3$1, vue.toDisplayString(_ctx.localization.t24hours), 1)) : vue.createCommentVNode("", true),
        (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(_ctx.filteredTimes, (time) => {
          return vue.openBlock(), vue.createElementBlock("option", { key: time }, vue.toDisplayString(_ctx.frontendTimeFormat(time)), 1);
        }), 128)),
        _ctx.showMidnightOption ? (vue.openBlock(), vue.createElementBlock("option", _hoisted_4$1, vue.toDisplayString(_ctx.localization.midnight), 1)) : vue.createCommentVNode("", true)
      ], 8, _hoisted_2$2),
      vue.createElementVNode("input", {
        name: _ctx.optionName,
        type: "hidden",
        value: _ctx.selected
      }, null, 8, _hoisted_5$1)
    ]);
  }
  const BusinessHoursDatalist = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$4], ["__scopeId", "data-v-4c3c2a56"]]);
  const _sfc_main$3 = {
    name: "BusinessHoursSelect",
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
  const _hoisted_1$2 = ["name", "disabled"];
  const _hoisted_2$1 = ["value", "selected"];
  function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("div", null, [
      vue.withDirectives(vue.createElementVNode("select", {
        ref: "hoursSelect",
        name: _ctx.optionName,
        disabled: $props.isDisabled,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => _ctx.selected = $event),
        onChange: _cache[1] || (_cache[1] = (...args) => _ctx.inputEventHandler && _ctx.inputEventHandler(...args))
      }, [
        vue.withDirectives(vue.createElementVNode("option", {
          value: "",
          disabled: ""
        }, vue.toDisplayString(_ctx.defaultText), 513), [
          [vue.vShow, _ctx.isFirstRow(_ctx.index) && _ctx.onlyOneRow(_ctx.hours)]
        ]),
        $props.is24hrsVisible ? vue.withDirectives((vue.openBlock(), vue.createElementBlock("option", {
          key: 0,
          value: "24hrs"
        }, vue.toDisplayString(_ctx.localization.t24hours), 513)), [
          [vue.vShow, _ctx.isFirstRow(_ctx.index)]
        ]) : vue.createCommentVNode("", true),
        (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(_ctx.filteredTimes, (time) => {
          return vue.openBlock(), vue.createElementBlock("option", {
            key: time,
            value: time,
            selected: time == _ctx.selected
          }, vue.toDisplayString(_ctx.frontendTimeFormat(time)), 9, _hoisted_2$1);
        }), 128)),
        vue.withDirectives(vue.createElementVNode("option", { value: "2400" }, vue.toDisplayString(_ctx.localization.midnight), 513), [
          [vue.vShow, _ctx.showMidnightOption]
        ])
      ], 40, _hoisted_1$2), [
        [vue.vModelSelect, _ctx.selected]
      ])
    ]);
  }
  const BusinessHoursSelect = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$3], ["__scopeId", "data-v-f275e797"]]);
  const COLOR_UNCHECKED = "#bfcbd9";
  const MARGIN = 3;
  const SPEED = 300;
  const px = (value) => `${value}px`;
  const _sfc_main$2 = {
    name: "BusinessHoursToggle",
    compatConfig: { MODE: 3 },
    emits: ["change"],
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
        this.$emit("change", !this.checked);
      }
    }
  };
  const _hoisted_1$1 = ["checked"];
  function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("label", {
      class: vue.normalizeClass(["vue-js-switch", { toggled: $props.checked }])
    }, [
      vue.createElementVNode("input", {
        type: "checkbox",
        class: "v-switch-input",
        checked: $props.checked,
        onChange: _cache[0] || (_cache[0] = vue.withModifiers((...args) => $options.toggle && $options.toggle(...args), ["stop"]))
      }, null, 40, _hoisted_1$1),
      vue.createElementVNode("div", {
        class: "v-switch-core",
        style: vue.normalizeStyle($options.coreStyle)
      }, [
        vue.createElementVNode("div", {
          class: "v-switch-button",
          style: vue.normalizeStyle($options.buttonStyle)
        }, null, 4)
      ], 4),
      $props.checked ? (vue.openBlock(), vue.createElementBlock("span", {
        key: 0,
        class: "v-switch-label v-left",
        style: vue.normalizeStyle($options.labelStyle)
      }, vue.toDisplayString($props.labels.checked), 5)) : (vue.openBlock(), vue.createElementBlock("span", {
        key: 1,
        class: "v-switch-label v-right",
        style: vue.normalizeStyle($options.labelStyle)
      }, vue.toDisplayString($props.labels.unchecked), 5))
    ], 2);
  }
  const BusinessHoursToggle = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$2], ["__scopeId", "data-v-70ec5763"]]);
  const [iconWidth, iconHeight, , , iconPath] = faXmarkExports.faXmark.icon;
  const _sfc_main$1 = {
    name: "BusinessHoursDay",
    compatConfig: { MODE: 3 },
    components: {
      BusinessHoursSelect,
      BusinessHoursDatalist,
      BusinessHoursToggle
    },
    mixins: [helperMixin, validationMixin],
    emits: ["hours-change"],
    props: {
      day: {
        type: String,
        required: true
      },
      hours: {
        type: Array,
        required: true
      },
      name: {
        type: String,
        required: true
      },
      timeIncrement: {
        type: Number,
        required: true
      },
      type: {
        type: String,
        required: true
      },
      color: {
        type: String,
        required: true
      },
      localization: {
        type: Object
      },
      switchWidth: {
        type: Number
      },
      hourFormat24: {
        type: Boolean
      },
      variant: {
        type: String,
        default: "classic"
      }
    },
    computed: {
      isModern: function() {
        return this.variant === "modern";
      },
      removeIcon: function() {
        return { viewBox: `0 0 ${iconWidth} ${iconHeight}`, path: iconPath };
      },
      separatorText: function() {
        if (this.localization.separator) {
          return this.localization.separator;
        }
        return this.isModern ? "to" : "-";
      },
      totalInputs: function() {
        return this.hours.length * 2;
      },
      isOpenToday: function() {
        return this.hours[0].isOpen;
      },
      anyOpen: function() {
        return this.hours.some((hour) => {
          return hour.isOpen === true;
        });
      }
    },
    directives: {
      visible: function(el, binding) {
        el.style.visibility = binding.value ? "visible" : "hidden";
      }
    },
    mounted: function() {
      this.hours.forEach((day, index) => {
        if (day.isOpen && day.open === "24hrs") {
          this.hours[index].close = "";
        }
      });
      this.runValidations();
    },
    methods: {
      onChangeEventHandler: function(whichTime, index, value) {
        value = this.backendInputFormat(value);
        if (value == "24hrs") {
          this.hours.splice(1);
          this.hours[0].open = this.hours[0].close = value;
          this.runValidations();
          this.updateHours();
          return;
        }
        if ((this.hours[index].open == "24hrs" || this.hours[index].close == "24hrs") && value == "") {
          this.hours[index].open = this.hours[index].close = value;
          this.runValidations();
          this.updateHours();
          return;
        }
        if (!this.onlyOneRow(this.hours) && value === "" && (whichTime === "open" && this.hours[index].close === "" || whichTime === "close" && this.hours[index].open === "")) {
          this.removeRow(index);
          this.runValidations();
          this.updateHours();
          return;
        }
        if (whichTime === "open") {
          this.hours[index]["close"] = "";
        }
        this.hours[index][whichTime] = value;
        this.runValidations();
        this.updateHours();
      },
      inputNum: function(whichTime, index) {
        if (whichTime === "open") {
          return index * 2 + 1;
        } else if (whichTime === "close") {
          return index * 2 + 2;
        }
      },
      toggleOpen: function() {
        this.hours[0].isOpen = this.hours[0].isOpen ? false : true;
      },
      resetHours: function() {
        this.hours.splice(1);
        this.hours[0].open = this.hours[0].close = "";
        this.updateHours();
      },
      addRow: function() {
        this.hours.push({
          id: uniqid(),
          open: "",
          close: "",
          isOpen: true
        });
        this.runValidations();
        this.updateHours();
      },
      removeRow: function(index) {
        this.hours.splice(index, 1);
        this.runValidations();
        this.updateHours();
      },
      showDay: function(index) {
        return index > 0 ? false : true;
      },
      showRemoveButton: function() {
        return this.hours.length > 1 ? true : false;
      },
      showAddButton: function(index) {
        return this.hours.length === index + 1 && this.hours[index].open !== "" && this.hours[index].close !== "" && this.hours[index].open !== "24hrs" && this.hours[index].close !== "24hrs" && !(this.type === "select" && this.timeIncrement === 15 && this.hours[index].close === "2345") && !(this.type === "select" && this.timeIncrement === 30 && this.hours[index].close === "2330") && !(this.type === "select" && this.timeIncrement === 60 && this.hours[index].close === "2300") && this.hours[index].close !== "2400" && this.validations[index].anyErrors === false ? true : false;
      },
      updateHours: function() {
        const updatedHours = { [this.day]: this.hours };
        this.$emit("hours-change", updatedHours);
      },
      isAllDay: function(index) {
        return this.hours[index].open === "24hrs";
      },
      checkOpenHours: function(index) {
        return !this.hours[index]["open"] || this.hours[index]["open"] === "24hrs";
      }
    }
  };
  const _hoisted_1 = {
    class: "flex-row day",
    role: "cell"
  };
  const _hoisted_2 = { key: 0 };
  const _hoisted_3 = {
    class: "flex-row toggle",
    role: "cell"
  };
  const _hoisted_4 = ["aria-checked", "aria-label"];
  const _hoisted_5 = {
    class: "bh-switch__text",
    "aria-hidden": "true"
  };
  const _hoisted_6 = {
    class: "flex-row hours open",
    role: "cell"
  };
  const _hoisted_7 = {
    class: "flex-row dash",
    role: "cell"
  };
  const _hoisted_8 = {
    class: "flex-row hours",
    role: "cell"
  };
  const _hoisted_9 = {
    class: "flex-row remove",
    role: "cell"
  };
  const _hoisted_10 = ["onClick"];
  const _hoisted_11 = ["viewBox"];
  const _hoisted_12 = ["d"];
  const _hoisted_13 = {
    class: "flex-row add",
    role: "cell"
  };
  const _hoisted_14 = {
    key: 0,
    class: "time-errors"
  };
  function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_BusinessHoursToggle = vue.resolveComponent("BusinessHoursToggle");
    const _component_BusinessHoursSelect = vue.resolveComponent("BusinessHoursSelect");
    const _component_BusinessHoursDatalist = vue.resolveComponent("BusinessHoursDatalist");
    const _directive_visible = vue.resolveDirective("visible");
    return vue.openBlock(), vue.createBlock(vue.TransitionGroup, {
      tag: "div",
      name: "fade"
    }, {
      default: vue.withCtx(() => [
        (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($props.hours, ({ open, close, id }, index) => {
          return vue.openBlock(), vue.createElementBlock("div", { key: id }, [
            vue.createElementVNode("div", {
              class: vue.normalizeClass(["flex-table row", { "is-all-day": $options.isAllDay(index) }]),
              role: "rowgroup"
            }, [
              vue.createElementVNode("div", _hoisted_1, [
                $options.showDay(index) ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_2, vue.toDisplayString($props.localization.days[$props.day]), 1)) : vue.createCommentVNode("", true)
              ]),
              vue.createElementVNode("div", _hoisted_3, [
                $options.showDay(index) && $options.isModern ? (vue.openBlock(), vue.createElementBlock("button", {
                  key: 0,
                  type: "button",
                  role: "switch",
                  class: vue.normalizeClass(["bh-switch", { "is-on": $options.anyOpen }]),
                  "aria-checked": $options.anyOpen ? "true" : "false",
                  "aria-label": $props.localization.days[$props.day],
                  onClick: _cache[0] || (_cache[0] = ($event) => {
                    $options.toggleOpen();
                    $options.resetHours();
                    _ctx.runValidations();
                  })
                }, [
                  _cache[3] || (_cache[3] = vue.createElementVNode("span", {
                    class: "bh-switch__track",
                    "aria-hidden": "true"
                  }, [
                    vue.createElementVNode("span", { class: "bh-switch__knob" })
                  ], -1)),
                  vue.createElementVNode("span", _hoisted_5, vue.toDisplayString($options.anyOpen ? $props.localization.switchOpen : $props.localization.switchClosed), 1)
                ], 10, _hoisted_4)) : $options.showDay(index) ? (vue.openBlock(), vue.createBlock(_component_BusinessHoursToggle, {
                  key: 1,
                  onChange: _cache[1] || (_cache[1] = ($event) => {
                    $options.toggleOpen();
                    $options.resetHours();
                    _ctx.runValidations();
                  }),
                  checked: $options.anyOpen,
                  labels: {
                    checked: $props.localization.switchOpen,
                    unchecked: $props.localization.switchClosed
                  },
                  color: $props.color,
                  width: $props.switchWidth,
                  height: 25,
                  "font-size": 12
                }, null, 8, ["checked", "labels", "color", "width"])) : vue.createCommentVNode("", true)
              ]),
              vue.withDirectives((vue.openBlock(), vue.createElementBlock("div", _hoisted_6, [
                $props.type === "select" ? (vue.openBlock(), vue.createBlock(_component_BusinessHoursSelect, {
                  key: 0,
                  name: $props.name,
                  "input-num": $options.inputNum("open", index),
                  "total-inputs": $options.totalInputs,
                  day: $props.day,
                  hours: $props.hours,
                  "time-increment": $props.timeIncrement,
                  index,
                  "selected-time": open,
                  localization: $props.localization,
                  "hour-format24": $props.hourFormat24,
                  onInputChange: ($event) => $options.onChangeEventHandler("open", index, $event)
                }, null, 8, ["name", "input-num", "total-inputs", "day", "hours", "time-increment", "index", "selected-time", "localization", "hour-format24", "onInputChange"])) : vue.createCommentVNode("", true),
                $props.type === "datalist" ? (vue.openBlock(), vue.createBlock(_component_BusinessHoursDatalist, {
                  key: 1,
                  name: $props.name,
                  "input-num": $options.inputNum("open", index),
                  "total-inputs": $options.totalInputs,
                  day: $props.day,
                  hours: $props.hours,
                  "time-increment": $props.timeIncrement,
                  index,
                  "selected-time": open,
                  "any-error": _ctx.anyError(_ctx.validations[index].open),
                  localization: $props.localization,
                  "hour-format24": $props.hourFormat24,
                  onInputChange: ($event) => $options.onChangeEventHandler("open", index, $event)
                }, null, 8, ["name", "input-num", "total-inputs", "day", "hours", "time-increment", "index", "selected-time", "any-error", "localization", "hour-format24", "onInputChange"])) : vue.createCommentVNode("", true)
              ])), [
                [_directive_visible, $options.isOpenToday]
              ]),
              vue.withDirectives((vue.openBlock(), vue.createElementBlock("div", _hoisted_7, [
                vue.createTextVNode(vue.toDisplayString($options.separatorText), 1)
              ])), [
                [_directive_visible, $options.isOpenToday]
              ]),
              vue.withDirectives((vue.openBlock(), vue.createElementBlock("div", _hoisted_8, [
                $props.type === "select" ? (vue.openBlock(), vue.createBlock(_component_BusinessHoursSelect, {
                  key: 0,
                  class: vue.normalizeClass({ "close": $options.checkOpenHours(index) }),
                  isDisabled: $options.checkOpenHours(index),
                  name: $props.name,
                  "input-num": $options.inputNum("close", index),
                  "total-inputs": $options.totalInputs,
                  day: $props.day,
                  hours: $props.hours,
                  "time-increment": $props.timeIncrement,
                  index,
                  "selected-time": close,
                  localization: $props.localization,
                  "hour-format24": $props.hourFormat24,
                  onInputChange: ($event) => $options.onChangeEventHandler("close", index, $event)
                }, null, 8, ["class", "isDisabled", "name", "input-num", "total-inputs", "day", "hours", "time-increment", "index", "selected-time", "localization", "hour-format24", "onInputChange"])) : vue.createCommentVNode("", true),
                $props.type === "datalist" ? (vue.openBlock(), vue.createBlock(_component_BusinessHoursDatalist, {
                  key: 1,
                  name: $props.name,
                  "input-num": $options.inputNum("close", index),
                  "total-inputs": $options.totalInputs,
                  day: $props.day,
                  hours: $props.hours,
                  "time-increment": $props.timeIncrement,
                  index,
                  "any-error": _ctx.anyError(_ctx.validations[index].close),
                  "updated-validations": _ctx.validations[index].close,
                  "selected-time": close,
                  "hour-format24": $props.hourFormat24,
                  localization: $props.localization,
                  onInputChange: ($event) => $options.onChangeEventHandler("close", index, $event)
                }, null, 8, ["name", "input-num", "total-inputs", "day", "hours", "time-increment", "index", "any-error", "updated-validations", "selected-time", "hour-format24", "localization", "onInputChange"])) : vue.createCommentVNode("", true)
              ])), [
                [_directive_visible, $options.isOpenToday]
              ]),
              vue.withDirectives((vue.openBlock(), vue.createElementBlock("div", _hoisted_9, [
                $options.showRemoveButton() ? (vue.openBlock(), vue.createElementBlock("button", {
                  key: 0,
                  type: "button",
                  class: "font-awesome-button",
                  onClick: ($event) => $options.removeRow(index)
                }, [
                  (vue.openBlock(), vue.createElementBlock("svg", {
                    "aria-hidden": "true",
                    focusable: "false",
                    "data-prefix": "fas",
                    "data-icon": "xmark",
                    role: "img",
                    xmlns: "http://www.w3.org/2000/svg",
                    viewBox: $options.removeIcon.viewBox,
                    class: "fa-sm svg-inline--fa fa-xmark fa-w-12"
                  }, [
                    vue.createElementVNode("path", {
                      fill: "currentColor",
                      d: $options.removeIcon.path
                    }, null, 8, _hoisted_12)
                  ], 8, _hoisted_11))
                ], 8, _hoisted_10)) : vue.createCommentVNode("", true)
              ])), [
                [_directive_visible, $options.isOpenToday]
              ]),
              vue.withDirectives((vue.openBlock(), vue.createElementBlock("div", _hoisted_13, [
                $options.showAddButton(index) ? (vue.openBlock(), vue.createElementBlock("button", {
                  key: 0,
                  type: "button",
                  style: vue.normalizeStyle({ color: $props.color }),
                  class: "add-hours",
                  onClick: _cache[2] || (_cache[2] = ($event) => $options.addRow())
                }, vue.toDisplayString($props.localization.addHours), 5)) : vue.createCommentVNode("", true)
              ])), [
                [_directive_visible, $options.isOpenToday]
              ])
            ], 2),
            _ctx.validations[index].anyErrors ? (vue.openBlock(), vue.createElementBlock("ul", _hoisted_14, [
              (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(_ctx.activeErrors(index), ({ whichTime, error }) => {
                return vue.openBlock(), vue.createElementBlock("li", {
                  key: whichTime + "." + error
                }, vue.toDisplayString(_ctx.errorMessage(whichTime, error)), 1);
              }), 128))
            ])) : vue.createCommentVNode("", true)
          ]);
        }), 128))
      ]),
      _: 1
    });
  }
  const BusinessHoursDay = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__scopeId", "data-v-01597ae4"]]);
  const defaultLocalization = () => ({
    switchOpen: "Open",
    switchClosed: "Closed",
    placeholderOpens: "Open",
    placeholderCloses: "Closed",
    addHours: "Add hours",
    open: {
      invalidInput: 'Please enter an opening time in the 12 hour format (ie. 08:00 AM). You may also enter "24 hours".',
      greaterThanNext: "Please enter an opening time that is before the closing time.",
      lessThanPrevious: "Please enter an opening time that is after the previous closing time.",
      midnightNotLast: "Midnight can only be selected for the day's last closing time."
    },
    close: {
      invalidInput: 'Please enter a closing time. You may also enter "24 hours" or "Midnight".',
      greaterThanNext: "Please enter a closing time that is after the opening time.",
      lessThanPrevious: "Please enter a closing time that is before the next opening time.",
      midnightNotLast: "Midnight can only be selected for the day's last closing time."
    },
    t24hours: "24 hours",
    midnight: "Midnight",
    days: {
      monday: "Monday",
      tuesday: "Tuesday",
      wednesday: "Wednesday",
      thursday: "Thursday",
      friday: "Friday",
      saturday: "Saturday",
      sunday: "Sunday",
      newYearsEve: "New Year's Eve",
      // prettier-ignore
      newYearsDay: "New Year's Day",
      // prettier-ignore
      martinLutherKingJrDay: "Martin Luther King, Jr. Day",
      presidentsDay: "Presidents' Day",
      // prettier-ignore
      easter: "Easter",
      memorialDay: "Memorial Day",
      independenceDay: "Independence Day",
      fourthOfJuly: "4th of July",
      laborDay: "Labor Day",
      columbusDay: "Columbus Day",
      veteransDay: "Veterans Day",
      thanksgiving: "Thanksgiving",
      christmasEve: "Christmas Eve",
      christmas: "Christmas"
    }
  });
  const _sfc_main = {
    name: "BusinessHours",
    compatConfig: { MODE: 3 },
    components: {
      BusinessHoursDay
    },
    emits: ["updated-hours"],
    props: {
      days: {
        type: Object,
        required: true
      },
      name: {
        type: String,
        default: "businessHours"
      },
      type: {
        type: String,
        default: "datalist",
        validator: function(value) {
          return ["datalist", "select"].indexOf(value) !== -1;
        }
      },
      timeIncrement: {
        type: Number,
        default: 30,
        validator: function(value) {
          return [15, 30, 60].indexOf(value) !== -1;
        }
      },
      color: {
        type: String,
        default: "#2779bd",
        validator: function(value) {
          return value.charAt(0) === "#" ? true : false;
        }
      },
      // Any keys left out fall back to the defaults, so a partial object is enough
      localization: {
        type: Object,
        default: defaultLocalization
      },
      switchWidth: {
        type: Number,
        default: 90
      },
      hourFormat24: {
        type: Boolean,
        default: false
      },
      // 'modern': a plain switch with Open or Closed beside it, "to" between the times, one select for a 24-hour
      // day, and the page's font. Its colors and sizes come from the CSS variables listed in the README.
      variant: {
        type: String,
        default: "classic",
        validator: function(value) {
          return ["classic", "modern"].indexOf(value) !== -1;
        }
      }
    },
    computed: {
      isModern: function() {
        return this.variant === "modern";
      },
      mergedLocalization: function() {
        const defaults = defaultLocalization();
        const given = this.localization || {};
        return {
          ...defaults,
          ...given,
          open: { ...defaults.open, ...given.open },
          close: { ...defaults.close, ...given.close },
          days: { ...defaults.days, ...given.days }
        };
      }
    },
    methods: {
      hoursChange: function(val) {
        this.$emit("updated-hours", val);
      }
    }
  };
  function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_business_hours_day = vue.resolveComponent("business-hours-day");
    return vue.openBlock(), vue.createElementBlock("div", {
      class: vue.normalizeClass(["business-hours-container", { "business-hours-container--modern": $options.isModern }]),
      style: vue.normalizeStyle($options.isModern ? { "--bh-switch-on-color": $props.color } : null)
    }, [
      (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList($props.days, (hours, day) => {
        return vue.openBlock(), vue.createBlock(_component_business_hours_day, {
          onHoursChange: $options.hoursChange,
          key: day,
          day,
          hours,
          name: $props.name,
          "time-increment": $props.timeIncrement,
          type: $props.type,
          color: $props.color,
          localization: $options.mergedLocalization,
          "switch-width": $props.switchWidth,
          "hour-format24": $props.hourFormat24,
          variant: $props.variant
        }, null, 8, ["onHoursChange", "day", "hours", "name", "time-increment", "type", "color", "localization", "switch-width", "hour-format24", "variant"]);
      }), 128))
    ], 6);
  }
  const component = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-f889467f"]]);
  function install(app) {
    app.component("BusinessHours", component);
  }
  const plugin = {
    install
  };
  let GlobalVue = null;
  if (typeof window !== "undefined") {
    GlobalVue = window.Vue;
  } else if (typeof global !== "undefined") {
    GlobalVue = global.Vue;
  }
  if (GlobalVue && typeof GlobalVue.use === "function") {
    GlobalVue.use(plugin);
  }
  component.install = install;
  return component;
}));
//# sourceMappingURL=VueBusinessHours.umd.js.map
