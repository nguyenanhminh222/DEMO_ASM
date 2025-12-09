<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Danh mục sản phẩm
const categories = ['Tất cả', 'Sneaker', 'Chạy Bộ', 'Converse', 'Vans', 'MLB']
const selectedCategory = ref('Tất cả')

// Sản phẩm mẫu
const products = ref([
  { id: 1, name: 'Nike Air Force 1', price: 2500000, category: 'Sneaker', image: 'https://i.pinimg.com/1200x/83/be/e0/83bee0aedc597dd8466ac1be28fdfcc5.jpg', description: 'Giày cổ điển, dễ phối đồ' },
  { id: 2, name: 'Adidas Ultraboost 22', price: 3500000, category: 'Chạy Bộ', image: 'https://i.pinimg.com/1200x/83/be/e0/83bee0aedc597dd8466ac1be28fdfcc5.jpg', description: 'Êm, đàn hồi tốt, chuyên chạy bộ' },
  { id: 3, name: 'Converse Chuck 70', price: 1800000, category: 'Converse', image: 'https://i.pinimg.com/1200x/83/be/e0/83bee0aedc597dd8466ac1be28fdfcc5.jpg', description: 'Phong cách cổ điển, canvas cao cấp' },
  { id: 4, name: 'Vans Old Skool', price: 1600000, category: 'Vans', image: 'https://i.pinimg.com/1200x/83/be/e0/83bee0aedc597dd8466ac1be28fdfcc5.jpg', description: 'Thiết kế đơn giản, phù hợp mọi phong cách' },
  { id: 5, name: 'MLB Bigball Chunky', price: 3200000, category: 'MLB', image: 'https://i.pinimg.com/1200x/83/be/e0/83bee0aedc597dd8466ac1be28fdfcc5.jpg', description: 'Mẫu giày đế lớn thời trang, hot trend' },
])

// Lọc sản phẩm theo danh mục
const filteredProducts = computed(() => {
  if (selectedCategory.value === 'Tất cả') return products.value
  return products.value.filter(p => p.category === selectedCategory.value)
})

// Chuyển trang sang ProductDetail.vue
const viewDetail = (product) => {
  router.push({ name: 'ProductDetail', params: { id: product.id } })
}
</script>

<template>
  <div class="product-page-wrapper">
    <h2 class="page-title">Sản phẩm</h2>
    <p class="page-subtitle">Các sản phẩm nổi bật của chúng tôi</p>

    <div class="product-page">
      <aside class="sidebar">
        <h3>Danh mục</h3>
        <ul>
          <li 
            v-for="cat in categories" 
            :key="cat"
            :class="{active: selectedCategory===cat}"
            @click="selectedCategory = cat">
            {{ cat }}
          </li>
        </ul>
      </aside>

      <main class="product-grid">
        <div v-for="p in filteredProducts" :key="p.id" class="product-card">
          <img :src="p.image" alt="ảnh sản phẩm" class="product-img"/>
          <div class="product-info">
            <h4 class="product-name">{{ p.name }}</h4>
            <p class="product-price">{{ p.price.toLocaleString() }} đ</p>
            <p class="product-desc">{{ p.description }}</p>
            <span class="product-category">{{ p.category }}</span>
            <button class="detail-btn" @click="viewDetail(p)">Xem chi tiết</button>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>


<style scoped>
.page-title {
  text-align: center;
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 5px;
  color: #4f46e5;
}
.page-subtitle {
  text-align: center;
  font-size: 1rem;
  color: #555;
  margin-bottom: 30px;
}
.product-page {
  display: flex;
  gap: 20px;
  padding: 0 20px 60px 20px;
}
.sidebar {
  flex: 0 0 200px;
  background: #f7f7f7;
  padding: 20px;
  border-radius: 12px;
  height: fit-content;
}
.sidebar h3 { margin-bottom: 15px; text-align: center; }
.sidebar ul { list-style: none; padding: 0; }
.sidebar li {
  padding: 10px;
  cursor: pointer;
  border-radius: 8px;
  margin-bottom: 8px;
  text-align: center;
  transition: all 0.2s;
}
.sidebar li:hover, .sidebar li.active {
  background: #4f46e5;
  color: white;
}
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
  flex: 1;
}
.product-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  transition: transform 0.2s, box-shadow 0.2s;
  display: flex;
  flex-direction: column;
}
.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.2);
}
.product-img {
  width: 100%;
  height: 180px;
  object-fit: cover;
}
.product-info {
  padding: 15px;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.product-name { font-size: 1.1rem; font-weight: bold; }
.product-price { color: #e53935; font-weight: bold; }
.product-desc { font-size: 0.9rem; color: #555; flex: 1; }
.product-category {
  font-size: 0.8rem;
  background: #4f46e5;
  color: white;
  padding: 3px 6px;
  border-radius: 6px;
  align-self: flex-start;
}
.detail-btn {
  margin-top: 10px;
  padding: 8px;
  background: #4f46e5;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
}
.detail-btn:hover {
  background: #3730a3;
  transform: scale(1.05);
}
</style>
