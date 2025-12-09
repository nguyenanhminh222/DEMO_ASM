import { createApp } from "vue";
import App from "./App.vue";
import { router } from "./router/router";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap-icons/font/bootstrap-icons.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
createApp(App).use(router).mount("#app");
// import { createApp } from "vue";
// import App from "./App.vue";
// import { router } from "./router/router";

// import "bootstrap/dist/css/bootstrap.min.css";
// import "bootstrap/dist/js/bootstrap.bundle.min.js";
// import "bootstrap-icons/font/bootstrap-icons.css";

// createApp(App).use(router).mount("#app");
