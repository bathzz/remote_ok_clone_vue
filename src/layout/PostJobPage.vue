<script setup>
import FooterPostJob from '@/components/post_job_page/footer/FooterPostJob.vue';
import TopHeader from '@/components/post_job_page/header/TopHeader.vue';
import Company from '@/components/post_job_page/main_content/Company.vue';
import DesignJob from '@/components/post_job_page/main_content/DesignJob.vue';
import Feedback from '@/components/post_job_page/main_content/Feedback.vue';
import FromPartner from '@/components/post_job_page/main_content/FromPartner.vue';
import JobDetail from '@/components/post_job_page/main_content/JobDetail.vue';
import LetStart from '@/components/post_job_page/main_content/LetStart.vue';
import Preview from '@/components/post_job_page/main_content/Preview.vue';
import CardPostJob from '@/components/post_job_page/right_side_content/CardPostJob.vue';
import CardProfile from '@/components/post_job_page/right_side_content/CardProfile.vue';
import LogoCompany from '@/components/post_job_page/right_side_content/LogoCompany.vue';
</script>

<template>
  <div class="post-job-wrap">
    <!-- Header -->
    <TopHeader/>
  
    <!-- Main content -->
    <div class="main-content">

      <!-- Left column -->
      <div class="left-col">

        <!-- Let's start card -->
        <LetStart/>
        
        <!--Design your job post card-->
        <DesignJob/>

        <!--Job details card-->
       <JobDetail/>

        <!-- Company card -->
       <Company/>

        <!--Feedback about remote ok card  -->
        <Feedback/>

        <!-- Preview -->
        <Preview/>

        <!-- Form our partners -->
        <FromPartner/>
      </div>
      <!-- //Left column -->

      <!-- Right column -->
      <div class="right-col">
        <!-- Logo company -->
        <LogoCompany/>
       
        <!-- Column right card -->
        <CardPostJob/>

        <!-- Card Profile -->
       <CardProfile/>

      </div>
      <!-- //Right column -->

    </div>
    <!-- //Main content -->

    <!-- Footer -->
    <FooterPostJob/>
  </div>
</template>
