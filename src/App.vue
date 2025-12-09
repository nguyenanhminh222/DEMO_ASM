<template>
  <RouterView></RouterView>
</template>

<script setup>
import Header from './components/Header.vue'
import Banner from './components/Banner.vue'
import Footer from './components/Footer.vue'
</script>

<style>
/* giữ nguyên CSS cũ của bạn */
.navbar {
  background-color: #fff;
  box-shadow: 0 2px 6px rgba(0,0,0,0.08);
}

.navbar-brand {
  color: #2e7d32;
  font-weight: 700;
  font-size: 1.5rem;
  transition: color 0.3s;
}
.navbar-brand:hover {
  color: #43a047;
}

.nav-link {
  color: #333 !important;
  font-weight: 500;
  position: relative;
  transition: all 0.3s ease;
}

.nav-link::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background-color: #2e7d32;
  transition: width 0.3s ease;
}

.nav-link:hover::after,
.nav-link.active::after {
  width: 100%;
}

.nav-link i {
  color: #2e7d32;
  transition: transform 0.3s ease;
}

.nav-link:hover i {
  transform: scale(1.1);
}

.user-avatar {
  border-radius: 50%;
  border: 2px solid #2e7d32;
  object-fit: cover;
  transition: all 0.3s;
}
.user-avatar:hover {
  transform: scale(1.07);
  box-shadow: 0 0 10px rgba(46,125,50,0.4);
}
</style>