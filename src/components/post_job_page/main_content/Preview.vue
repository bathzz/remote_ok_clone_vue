<template>
  <div class="form-card">
    <h2 class="txt-header">PREVIEW</h2>
    <div class="preview-header">
      <p>Here's a preview of how your job post will look like</p>
      <p>
        Don't worry if it's not perfect the first time: your job is fully
        editable for free after posting it!
      </p>
    </div>

    <div class="preview-main">
      <div class="card-company">
        <img
          src="@/assets/images/411146d409f98330f3d14b53f47a3c911770038762.webp"
          alt="logo"
          class="job-image"
        >
        <div class="card-company-left">
          <span>Company</span>
          <span>Position</span>
          <p>🌍 Worldwide</p>
        </div>
        <button class="btn-dot">Apply</button>
      </div>

      <!-- Job body -->
      <div class="company-body">
        <p class="txt-company-hiring">Company is hiring a</p>
        <p class="txt-remote-pos">Remote Position</p>

        <!-- Apply box -->
        <div class="apply-box">
          <p class="txt-how-to-apply">How do you apply?</p>
          <p class="txt-dec-how-to-apply">
            Here the instructions go on how to apply for this job. Write them in
            the "How to Apply?" box.
          </p>
          <button class="btn-dot btn-apply-job">Apply for this job</button>
        </div>
        <!-- //Apply box -->
      </div>
      <!-- //Job body -->
    </div>
  </div>
</template>
