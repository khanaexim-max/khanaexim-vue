<script setup>
import logoImg from "../assets/img/logo.png";

defineProps({
  company: { type: Object, required: true },
});
</script>

<template>
  <footer id="contact" class="footer-ka">
    <div class="container">
      <div
        class="row g-4 pb-4 border-bottom border-secondary border-opacity-25"
      >
        <div class="col-lg-3">
          <div class="footer-logo-box">
            <img :src="logoImg" :alt="company.name" />
          </div>
          <p class="small text-white-50 mb-0">
            {{ company.name }} — All Export Import partner for reliable global
            supply.
          </p>
        </div>

        <div class="col-6 col-lg-2">
          <h6 class="footer-heading">Navigation</h6>
          <a href="#home" class="footer-link">Home</a>
          <a href="#about" class="footer-link">About Us</a>
          <a href="#products" class="footer-link">Our Products</a>
          <a href="#why-us" class="footer-link">Why Choose Us</a>
          <a href="#faq" class="footer-link">F.A.Q</a>
        </div>

        <div class="col-6 col-lg-4">
          <h6 class="footer-heading">Office &amp; Warehouse</h6>
          <p class="small mb-2">
            <strong class="text-white">Office:</strong><br />
            {{ company.office }}
          </p>
          <p class="small mb-0">
            <strong class="text-white">Warehouse:</strong><br />
            {{ company.warehouse }}
          </p>
        </div>

        <div class="col-lg-3">
          <h6 class="footer-heading">Contact Us</h6>
          <p class="small mb-2">
            <i
              class="bi bi-telephone-fill me-2"
              style="color: var(--ka-orange)"
            ></i>
            <a
              :href="`tel:+${company.whatsappNumber}`"
              class="text-decoration-none text-white-50"
            >
              {{ company.phoneDisplay }}
            </a>
          </p>
          <p class="small mb-3">
            <i
              class="bi bi-envelope-fill me-2"
              style="color: var(--ka-orange)"
            ></i>
            <a
              :href="`mailto:${company.email}`"
              class="text-decoration-none text-white-50"
            >
              {{ company.email }}
            </a>
          </p>
          <a
            :href="`https://wa.me/${company.whatsappNumber}`"
            target="_blank"
            rel="noopener"
            class="btn btn-ka-primary btn-sm w-100"
          >
            <i class="bi bi-whatsapp me-1"></i> Chat via WhatsApp
          </a>
        </div>
      </div>

      <div
        class="d-flex flex-column flex-sm-row justify-content-between align-items-center pt-3 small text-white-50"
      >
        <span
          >&copy; {{ new Date().getFullYear() }} {{ company.name }}. All rights
          reserved.</span
        >
        <a href="#home" class="text-white-50 text-decoration-none mt-2 mt-sm-0">
          Back To Top <i class="bi bi-arrow-up-short"></i>
        </a>
      </div>
    </div>
  </footer>
</template>
