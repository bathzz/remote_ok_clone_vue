<script setup>
import { ref } from 'vue';
import btnBenefits from "@/data/toggle_benefit.json";
const isOpen = ref(false);
</script>

<template>
  <div class="btn-benefit btn-filter-top" role="button" @click="isOpen = !isOpen">
    🏠 Benefits
    <i class="fa-solid fa-angle-down"></i>
    <div class="toggle-benefit toggle" v-show="isOpen">
      <div style="display: flex; flex-direction: column; justify-content: start">
        <span v-for="(item,index) in btnBenefits.benefit_data" :key="index" class="hover-gray">{{ item }}</span>
      </div>
    </div>
  </div>
</template>

