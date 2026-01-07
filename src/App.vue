
<script setup>
import MyBar from './views/mybar.vue';
</script>
<template>
   <div id="app">
     <MyBar />
     <router-view />
   </div>
</template>
<script>
export default {
    name: "App",
    components : {
       MyBar,
    },
};
</script>
<style scoped>
</style>
<!--
<script setup>

import dashboard from './pages/dashboard.vue';

</script>

<template>
   <header>
   </header>

   <main>
      <dashboard />
   </main>
</template>

<style scoped>
</style>-->