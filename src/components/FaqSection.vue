<script setup>
defineProps({
  faqs: { type: Array, required: true },
  whatsappNumber: { type: String, required: true },
});
</script>

<template>
  <section id="faq" class="ka-section">
    <div class="container">
      <div class="row g-5">
        <div class="col-lg-4">
          <span class="ka-label">F.A.Q</span>
          <h2 class="ka-title">Frequently Asked Questions</h2>
          <p class="text-secondary mb-4">
            Answers to common questions about shipments, sourcing, minimum
            orders, and quality control.
          </p>
          <div class="p-4 rounded-3 ka-section-alt border">
            <h6 class="fw-bold mb-2">Still Have Questions?</h6>
            <p class="text-secondary small mb-3">
              Reach out directly to discuss specifications and quotation.
            </p>
            <a
              :href="`https://wa.me/${whatsappNumber}`"
              target="_blank"
              rel="noopener"
              class="btn btn-ka-primary btn-sm px-3"
            >
              <i class="bi bi-whatsapp me-1"></i> Contact Us
            </a>
          </div>
        </div>
        <div class="col-lg-8">
          <div class="accordion" id="kaFaqAccordion">
            <div v-for="faq in faqs" :key="faq.id" class="accordion-item">
              <h2 class="accordion-header">
                <button
                  class="accordion-button"
                  :class="{ collapsed: !faq.open }"
                  type="button"
                  data-bs-toggle="collapse"
                  :data-bs-target="`#${faq.id}`"
                  :aria-expanded="faq.open"
                >
                  {{ faq.question }}
                </button>
              </h2>
              <div
                :id="faq.id"
                class="accordion-collapse collapse"
                :class="{ show: faq.open }"
                data-bs-parent="#kaFaqAccordion"
              >
                <div class="accordion-body text-secondary">
                  {{ faq.answer }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
