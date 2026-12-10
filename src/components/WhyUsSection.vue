<script setup>
defineProps({
  advantages: { type: Array, required: true },
});
</script>

<template>
  <section id="why-us" class="ka-section">
    <div class="container">
      <div class="row align-items-center g-5">
        <div class="col-lg-5">
          <div class="ka-photo-frame" style="height: 420px">
            <img
              src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80"
              alt="Sourcing & Quality Control"
            />
          </div>
        </div>
        <div class="col-lg-7">
          <span class="ka-label">Why Choose Us</span>
          <h2 class="ka-title">Our Advantages</h2>
          <p class="text-secondary mb-4">
            Built on direct supply networks, strict pre-shipment inspection, and
            responsive export-import coordination.
          </p>
          <div class="row g-3">
            <div v-for="(adv, idx) in advantages" :key="idx" class="col-md-6">
              <div class="ka-feature-box d-flex gap-3">
                <div class="ka-feature-icon">
                  <i :class="['bi', adv.icon]"></i>
                </div>
                <div>
                  <h6 class="fw-bold mb-1">{{ adv.title }}</h6>
                  <p class="text-secondary small mb-0">{{ adv.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
