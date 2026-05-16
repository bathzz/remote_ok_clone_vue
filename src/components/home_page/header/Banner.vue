<script setup>
import btnBanner from "@/data/btn_banner.json"
</script>

<template>
  <div class="remote-job">
    <p>
      <i>&#128073;</i> Hiring remotely? Reach
      <span>2,500,000+ remote workers</span>
      on the
      <i>&#127942;</i>
      #1 Remote Job Platform
    </p>
    <div class="btn-wrapper">
      <RouterLink :to="item.path" v-for="item in btnBanner" >
      <button :class="item.className">
        {{ item.text }}
      </button>
      </RouterLink>
    </div>
  </div>
</template>
