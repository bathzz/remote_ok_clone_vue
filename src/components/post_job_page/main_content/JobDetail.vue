<script setup>
import benefitsData from "@/data/post_job_benefits.json";
</script>

<template>
  <div class="form-card">
    <h2 class="txt-header">JOB DETAILS</h2>

    <!-- Company logo -->
    <div>
      <div class="txt-label">COMPANY LOGO (.JPG OT .PNG, SQUARE OR ROUND)</div>
      <div class="upload-img">
        <p>💾 Upload</p>
      </div>
    </div>
    <!--// Company logo -->

    <!-- Check box -->
    <div class="check-box">
      <input type="checkbox" />
      <p>Highlight with your company's 🌈 brand color (+$499) 👉</p>
      <div class="color-picker">
        <div></div>
      </div>
      <span class="blue-btn">3X MORE VIEWS</span>
    </div>
    <!-- //Check box -->

    <div>
      <div class="txt-label">
        ANNUAL SALARY OT COMPENSATION IN USD (GROSS, ANNUALIZED,
        FULL-TIME-EQUIVALENT (FTE) IN USD EQUIVALENT)*
      </div>
      <div class="salary">
        <select class="input select">
          <option>Minimum per year</option>
          <option>USD 10,000 per year</option>
          <option>USD 20,000 per year</option>
          <option>USD 30,000 per year</option>
          <option>USD 40,000 per year</option>
          <option>USD 50,000 per year</option>
          <option>USD 60,000 per year</option>
          <option>USD 70,000 per year</option>
          <option>USD 80,000 per year</option>
          <option>USD 90,000 per year</option>
          <option>USD 100,000 per year</option>
          <option>USD 110,000 per year</option>
          <option>USD 120,000 per year</option>
          <option>USD 130,000 per year</option>
          <option>USD 140,000 per year</option>
          <option>USD 150,000 per year</option>
          <option>USD 160,000 per year</option>
          <option>USD 170,000 per year</option>
          <option>USD 180,000 per year</option>
          <option>USD 190,000 per year</option>
          <option>USD 200,000 per year</option>
          <option>USD 210,000 per year</option>
          <option>USD 220,000 per year</option>
          <option>USD 230,000 per year</option>
          <option>USD 240,000 per year</option>
          <option>USD 250,000 per year</option>
          <option>USD 260,000 per year</option>
          <option>USD 270,000 per year</option>
          <option>USD 280,000 per year</option>
          <option>USD 290,000 per year</option>
          <option>USD 300,000 per year</option>
          <option>USD 310,000 per year</option>
          <option>USD 320,000 per year</option>
          <option>USD 330,000 per year</option>
          <option>USD 340,000 per year</option>
          <option>USD 350,000 per year</option>
          <option>USD 360,000 per year</option>
          <option>USD 370,000 per year</option>
          <option>USD 380,000 per year</option>
          <option>USD 390,000 per year</option>
          <option>USD 400,000 per year</option>
          <option>USD 410,000 per year</option>
          <option>USD 420,000 per year</option>
          <option>USD 430,000 per year</option>
          <option>USD 440,000 per year</option>
          <option>USD 450,000 per year</option>
          <option>USD 460,000 per year</option>
          <option>USD 470,000 per year</option>
          <option>USD 480,000 per year</option>
          <option>USD 490,000 per year</option>
        </select>
        <span>—</span>
        <select class="input select">
          <option>Maximum per year</option>
          <option>USD 10,000 per year</option>
          <option>USD 20,000 per year</option>
          <option>USD 30,000 per year</option>
          <option>USD 40,000 per year</option>
          <option>USD 50,000 per year</option>
          <option>USD 60,000 per year</option>
          <option>USD 70,000 per year</option>
          <option>USD 80,000 per year</option>
          <option>USD 90,000 per year</option>
          <option>USD 100,000 per year</option>
          <option>USD 110,000 per year</option>
          <option>USD 120,000 per year</option>
          <option>USD 130,000 per year</option>
          <option>USD 140,000 per year</option>
          <option>USD 150,000 per year</option>
          <option>USD 160,000 per year</option>
          <option>USD 170,000 per year</option>
          <option>USD 180,000 per year</option>
          <option>USD 190,000 per year</option>
          <option>USD 200,000 per year</option>
          <option>USD 210,000 per year</option>
          <option>USD 220,000 per year</option>
          <option>USD 230,000 per year</option>
          <option>USD 240,000 per year</option>
          <option>USD 250,000 per year</option>
          <option>USD 260,000 per year</option>
          <option>USD 270,000 per year</option>
          <option>USD 280,000 per year</option>
          <option>USD 290,000 per year</option>
          <option>USD 300,000 per year</option>
          <option>USD 310,000 per year</option>
          <option>USD 320,000 per year</option>
          <option>USD 330,000 per year</option>
          <option>USD 340,000 per year</option>
          <option>USD 350,000 per year</option>
          <option>USD 360,000 per year</option>
          <option>USD 370,000 per year</option>
          <option>USD 380,000 per year</option>
          <option>USD 390,000 per year</option>
          <option>USD 400,000 per year</option>
        </select>
      </div>
      <p class="txt-hint">
        <mark
          ><a href="#" style="color: black"
            >It's illegal to not share salary range on job posts since 2021.</a
          ></mark
        >
        Posts without salary will automatically show an estimate of salary based
        on similar jobs. Remote job postings are
        <a href="#">legally required to show a salary compensation range</a>
        in <a href="#">many U.S. states and countries</a>. Google does NOT index
        jobs without salary data. If it's a short-term gig, use the annual
        full-time equivalent. For example, if it's a 2-week project for $2,000,
        the annual equivalent would be $2,000 / 2 weeks * 52 weeks = $52,000.
        Please use USD equivalent.
        <a href="#">Remote OK is a supporter of #OpenSalaries</a>.
      </p>
    </div>
    <div class="benefits">
      <div class="txt-label">BENEFITS</div>
      <div class="new">New</div>
    </div>
    <div>
      <button
        v-for="benefit in benefitsData"
        :key="benefit"
        class="pj-btn pj-btn-benefit"
      >
        {{ benefit }}
      </button>
    </div>
    <div class="txt-label margin-top-30">How to apply?</div>

    <!-- Input area -->
    <div class="input-area input-area-apply">
      <div class="editor-tool">
        <button>
          <img
            src="@/assets/images/undo_24dp_000000_FILL0_wght400_GRAD0_opsz24.png"
            alt="undo"
          >
        </button>
        <button>
          <img
            src="@/assets/images/redo_24dp_000000_FILL0_wght400_GRAD0_opsz24.png"
            alt="redo"
          >
        </button>
        <div class="divider"></div>
        <button>
          <img
            src="@/assets/images/format_bold_24dp_000000_FILL0_wght400_GRAD0_opsz24.png"
            alt="bold"
          >
        </button>
        <button>
          <img
            src="@/assets/images/format_italic_24dp_000000_FILL0_wght400_GRAD0_opsz24.png"
            alt="italic"
          >
        </button>
        <div class="divider"></div>
        <button>
          <img
            src="@/assets/images/format_h1_24dp_000000_FILL0_wght400_GRAD0_opsz24.png"
            alt="heading 1"
          >
        </button>
        <button>
          <img
            src="@/assets/images/format_h2_24dp_000000_FILL0_wght400_GRAD0_opsz24.png"
            alt="heading 2"
          >
        </button>
        <div class="divider"></div>
        <button>
          <img
            src="@/assets/images/format_list_bulleted_add_24dp_000000_FILL0_wght400_GRAD0_opsz24.png"
            alt="bullet list"
          >
        </button>
        <button>
          <img
            src="@/assets/images/format_list_numbered_24dp_000000_FILL0_wght400_GRAD0_opsz24.png"
            alt="numbered list"
          >
        </button>
        <div class="divider"></div>
        <button>
          <img
            src="@/assets/images/arrow_right_alt_24dp_000000_FILL0_wght400_GRAD0_opsz24.png"
            alt="indent right"
          />
        </button>
        <button>
          <img
            src="@/assets/images/arrow_left_alt_24dp_000000_FILL0_wght400_GRAD0_opsz24.png"
            alt="indent left"
          >
        </button>
        <div class="divider"></div>
        <button>
          <img
            src="@/assets/images/link_2_24dp_000000_FILL0_wght400_GRAD0_opsz24.png"
            alt="link"
          >
        </button>
      </div>
      <textarea class="text-area"></textarea>
    </div>
    <!-- //Input area -->

    <!-- Apply url -->
    <div>
      <div class="txt-label">APPLY URL*</div>
      <input type="text" placeholder="https://" class="input" />
      <p class="txt-hint">
        Apply URLs with a form an applicant can fill out generally receive a lot
        more applicants than having people apply by email (below). A good
        platform to have applicants apply on is Lever (not affiliated).
      </p>
    </div>
    <div>
      <div class="txt-label">APPLY EMAIL ADDRESS*</div>
      <input type="text" placeholder="Apply email address" class="input" />
      <p class="txt-hint">
        Apply email address This email is public (!), the [ Apply ] button links
        to it if you do not specify an Apply URL above. We recommend using an
        Apply URL, instead of an Apply Email Address, because you might get a
        lot of spam/automated applicants by email.
      </p>
    </div>
    <!-- //Apply url -->
  </div>
</template>
