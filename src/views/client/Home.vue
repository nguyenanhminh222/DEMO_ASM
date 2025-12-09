<template>
  <div class="products-section py-4">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h4 class="m-0">Featured Products</h4>
      <button class="btn btn-outline-success">View All</button>
    </div>

    <div class="d-flex flex-wrap justify-content-center gap-4">
      <div
        class="card product-card"
        v-for="product in products"
        :key="product.id"
      >
        <div class="position-relative">
          <img :src="product.image" class="card-img-top" :alt="product.name" />
          <span class="badge bg-danger position-absolute top-0 start-0 m-2">New</span>
        </div>
        <div class="card-body text-center">
          <h6 class="card-title fw-bold text-truncate">{{ product.name }}</h6>
          <p class="text-success fw-semibold mb-2">{{ formatPrice(product.price) }}</p>
          <button class="btn btn-success btn-sm w-100" @click="viewDetail(product)">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getProducts } from '../../services/productService' // đường dẫn relative

const router = useRouter()
const products = ref([])

const fetchProducts = async () => {
  try {
    const res = await getProducts()
    products.value = res.data
  } catch (err) {
    console.error(err)
  }
}

onMounted(fetchProducts)

const viewDetail = (product) => {
  router.push({ name: 'ProductDetail', params: { id: product.id } })
}

const formatPrice = (price) => price.toLocaleString() + ' VND'
</script>

<style scoped>
.products-section {
  max-width: 1200px;
  margin: auto;
}

.product-card {
  width: 250px;
  border-radius: 15px;
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  cursor: pointer;
}

.product-card img {
  height: 220px;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.product-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 25px rgba(0, 0, 0, 0.2);
}

.product-card:hover img {
  transform: scale(1.05);
}

.card-title {
  font-size: 1rem;
}

.btn-success {
  border-radius: 50px;
  transition: background-color 0.2s ease;
}

.btn-success:hover {
  background-color: #28a745cc;
}

.badge {
  font-size: 0.8rem;
  padding: 0.5em 0.7em;
}
</style>
