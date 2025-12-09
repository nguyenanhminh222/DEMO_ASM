import { createRouter, createWebHistory } from "vue-router";
import DefaultLayout from "../views/client/DefaultLayout.vue";
import Home from "../views/client/Home.vue";
import Product from "../views/client/Product.vue";
import ProductDetail from "../views/client/ProductDetail.vue";

const routes = [
  {
    path: "/",
    component: DefaultLayout,
    children: [
      { path: "", component: Home },
      { path: "product", component: Product },
      { path: "product/:id", name: "ProductDetail", component: ProductDetail },
    ],
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
