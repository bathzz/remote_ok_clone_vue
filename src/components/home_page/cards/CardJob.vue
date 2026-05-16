<script setup>
import { computed, ref } from "vue";

const cardItem = defineProps({
  title: String,
  company: String,
  location: String,
  salary: String,
  type: String,
  image: String,
  verified: Boolean,
  isNew: Boolean,
  tags: Array,
  duration: String,
  className: String,
  color: String,
  detail: Object,
});

const isOpen = ref(false);

const colors = computed(() => {
  const isBlue = cardItem.color === "blue";
  return {
    title: isBlue ? "job-title" : "job-title-black",
    subTitle: isBlue ? "job-sub-title" : "job-sub-title-black",
    tag: isBlue ? "job-tag" : "job-tag job-tag-black",
    duration: isBlue ? "txt-duration" : "job-duration-black",
    btn: isBlue ? "apply-btn" : "apply-btn-blue",
    iconLink: isBlue ? "white" : "black",
  };
});
</script>

<template>
  <div class="card-wrapper">
    <!-- Job Card -->
    <div
      :class="className"
      @click="isOpen = !isOpen"
      style="cursor: pointer"
      :style=" isOpen ? { borderBottomLeftRadius: '0', borderBottomRightRadius: '0' } : {}"
    >
      <div class="job-card-left">
        <img :src="image" alt="logo" class="job-image" />
        <div class="job-text-content">
          <div class="job-header">
            <h1 :class="colors.title">{{ title }}</h1>
            <span v-if="verified" class="verified">VERIFIED</span>
          </div>
          <div style="display: flex; align-items: center">
            <h2 :class="colors.subTitle">{{ company }}</h2>
            <img
              v-if="isNew"
              src="@/assets/images/new2x.webp"
              alt="new"
              style="margin-left: 4px; height: 12px"
            >
          </div>
          <div class="job-box-info">
            <div class="job-info">{{ location }}</div>
            <div class="job-info">{{ salary }}</div>
            <div v-if="type" class="job-info">{{ type }}</div>
          </div>
        </div>
      </div>

      <!-- Middle Card -->
      <div class="job-card-middle">
        <button v-for="tag in tags" :key="tag" :class="colors.tag">
          {{ tag }}
          <span class="hidden-text-at-job-btn">Add to filters</span>
        </button>
      </div>
      <!-- //Middle Card -->

      <!-- Right Card -->
      <div class="job-card-right">
        <i
          class="fa-solid fa-link"
          :style="{ color: colors.iconLink, fontSize: '8px' }"
        ></i>
        <span :class="colors.duration">{{ duration }}</span>
        <button :class="colors.btn">Apply</button>
      </div>
      <!-- //Right Card -->
      
    </div>
    <!-- //Job Card -->

    <!-- Detail Job -->
    <div v-if="isOpen && detail" class="detail-job">
      <div class="left-side-detail">
        <h1>
          {{ company }} is hiring a <br /><span>{{ title }}</span>
        </h1>
        <p v-for="(desc, index) in detail.description" :key="index">
          {{ desc }}
        </p>

        <h2>Your Responsibilities</h2>
        <ul>
          <li v-for="(item, index) in detail.responsibilities" :key="index">
            {{ item }}
          </li>
        </ul>
      </div>

      <div class="right-side-detail">
        <img :src="image" alt="logo-company" class="right-side-img-company" />
        <p class="right-side-name-company">{{ company }}</p>
        <a href="#">{{ detail.website }}</a>
        <button class="right-side-btn-apply">Apply now</button>
        <p class="txt-share-job">Share this job:</p>
        <img :src="detail.qrCode" alt="qr code" class="img-qr" />
        <button class="btn-link">{{ detail.qrBtn }}</button>
      </div>

      <div class="bottom-detail">
        <h3>What We Offer</h3>
        <ul>
          <li v-for="(item, index) in detail.offer" :key="index">{{ item }}</li>
        </ul>
        <p>{{ detail.note }}</p>
        <h1>Salary and compensation</h1>
        <p>{{ detail.salary }}</p>
        <h2>Benefits</h2>
        <p v-for="(benefit, index) in detail.benefits" :key="index">
          {{ benefit }}
        </p>
        <div class="detail-box-apply">
          <h1>How do you apply?</h1>
          <button>Apply for this job</button>
        </div>
      </div>
    </div>
    <!-- //Detail Job -->
  </div>
</template>
