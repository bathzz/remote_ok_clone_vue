<script setup>
import cardPostJob from "@/data/card_postjob.json";
</script>

<template>
  <div v-for="item in cardPostJob" :key="item.id" class="card-right">
    <span>{{ item.label }}</span>

    <span v-if="item.middleText">
      {{ item.emoji }} {{ item.middleText }}
    </span>

    <div v-if="item.stars" class="emoji-stars">
      <img
        v-for="i in item.stars.count"
        :key="i"
        :src="item.stars.src"
        :alt="item.stars.alt"
      />
    </div>

    <div v-if="item.logo" class="logo-right-col">
      <img :src="item.logo.src" :alt="item.logo.alt" />
      <span v-if="item.logo.text">{{ item.logo.text }}</span>
    </div>
    <span>{{ item.subText }}</span>

  </div>
</template>
