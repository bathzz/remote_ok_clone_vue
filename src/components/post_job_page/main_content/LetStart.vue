<script setup>
import { ref } from "vue";
import searchDropdown from "@/data/toggle_search.json";
import  btnLocation from "@/data/toggle_location.json"

const isOpen = ref(false);
const isLocationOpen = ref(false);
</script>
<template>
  <div class="form-card">
    <h2 class="txt-header">LET'S START</h2>

    <!-- Position -->
    <div>
      <div class="txt-label">POSITION*</div>
      <input type="text" placeholder="Position" class="input">
      <p class="txt-hint">
        Please specify as single job position like "Marketing Manager" or "Node
        JS Developer", not a sentence like "Looking for PM / Biz Dev / Manager".
        We know your job is important but please DO NOT WRITE IN FULL CAPS. If
        posting multiple roles, please create multiple job posts. A job post is
        limited to a single job. We only allow real jobs, absolutely no MLM-type
        courses "learn how to work online" please.
      </p>
    </div>
    <!-- //Position -->

    <!-- Company name -->
    <div>
      <div class="txt-label">COMPANY NAME*</div>
      <input type="text" placeholder="Company name" class="input">
      <p class="txt-hint">
        Your company's brand/trade name: without Inc., Ltd., B.V., Pte., etc.
      </p>
    </div>
    <!-- //Company name -->

    <!-- Description -->
    <div class="description">
      <div class="txt-label">DESCRIPTION*</div>
      <button class="btn btn-ai">✨ Write with AI</button>
    </div>

    <div class="input-area">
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
          >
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
    <!-- //Description -->

    <!--Employment type -->
    <div class="margin-top-20">
      <div class="txt-label">EMPLOYMENT TYPE*</div>
      <select class="input select">
        <option value="full_time">Full-time</option>
        <option value="part_time">Part-time</option>
        <option value="contractor">Contractor</option>
        <option value="temporary">Temporary</option>
        <option value="intern">Internship</option>
        <option value="intern">Per diem</option>
        <option value="volunteer">Volunteer</option>
        <option value="onsite">Onsite</option>
      </select>
    </div>
    <div class="margin-top-30">
      <div class="txt-label">PRIMARY TAG</div>
      <select class="input select">
        <option>Select a primary tag</option>
        <option>Software Development</option>
        <option>Customer Support</option>
        <option>Sales</option>
        <option>Marketing</option>
        <option>Design</option>
        <option>Front End</option>
        <option>Back End</option>
        <option>Legal</option>
        <option>Testing</option>
        <option>Quality Assurance</option>
        <option>Non-Tech</option>
        <option>Other</option>
      </select>
      <p class="txt-hint">
        This primary tag shows first and increases visibility in the main
        sections. Your job is shown on every page that is tagged with though.
        E.g. if you tag it as PHP, it shows for Remote PHP Jobs etc.
      </p>
    </div>
    <!--//Employment type -->

    <!-- Tags, keywords or stack -->
    <div class="margin-top-20">
      <div class="txt-label">TAGS, KEYWORDS OR STACK*</div>
      <div class="input-tag" @click="isOpen = !isOpen">
        <input
          type="text"
          placeholder="Type a tag or keyword to search and add it"
          class="input"
        >
        <div class="pj-toggle-tag pj-toggle" v-show="isOpen">
          <div style="display: flex; flex-direction: column">
            <a
              v-for="(item,index) in searchDropdown.search_data"
              :key="index"
              href="#"
              class="hover-gray"
              >{{ item }}</a
            >
          </div>
        </div>
      </div>

      <p class="txt-hint">
        Short tags are preferred. Use tags like industry and tech stack. The
        first 3 or 4 tags are shown on the site, the other tags aren't but the
        job will be shown on each tag specific page (like /remote-react-jobs).
        We also sometimes generate tags automatically after you post/edit to
        supplement.
      </p>
    </div>
    <!-- //Tags, keywords or stack -->

    <!-- Job is restricted to locations -->
    <div class="margin-top-20">
      <div class="txt-label">JOB IS RESTRICTED TO LOCATIONS?</div>

      <div class="location-input" tabindex="0" @click="isLocationOpen = !isLocationOpen">
        <div class="pj-location-tag">
          <span>🌏</span>
          <span>Worldwide</span>
          <i class="fa-regular fa-circle-xmark"></i>
        </div>
        <input
          type="text"
          placeholder="Type a location this job is restricted to like Worldwide, Europe, or Netherlands"
        >
        <div class="pj-toggle-location pj-toggle" v-show="isLocationOpen">
          <div
            v-for="(section,index) in btnLocation"
            :key="index"
            style="display: flex; flex-direction: column"
          >
            <h5 style="font-size: 10px; margin: 0">{{ section.title }}</h5>
            <a
              v-for="(item,index) in section.items"
              :key="index"
              href="#"
              class="hover-gray"
              >{{ item }}</a
            >
          </div>
        </div>
      </div>

      <p class="txt-hint">
        If you'd only like to hire people from a specific location or timezone
        this remote job is restricted to (e.g. Europe, United States or Japan).
        If not restricted, please leave it as "Worldwide". The less restricted
        this is, the more applicants you will get. Keeping it "Worldwide" is
        highly recommended as you'll have access to a worldwide pool of talent.
        <span>
          To promote fairness in remote work positions,
          <a href="#">worldwide jobs are ranked higher.</a></span
        >
      </p>
    </div>
    <!--// Job is restricted to locations? -->
  </div>
</template>
