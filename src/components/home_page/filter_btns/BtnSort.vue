<script setup>
import { ref } from 'vue';
import btnSort from "@/data/toggle_sort.json";
const isOpen = ref(false);
</script>

<template>
  <div class="btn-sort btn-filter-top" role="button" @click="isOpen = !isOpen">
    🦴 Sort by
    <div class="toggle-sort toggle" v-show="isOpen">
      <div style="display: flex; flex-direction: column; justify-content: start">
        <span v-for="(item,index) in btnSort.sort_data" :key="index" class="hover-gray">{{ item }}</span>
      </div>
    </div>
  </div>
</template>


