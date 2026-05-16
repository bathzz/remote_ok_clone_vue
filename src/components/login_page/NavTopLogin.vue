<script setup>
import imgDropdown from "@/data/img_logo.json";
import topNavbar from "@/data/btn_top.json";
import { ref } from "vue";
import { RouterLink } from "vue-router";

const isOpen = ref(false);
</script>

<template>
  <header>
    <div class="navbar-login">
      <div class="logo-image-login" @click="isOpen = !isOpen">
        <img src="@/assets/images/logo-square.webp" alt="logo" id="img">
        <i class="fa-solid fa-angle-down"></i>

        <!-- Toggle -->
        <div class="toggle-img" v-show="isOpen">
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px">
            <a
              v-for="itemHeader in imgDropdown.header_links"
              :key="itemHeader"
              href="#"
              class="toggle-hover-blue"
            >
              {{ itemHeader }}
            </a>
          </div>

          <div v-for="section in imgDropdown.sections" :key="section.title">
            <div class="toggle-header">
              <h5>{{ section.title }}</h5>
              <span></span>
            </div>
            <div class="toggle-col">
              <div class="toggle-left">
                <a
                  v-for="item in section.data_left"
                  :key="item"
                  href="#"
                  class="toggle-hover-blue"
                >
                  {{ item }}
                </a>
              </div>
              <div class="toggle-right">
                <a
                  v-for="item in section.data_right"
                  :key="item"
                  href="#"
                  class="toggle-hover-blue"
                >
                  {{ item }}
                </a>
              </div>
            </div>
          </div>
        </div>
        <!-- //Toggle -->
      </div>

      <div>
        <RouterLink
          :to="item.path"
          v-for="(item, index) in topNavbar"
          :key="index"
        >
          <button :class="item.className">{{ item.text }}</button>
        </RouterLink>
      </div>
    </div>
  </header>
</template>

<style src="@/assets/css/login.css" scoped></style>