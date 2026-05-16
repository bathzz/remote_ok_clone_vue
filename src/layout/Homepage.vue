<script setup>
import Banner from "@/components/home_page/header/Banner.vue"
import BtnTop from "@/components/home_page/header/BtnTop.vue"
import Filter from "@/components/home_page/Filter.vue"
import MainContent from "@/components/home_page/MainContent.vue"
import HomeFooter from "@/components/home_page/HomeFooter.vue";
</script>

<template>
  <!-- Header -->
  <BtnTop />

  <!-- Banner -->
  <Banner />

  <!-- Filter -->
  <Filter />

  <!-- Main Content -->
  <MainContent/>

  <!-- Footer -->
  <HomeFooter/>
</template>

