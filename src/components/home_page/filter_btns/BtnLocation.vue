<script setup>
import { ref } from "vue";
import btnLocation from "@/data/toggle_location.json";
const isOpen = ref(false);
</script>

<template>
  <div
    class="btn-location btn-filter-top"
    tabindex="0"
    @click="isOpen = !isOpen"
  >
    <span>🌍</span>
    <input type="text" placeholder="Location" />
    <i class="fa-solid fa-angle-down"></i>
    <div class="toggle-location toggle" v-show="isOpen">
      <div
        v-for="(section, index) in btnLocation"
        :key="index"
        style="display: flex; flex-direction: column"
      >
        <h5 style="font-size: 10px; margin: 0">{{ section.title }}</h5>
        <a
          v-for="(item,index) in section.items"
          :key="index"
          href="#"
          class="hover-gray"
          >{{ item }}</a
        >
      </div>
    </div>
  </div>
</template>

