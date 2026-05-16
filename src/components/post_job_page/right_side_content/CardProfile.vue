<script setup>
import cardProfile from "@/data/card_profile.json";
</script>

<template>
  <div v-for="card in cardProfile" :key="card.id" class="info-card">
    <div class="profile-img">
      <img :src="card.imgProfile" :alt="card.imgProfileAlt">
      <img v-if="card.logo" :src="card.logo" :alt="card.logoAlt">
    </div>
    <p v-html="card.description"></p>
    <p v-if="card.description2">
     {{card.description2 }}
    </p>

    <p>
      <a href="#">— {{ card.name }}</a
      >, {{ card.position }} at
      <a href="#">{{ card.company }}</a>
    </p>
  </div>
</template>
