<script setup>
import cardData from "@/data/job_card.json";
import detailData from "@/data/detail_job.json";
import AdCard1 from "@/components/home_page/cards/AdCard1.vue";
import AdCard2 from "@/components/home_page/cards/AdCard2.vue";
import CardJob from "@/components/home_page/cards/CardJob.vue";
</script>

<template>
  <div v-for="(item, index) in cardData" :key="index">
    <AdCard1 v-if="item.type === 'card ad'" v-bind="item" />
    <AdCard2 v-else-if="item.type === 'card ad2'" v-bind="item" />
    <CardJob
      v-else
      v-bind="item"
      :isNew="item.new"
      :detail="detailData[index]"
    />
  </div>
</template>