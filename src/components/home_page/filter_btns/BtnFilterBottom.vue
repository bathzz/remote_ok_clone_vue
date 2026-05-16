<script setup>
import filterBottom from "@/data/filter_bottom.json";
</script>

<template>
  <div class="filter-bottom" >
    <button v-for="(item,index) in filterBottom" :key="index" class="btn-filter-bottom">
      <span>{{ item.icon }}</span> Support
      <span class="hidden-text">{{ item.text }}</span>
    </button>
  </div>
</template>
