<script setup>
import designJobData from "@/data/design_job.json";
</script>

<template>
  <div class="form-card">
    <h2 class="txt-header">DESIGN YOUR JOB POST</h2>
    <div v-for="(item, index) in designJobData" :key="index" class="check-box">
      <input type="checkbox" :checked="item.checked" />
      <p>
        {{ item.text }}
        <a v-if="item.link" :href="item.link.href" class="link">
          {{ item.link.label }}
        </a>
        <span v-if="item.price"> ({{ item.price }})</span>
        <span v-if="item.views" class="blue-btn">{{ item.views }}</span>
      </p>
    </div>
    <p>
      Expected views
      <input type="text" class="input input-short" value="2,272">
      Expected clicks
      <input type="text" class="input input-short" value="256">
    </p>
    <p class="txt-hint padding-top-30">
      Pricing of job posts and extra features is dynamic and may change based on
      how many jobs are posted every week, for example to avoid too many sticky
      jobs at one time. Sticky posts are limited to max 2 per company at one
      time. Job posts are a) published for 30 days, b) cannot be refunded, and
      c) renew automatically after 30 days unless you 1) disable auto renew
      after posting on the edit page, or 2) close your job post on the edit
      page. We send a reminder 7 days by email before renewing. Renewing is the
      same price as the original job post for 30 days. If you buy a bundle, the
      discounted single job post price is used to renew. Automatic renewals can
      be self-refunded within 7 days after renewing with the link in the email.
    </p>
  </div>
</template>
