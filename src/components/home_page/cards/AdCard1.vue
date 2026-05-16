<script setup>
defineProps({
  image: String,
  title: String,
  description: String,
});
</script>

<template>
  <div class="ad-card hover-green">
    <div class="ad-card-left">
      <img :src="image" alt="logo">
      <div>
        <h1>{{ title }}</h1>
        <p>{{ description }}</p>
      </div>
    </div>
    <div class="ad-card-right">
      <p>Ad</p>
      <button class="btn-sign-up">Sign up today</button>
    </div>
  </div>
</template>