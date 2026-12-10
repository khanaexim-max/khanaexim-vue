<script setup>
defineProps({
  products: { type: Array, required: true },
});
</script>

<template>
  <section id="products" class="ka-section ka-section-alt">
    <div class="container">
      <div class="text-center mb-5">
        <span class="ka-label">Our Products</span>
        <h2 class="ka-title">What We Offer</h2>
        <p class="text-secondary mx-auto" style="max-width: 620px">
          Export-grade commodities prepared according to buyer specifications
          and international trade standards.
        </p>
      </div>
      <div class="row g-4">
        <div
          v-for="(item, idx) in products"
          :key="idx"
          v-reveal
          :class="['col-sm-6 col-lg-3', `reveal-delay-${(idx % 4) + 1}`]"
        >
          <div class="ka-card">
            <img :src="item.image" :alt="item.name" />
            <div class="p-3">
              <h5 class="fw-bold mb-2">{{ item.name }}</h5>
              <p class="text-secondary small mb-0">{{ item.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
