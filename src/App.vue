<script setup>
import {
  companyData,
  navLinks,
  productsData,
  advantagesData,
  faqsData,
  galleryData,
} from "./data/siteData";

import NavbarSection from "./components/NavbarSection.vue";
import HeroSection from "./components/HeroSection.vue";
import AboutSection from "./components/AboutSection.vue";
import ProductsSection from "./components/ProductsSection.vue";
import WhyUsSection from "./components/WhyUsSection.vue";
import CtaSection from "./components/CtaSection.vue";
import FaqSection from "./components/FaqSection.vue";
import GallerySection from "./components/GalerrySection.vue";
import FooterSection from "./components/FooterSection.vue";
</script>

<template>
  <div>
    <NavbarSection :company="companyData" :links="navLinks" />
    <HeroSection />
    <AboutSection :company-name="companyData.name" />
    <ProductsSection :products="productsData" />
    <WhyUsSection :advantages="advantagesData" />
    <CtaSection :company-name="companyData.name" />
    <FaqSection
      :faqs="faqsData"
      :whatsapp-number="companyData.whatsappNumber"
    />
    <GallerySection :images="galleryData" />
    <FooterSection :company="companyData" />
  </div>
</template>
