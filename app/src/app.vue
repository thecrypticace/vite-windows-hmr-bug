<script setup>
import Works1 from "./works-1.vue";
import Works2 from "../../dir-1/works-2.vue";
import { Broken1 } from "../../dir-1/index";
import Broken2 from "../../dir-1/index";
</script>

<template>
  <ul type="number">
    <li>You must be on Windows</li>
    <li>Try updating each components and see if HMR works</li>
    <li>When a Vue component outside of the CWD is imported through another file HMR breaks</li>
  </ul>
  <div>in app.vue: updating this works</div>
  <Works1 />
  <Works2 />
  <Broken1 />
  <Broken2 />
</template>
