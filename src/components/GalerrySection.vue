<script setup>
defineProps({
  images: { type: Array, required: true },
});
</script>

<template>
  <section id="gallery" class="ka-section ka-section-alt">
    <div class="container">
      <div class="text-center mb-5">
        <span class="ka-label">Documentation</span>
        <h2 class="ka-title">Gallery Photo</h2>
      </div>
      <div class="row g-3">
        <div v-for="(imgUrl, idx) in images" :key="idx" class="col-6 col-md-4">
          <div class="ka-gallery-img">
            <img :src="imgUrl" :alt="`Gallery ${idx + 1}`" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
