<script setup>
import companyLogo from "@/data/logo_company.json";
</script>

<template>
  <p class="header-right-col">
    Remote OK is
    <a href="#">the most popular remote jobs board in the world</a>
    trusted by millions of remote workers and leading remote companies like
  </p>
  <div class="company-logos">
    <img
      v-for="item in companyLogo"
      :key="item.id"
      :src="item.img"
      :alt="item.alt"
    >
  </div>
  <p class="txt-show-more">SHOW MORE</p>
</template>
