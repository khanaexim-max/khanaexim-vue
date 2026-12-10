<script setup>
import logoImg from "../assets/img/logo.png";

defineProps({
  company: { type: Object, required: true },
  links: { type: Array, required: true },
});
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-light navbar-ka fixed-top">
    <div class="container">
      <a class="navbar-brand d-flex align-items-center" href="#home">
        <img :src="logoImg" :alt="company.name" class="brand-logo-img" />
      </a>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarKA"
        aria-controls="navbarKA"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarKA">
        <ul class="navbar-nav mx-auto mb-2 mb-lg-0">
          <li v-for="item in links" :key="item.href" class="nav-item">
            <a class="nav-link" :href="item.href">{{ item.label }}</a>
          </li>
        </ul>
        <div class="d-flex">
          <a
            :href="`https://wa.me/${company.whatsappNumber}`"
            target="_blank"
            rel="noopener"
            class="btn btn-ka-primary"
          >
            <i class="bi bi-whatsapp me-1"></i> Get In Touch
          </a>
        </div>
      </div>
    </div>
  </nav>
</template>
