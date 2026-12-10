<script setup>
defineProps({
  companyName: { type: String, required: true },
});
</script>

<template>
  <section class="py-3">
    <div class="container">
      <div class="ka-cta">
        <div class="row align-items-center g-4">
          <div class="col-lg-8">
            <span class="hero-kicker mb-2"
              >Looking for a Reliable Export-Import Partner?</span
            >
            <h2 class="fw-bold mb-2">
              Let's Build a Strong Global Partnership
            </h2>
            <p class="text-white-50 mb-0">
              {{ companyName }} is ready to support your supply chain with
              dependable quality, clear communication, and professional service.
            </p>
          </div>
          <div class="col-lg-4 text-lg-end">
            <a href="#contact" class="btn btn-ka-primary btn-lg px-4">
              Contact Us Today <i class="bi bi-arrow-right ms-1"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
