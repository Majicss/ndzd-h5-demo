import Vue from 'vue'
import App from './App.vue'
import './assets/colorConfig.css'
import './assets/animation.css'
import router from './router'
import themeColor from './assets/themeColor'
// 音乐播放问题

// 引入动态库
import AOS from "aos";
import "aos/dist/aos.css";
// 引入监听页面上下滑动作
import registerSwipe from './utils/swipe'

import './assets/global.css'
import './utils/global'

import store from './store'
// import 'main-layout'
Vue.use(AOS)
registerSwipe(Vue)

Vue.config.productionTip = false
Vue.prototype.themeColor = themeColor

new Vue({
  router,
  store,
  render: h => h(App),
}).$mount('#app')
