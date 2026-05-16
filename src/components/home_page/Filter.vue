<script setup>
import BtnSort from "./filter_btns/BtnSort.vue";
import BtnBenefits from "./filter_btns/BtnBenefits.vue";
import BtnFilterBottom from "./filter_btns/BtnFilterBottom.vue";
import BtnLocation from "./filter_btns/BtnLocation.vue";
import BtnSalary from "./filter_btns/BtnSalary.vue";
import BtnSearch from "./filter_btns/BtnSearch.vue";
import ImgDropdown from "./filter_btns/ImgDropdown.vue";
</script>

<template>
  <!-- Filter Container -->
  <div class="filter-container">
    <div class="filter-top">
      <div class="filter-top-left">
        <!-- Image Dropdown -->
        <ImgDropdown />

        <!-- Btn Search -->
        <BtnSearch />

        <!-- Btn Location -->
        <BtnLocation />

        <!-- Btn Salary -->
        <BtnSalary />

        <!-- Btn Benefits -->
        <BtnBenefits />
      </div>

      <!-- Btn Sort -->
      <BtnSort />
    </div>

    <!-- Filter Bottom -->
    <BtnFilterBottom />
  </div>
  <!-- //Filter Container -->
</template>
