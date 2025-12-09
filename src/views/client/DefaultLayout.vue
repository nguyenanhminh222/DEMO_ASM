<script setup>
import Header from '../../components/Header.vue';
import Footer from '../../components/Footer.vue';
import Banner from '../../components/Banner.vue';
import { useRoute } from 'vue-router'; // sửa từ 'vue' sang 'vue-router'
import { computed } from 'vue';

const route = useRoute();
const showBanner = computed(() => !route.meta?.hideBanner);
</script>

<template>
  <Header />
  <Banner v-if="showBanner" />
  <div class="container-fluid px-4">
    <router-view />
  </div>
  <Footer />
</template>
