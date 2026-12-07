<template>
  <div id="app">
    <router-view /><div class="demo-badge">作品集预览 · 虚构数据</div>
    <Music></Music>
  </div>
</template>

<script>

import {correctPullDown} from "@/utils/global";
import Music from "@/components/Music";
export default {
  name: 'App',
  components: {Music},
  mounted() {
    correctPullDown();
  }
}
</script>

<style src="./assets/global.css">
/*@import "./assets/fonts/fonts.css";*/
#app{
  /*//font-family: "Adobe 楷体 Std R";*/
  font-family: "MyCustomFont";
  color: black;
}
span{

}
.demo-badge{position:fixed;top:.5rem;left:.5rem;z-index:1200;color:#274459;background:#fff;border-radius:.35rem;padding:.2rem .45rem;font-size:.75rem;pointer-events:none}</style>
