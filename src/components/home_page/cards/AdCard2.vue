<script setup>
defineProps({
  image: String,
  title: String,
  description: String,
  bold_text_job: String,
  bold_text_conpany: String,
  rating: String,
  review: String,
  text_button: String,
});
</script>

<template>
  <div class="ad-card2">
    <div class="col1-ad">
      <img :src="image" alt="image">
    </div>
    <div class="col2-ad">
      <h2>{{ title }}</h2>
      <p>
        {{ description }}
        <strong>{{ bold_text_job }}</strong> from
        <strong>{{ bold_text_conpany }}</strong> and land your dream remote position!
      </p>
      <div class="ad-rating">
        <div>{{ rating }}</div>
        <span>{{ review }}</span>
      </div>
      <button>{{ text_button }}</button>
    </div>
  </div>
</template>