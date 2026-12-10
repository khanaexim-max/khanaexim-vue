<script setup>
defineProps({
  companyName: { type: String, required: true },
});
</script>

<template>
  <section id="about" class="ka-section">
    <div class="container v-reveal">
      <div class="row g-4 mb-4">
        <div class="col-md-6">
          <div class="ka-photo-frame">
            <img
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80"
              alt="Sorting & Grading Facility"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="ka-photo-frame">
            <img
              src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=900&q=80"
              alt="Export Container Logistics"
            />
          </div>
        </div>
      </div>
      <div class="row align-items-center g-4 pt-2">
        <div class="col-lg-5">
          <span class="ka-label">About Us</span>
          <h2 class="ka-title mb-0">Who We Are</h2>
        </div>
        <div class="col-lg-7">
          <p class="text-secondary mb-3">
            <strong>{{ companyName }}</strong> is an Indonesian export-import
            company committed to connecting local producers and suppliers with
            international markets through dependable trade execution.
          </p>
          <p class="text-secondary mb-0">
            We focus on disciplined sorting, quality verification, proper
            packaging, and smooth export-import documentation so our partners
            receive consistent shipments on schedule.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
