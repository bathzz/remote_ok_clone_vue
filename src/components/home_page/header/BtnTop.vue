<script setup>
import topNavbar from "@/data/btn_top.json";
import { RouterLink } from "vue-router";
</script>

<template>
    <header>
      <div class="top-navbar">
      <RouterLink :to="item.path" v-for="(item,index) in topNavbar" :key="index">
        <button :class="item.className">{{ item.text }}</button>
      </RouterLink>   
      </div>
    </header>
</template>