<script setup>
import FormLogin from "@/components/login_page/FormLogin.vue";
import NavTopLogin from "@/components/login_page/NavTopLogin.vue";
</script>

<template>
  <div class="login-page-wrap">
    <!-- Header Login-->
    <NavTopLogin />

    <!-- Form login -->
    <FormLogin />
  </div>
</template>

<style src="@/assets/css/login.css" scoped></style>
