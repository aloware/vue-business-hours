import component from '../src/components/BusinessHours.vue';

// Vue 2.7 passes Vue to Vue.use(), Vue 3 passes the app to app.use(); both have component()
function install(app) {
  app.component('BusinessHours', component);
}

const plugin = {
  install
};

// Registers the component when Vue 2, or Vue 3's compat build, is already on window; Vue 3's own global has no use()
let GlobalVue = null;
if (typeof window !== 'undefined') {
  GlobalVue = window.Vue;
} else if (typeof global !== 'undefined') {
  GlobalVue = global.Vue;
}
if (GlobalVue && typeof GlobalVue.use === 'function') {
  GlobalVue.use(plugin);
}

// Lets the component be registered with Vue.use() / app.use() as well as Vue.component() / app.component()
component.install = install;

export default component;
