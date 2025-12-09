<script setup>
import { ref, onMounted } from 'vue'

const cart = ref([])
const buyer = ref({
  name: "",
  phone: "",
  address: "",
  note: ""
})

// Load giỏ hàng
onMounted(() => {
  cart.value = JSON.parse(localStorage.getItem('cart')) || []
  cart.value = cart.value.map(i => ({ ...i, quantity: i.quantity || 1 }))
})

const cartTotal = () =>
  cart.value.reduce((s, i) => s + i.price * i.quantity, 0)

// Submit form
const submitOrder = () => {
  if (!buyer.value.name || !buyer.value.phone || !buyer.value.address) {
    alert("Vui lòng nhập đầy đủ thông tin!");
    return;
  }

  const order = {
    buyer: buyer.value,
    items: cart.value,
    total: cartTotal(),
    createdAt: new Date().toISOString()
  }

  console.log("ORDER DATA:", order)
  alert("Đặt hàng thành công!")

  // Xóa giỏ hàng sau khi đặt
  localStorage.removeItem("cart")
  cart.value = []
}
</script>


<template>
  <div class="checkout-container">
    <h2 class="title">Thanh toán</h2>

    <div class="checkout-grid">

      <!-- SẢN PHẨM -->
      <div class="order-box">
        <h3>Thông tin sản phẩm</h3>

        <div v-if="cart.length" class="product-list">
          <div class="product-item" v-for="item in cart" :key="item.id">
            <img :src="item.images[0]" class="thumb" />

            <div>
              <h4>{{ item.name }}</h4>
              <p class="price">{{ item.price.toLocaleString() }} đ × {{ item.quantity }}</p>
            </div>

            <p class="total">
              {{ (item.price * item.quantity).toLocaleString() }} đ
            </p>
          </div>

          <div class="grand-total">
            Tổng cộng:
            <span>{{ cartTotal().toLocaleString() }} đ</span>
          </div>
        </div>

        <p v-else>Giỏ hàng trống.</p>
      </div>

      <!-- FORM THÔNG TIN -->
      <div class="form-box">
        <h3>Thông tin người mua</h3>

        <form @submit.prevent="submitOrder">

          <label>Họ tên</label>
          <input v-model="buyer.name" type="text" placeholder="Nhập họ tên" required />

          <label>Số điện thoại</label>
          <input v-model="buyer.phone" type="text" placeholder="Nhập số điện thoại" required />

          <label>Địa chỉ</label>
          <input v-model="buyer.address" type="text" placeholder="Nhập địa chỉ giao hàng" required />

          <label>Ghi chú (không bắt buộc)</label>
          <textarea v-model="buyer.note" placeholder="Ví dụ: Giao giờ hành chính"></textarea>

          <button class="checkout-btn" type="submit">
            Đặt hàng
          </button>
        </form>
      </div>

    </div>
  </div>
</template>


<style scoped>
.checkout-container {
  max-width: 1000px;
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

/* Grid 2 cột */
.checkout-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 25px;
}

/* BOX ORDER */
.order-box, .form-box {
  background: #fff;
  padding: 22px;
  border-radius: 16px;
  box-shadow: 0 8px 20px rgba(0,0,0,0.06);
}

.order-box h3, .form-box h3 {
  margin-bottom: 18px;
  font-size: 20px;
}

/* Item sản phẩm */
.product-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.thumb {
  width: 70px;
  height: 70px;
  border-radius: 10px;
  margin-right: 10px;
  object-fit: cover;
}

.price {
  font-size: 14px;
  color: #666;
}

.total {
  font-weight: 600;
}

.grand-total {
  margin-top: 20px;
  font-size: 18px;
  font-weight: 600;
  text-align: right;
}

.grand-total span {
  color: #4f46e5;
}

/* FORM */
form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

label {
  font-weight: 600;
}

input, textarea {
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid #ccc;
  font-size: 15px;
}

textarea {
  min-height: 70px;
  resize: none;
}

/* Nút thanh toán */
.checkout-btn {
  margin-top: 10px;
  padding: 12px 20px;
  background: #4f46e5;
  border: none;
  border-radius: 12px;
  color: white;
  font-size: 16px;
  cursor: pointer;
  transition: 0.25s;
}

.checkout-btn:hover {
  background: #3730a3;
}

/* Responsive */
@media (max-width: 768px) {
  .checkout-grid {
    grid-template-columns: 1fr;
  }
}
</style>
