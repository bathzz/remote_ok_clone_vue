<script setup>
import { ref } from "vue" 
import btnSearch from "@/data/toggle_search.json"
const isOpen = ref(false);
</script>

<template>
  <div class="btn-search btn-filter-top" tabindex="0" @click="isOpen = !isOpen">
    <span>🔍</span>
    <input type="text" placeholder="Search" />
    <i class="fa-solid fa-angle-down"></i>
    <div class="toggle-search toggle" v-show="isOpen">
      <div style="display: flex; flex-direction: column">
        <a v-for="(item,index) in btnSearch.search_data" :key="index" href="#" class="hover-gray">{{ item }}</a>
      </div>
    </div>
  </div>
</template>