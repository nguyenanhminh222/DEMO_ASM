<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const productId = Number(route.params.id)

const products = [
  { id: 1, name: 'Nike Air Force 1', price: 2500000, category: 'Sneaker', images: ['https://i.pinimg.com/1200x/83/be/e0/83bee0aedc597dd8466ac1be28fdfcc5.jpg'], description: 'Giày cổ điển, dễ phối đồ, thoải mái cả ngày.' },
  { id: 2, name: 'Adidas Ultraboost 22', price: 3500000, category: 'Chạy Bộ', images: ['https://i.pinimg.com/1200x/83/be/e0/83bee0aedc597dd8466ac1be28fdfcc5.jpg'], description: 'Êm, đàn hồi tốt, chuyên chạy bộ.' },
  { id: 3, name: 'Converse Chuck 70', price: 1800000, category: 'Converse', images: ['https://i.pinimg.com/1200x/83/be/e0/83bee0aedc597dd8466ac1be28fdfcc5.jpg'], description: 'Phong cách cổ điển, canvas cao cấp.' }
]

const product = ref(null)
const mainImage = ref('')

onMounted(() => {
  product.value = products.find(p => p.id === productId)
  if(product.value) mainImage.value = product.value.images[0]
})

const selectImage = (img) => mainImage.value = img

// Thêm vào giỏ hàng → chuyển Cart
const buyNow = () => {
  let cart = JSON.parse(localStorage.getItem('cart')) || []
  const exist = cart.find(p => p.id === product.value.id)
  if(!exist) cart.push({ ...product.value, quantity: 1 })
  localStorage.setItem('cart', JSON.stringify(cart))
  router.push('/cart')
}

const backToProducts = () => router.push('/product')

// Sản phẩm liên quan
const relatedProducts = computed(() => {
  if(!product.value) return []
  return products.filter(p => p.category === product.value.category && p.id !== product.value.id)
})
</script>

<template>
  <div v-if="product" class="detail-wrapper">
    <button class="back-btn" @click="backToProducts">← Quay lại sản phẩm</button>

    <div class="product-main">
      <div class="product-images">
        <img :src="mainImage" class="main-img" />
        <div class="thumbnails">
          <img v-for="img in product.images" :key="img" :src="img" :class="{active: img===mainImage}" @click="selectImage(img)" />
        </div>
      </div>

      <div class="product-info">
        <h1 class="product-name">{{ product.name }}</h1>
        <p class="product-price">{{ product.price.toLocaleString() }} đ</p>
        <p class="product-category">Danh mục: {{ product.category }}</p>
        <p class="product-desc">{{ product.description }}</p>
        <button class="buy-btn" @click="buyNow">Mua ngay</button>
      </div>
    </div>

    <div v-if="relatedProducts.length" class="related-products">
      <h2>Sản phẩm liên quan</h2>
      <div class="related-grid">
        <div v-for="p in relatedProducts" :key="p.id" class="related-card" @click="router.push({ name: 'ProductDetail', params: {id: p.id} })">
          <img :src="p.images[0]" />
          <p class="related-name">{{ p.name }}</p>
          <p class="related-price">{{ p.price.toLocaleString() }} đ</p>
        </div>
      </div>
    </div>
  </div>
  <div v-else><p>Sản phẩm không tồn tại.</p></div>
</template>

<style scoped>
/* Giữ nguyên CSS như trước */
.detail-wrapper {
  max-width: 1200px;
  margin: 40px auto;
  padding: 0 20px;
  font-family: 'Poppins', sans-serif;
}
.back-btn { background: #f0f0f0; border: none; padding: 10px 15px; border-radius: 8px; cursor: pointer; margin-bottom: 30px; transition: all 0.2s; }
.back-btn:hover { background: #e0e0e0; }
.product-main { display: flex; flex-wrap: wrap; gap: 30px; }
.product-images { flex: 1; min-width: 300px; }
.main-img { width: 100%; max-height: 400px; object-fit: contain; border-radius: 12px; }
.thumbnails { display: flex; gap: 10px; margin-top: 10px; }
.thumbnails img { width: 70px; height: 70px; object-fit: cover; border-radius: 8px; cursor: pointer; border: 2px solid transparent; transition: all 0.2s; }
.thumbnails img.active { border-color: #4f46e5; }
.thumbnails img:hover { transform: scale(1.05); }
.product-info { flex: 1; min-width: 300px; display: flex; flex-direction: column; gap: 15px; }
.product-name { font-size: 2rem; font-weight: bold; color: #4f46e5; }
.product-price { font-size: 1.5rem; color: #e53935; font-weight: bold; }
.product-category { font-size: 0.9rem; background: #4f46e5; color: white; padding: 5px 10px; border-radius: 6px; width: fit-content; }
.product-desc { color: #555; line-height: 1.5; }
.buy-btn { background: linear-gradient(90deg, #4f46e5, #6366f1); color: white; border: none; padding: 12px; border-radius: 8px; cursor: pointer; width: fit-content; transition: all 0.2s; }
.buy-btn:hover { transform: scale(1.05); box-shadow: 0 5px 15px rgba(0,0,0,0.2); }
.related-products { margin-top: 50px; }
.related-products h2 { margin-bottom: 20px; color: #4f46e5; }
.related-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 20px; }
.related-card { cursor: pointer; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 10px rgba(0,0,0,0.1); transition: transform 0.2s, box-shadow 0.2s; text-align: center; padding: 10px; }
.related-card:hover { transform: translateY(-5px); box-shadow: 0 10px 20px rgba(0,0,0,0.2); }
.related-card img { width: 100%; height: 120px; object-fit: cover; border-radius: 8px; }
.related-name { font-weight: bold; margin-top: 8px; }
.related-price { color: #e53935; margin-top: 4px; }
</style>
