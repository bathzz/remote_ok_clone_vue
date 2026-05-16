<script setup>
import { ref } from "vue";
import imgDropdown from "@/data/img_logo.json";

const isOpen = ref(false);
</script>

<template>
  <div class="filter-logo" @click="isOpen = !isOpen">
    <img src="/src/assets/images/logo-square.webp" alt="logo">
    <i class="fa-solid fa-angle-down"></i>
    
    <div class="toggle" v-show="isOpen">
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px">
        <a v-for="(itemHeader,index) in imgDropdown.header_links" :key="index" href="#" class="toggle-hover-blue">
          {{ itemHeader }}
        </a>
      </div>

      <div v-for="(section,index) in imgDropdown.sections" :key="index">
        <div class="toggle-header">
          <h5>{{ section.title }}</h5>
          <span></span>
        </div>
        <div class="toggle-col">
          <div class="toggle-left">
            <a v-for="(item,index) in section.data_left" :key="index" href="#" class="toggle-hover-blue">
              {{ item }}
            </a>
          </div>
          <div class="toggle-right">
            <a v-for="(item,index) in section.data_right" :key="index" href="#" class="toggle-hover-blue">
              {{ item }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

