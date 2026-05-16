<script setup>
import { ref } from "vue" 
const isOpen = ref(false);
</script>

<template>
  <div>
    <button class="btn-salary btn-filter-top" @click="isOpen = !isOpen">
      💵 Salary
      <i class="fa-solid fa-angle-down"></i>
    </button>
    <div class="salary-range" style="cursor: crosshair" v-show="isOpen">
      <div class="txt-minimum">
        <span>Minimum</span>
        <span>$0k/year</span>
      </div>
      <input type="range" />
    </div>
  </div>
</template>
