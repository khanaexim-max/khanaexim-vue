import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap";
import "./assets/css/main.css";

import { createApp } from "vue";
import App from "./App.vue";

const app = createApp(App);

app.directive("reveal", {
  mounted(el) {
    el.classList.add("reveal-item");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add("is-visible");
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.12 },
    );

    observer.observe(el);
  },
});

app.mount("#app");
