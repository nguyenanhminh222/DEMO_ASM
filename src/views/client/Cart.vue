<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const cart = ref([])

// Load giỏ hàng
onMounted(() => {
  cart.value = JSON.parse(localStorage.getItem('cart')) || []
  cart.value = cart.value.map(i => ({ ...i, quantity: i.quantity || 1 }))
})

const updateLocal = () => {
  localStorage.setItem('cart', JSON.stringify(cart.value))
}

const removeItem = (id) => {
  cart.value = cart.value.filter(p => p.id !== id)
  updateLocal()
}

const increaseQty = (id) => {
  const p = cart.value.find(x => x.id === id)
  if (p) p.quantity++
  updateLocal()
}

const decreaseQty = (id) => {
  const p = cart.value.find(x => x.id === id)
  if (p && p.quantity > 1) p.quantity--
  updateLocal()
}

const cartTotal = () =>
  cart.value.reduce((s, i) => s + i.price * i.quantity, 0)

// Chuyển sang trang Checkout
const goCheckout = () => {
  router.push("/checkout")
}
</script>

<template>
  <div class="cart-container">
    <h2 class="title">Giỏ hàng của bạn</h2>

    <div v-if="cart.length" class="cart-list">
      <div class="cart-card" v-for="item in cart" :key="item.id">

        <img class="cart-img" :src="item.images[0]" alt="product" />

        <div class="cart-details">
          <div>
            <h3 class="name">{{ item.name }}</h3>
            <p class="category">Danh mục: {{ item.category }}</p>
            <p class="price">{{ item.price.toLocaleString() }} đ</p>
          </div>

          <!-- BOX TĂNG GIẢM SỐ LƯỢNG -->
          <div class="qty-box">
            <button @click="decreaseQty(item.id)">−</button>
            <span>{{ item.quantity }}</span>
            <button @click="increaseQty(item.id)">+</button>
          </div>

          <p class="total">Tổng: {{ (item.price * item.quantity).toLocaleString() }} đ</p>

          <button class="remove-btn" @click="removeItem(item.id)">Xóa</button>
        </div>
      </div>

      <!-- TỔNG GIỎ HÀNG + THANH TOÁN -->
      <div class="cart-summary">
        <h3>Tổng cộng: <span>{{ cartTotal().toLocaleString() }} đ</span></h3>
        <button class="checkout-btn" @click="goCheckout">Thanh toán</button>
      </div>
    </div>

    <div v-else class="empty">
      <p>Giỏ hàng trống.</p>
    </div>
  </div>
</template>

<style scoped>
.cart-container {
  max-width: 900px;
  margin: 40px auto;
  padding: 0 20px;
  font-family: "Poppins", sans-serif;
}

.title {
  text-align: center;
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 30px;
}

.cart-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.cart-card {
  display: flex;
  background: #ffffff;
  border-radius: 18px;
  padding: 18px;
  box-shadow: 0 8px 20px rgba(0,0,0,0.06);
  gap: 20px;
  transition: 0.25s;
}

.cart-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 24px rgba(0,0,0,0.1);
}

.cart-img {
  width: 130px;
  height: 130px;
  object-fit: cover;
  border-radius: 14px;
}

.cart-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.name {
  font-size: 20px;
  font-weight: 600;
}

.category {
  font-size: 14px;
  color: #666;
}

.price {
  font-size: 16px;
  font-weight: 600;
  color: #4f46e5;
  margin-top: 4px;
}

.qty-box {
  display: inline-flex;
  align-items: center;
  background: #f3f4f6;
  padding: 6px 12px;
  border-radius: 50px;
  gap: 12px;
  margin-top: 10px;
}

.qty-box button {
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 50%;
  background: #4f46e5;
  color: white;
  font-size: 18px;
  cursor: pointer;
  transition: 0.2s;
}

.qty-box button:hover {
  background: #3730a3;
  transform: scale(1.1);
}

.qty-box span {
  font-weight: 600;
  min-width: 20px;
  text-align: center;
}

.total {
  font-size: 16px;
  font-weight: 600;
  margin-top: 10px;
}

.remove-btn {
  width: 90px;
  padding: 6px;
  border: none;
  border-radius: 10px;
  background: #ef4444;
  color: white;
  cursor: pointer;
  margin-top: 10px;
  transition: 0.25s;
}

.remove-btn:hover {
  background: #b91c1c;
}

.cart-summary {
  background: #fff;
  padding: 20px;
  border-radius: 16px;
  font-size: 20px;
  font-weight: 600;
  text-align: right;
  box-shadow: 0 8px 20px rgba(0,0,0,0.06);
}

.cart-summary span {
  color: #4f46e5;
}

.checkout-btn {
  margin-top: 12px;
  padding: 12px 24px;
  background: #4f46e5;
  color: white;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: 0.25s;
}

.checkout-btn:hover {
  background: #3730a3;
}

.empty {
  text-align: center;
  font-size: 18px;
  color: #777;
  padding: 40px 0;
}
</style>
