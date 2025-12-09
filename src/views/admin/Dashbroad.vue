<template>
  <div class="dashboard">
    <h1 class="mb-4">Dashboard Admin</h1>
      <!--TK:admin@admin.com      MK:admin123-->
    <!-- Tổng quan số liệu -->
    <div class="stats d-flex flex-wrap gap-4 mb-5">
      <div class="stat-card">
        <h3>{{ products.length }}</h3>
        <p>Sản phẩm</p>
        <i class="fa-solid fa-box"></i>
      </div>
      <div class="stat-card">
        <h3>{{ categories.length }}</h3>
        <p>Danh mục</p>
        <i class="fa-solid fa-layer-group"></i>
      </div>
      <div class="stat-card">
        <h3>{{ customers.length }}</h3>
        <p>Khách hàng</p>
        <i class="fa-solid fa-users"></i>
      </div>
      <div class="stat-card">
        <h3>{{ orders.length }}</h3>
        <p>Đơn hàng</p>
        <i class="fa-solid fa-file-invoice-dollar"></i>
      </div>
    </div>

    <!-- Bảng đơn hàng mới -->
    <div class="orders-table">
      <h2 class="mb-3">Đơn hàng gần đây</h2>
      <table class="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Khách hàng</th>
            <th>Sản phẩm</th>
            <th>Tổng tiền</th>
            <th>Trạng thái</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="order in orders" :key="order.id">
            <td>{{ order.id }}</td>
            <td>{{ order.customer }}</td>
            <td>{{ order.product }}</td>
            <td>{{ order.total.toLocaleString() }} đ</td>
            <td>{{ order.status }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

// Dữ liệu demo
const products = ref([
  { id: 1, name: "Áo thun" },
  { id: 2, name: "Quần jeans" },
  { id: 3, name: "Giày sneaker" },
]);

const categories = ref([
  { id: 1, name: "Áo" },
  { id: 2, name: "Quần" },
]);

const customers = ref([
  { id: 1, name: "Nguyen Van A" },
  { id: 2, name: "Tran Thi B" },
  { id: 3, name: "Le Van C" },
]);

const orders = ref([
  { id: 101, customer: "Nguyen Van A", product: "Áo thun", total: 200000, status: "Đang xử lý" },
  { id: 102, customer: "Tran Thi B", product: "Quần jeans", total: 350000, status: "Hoàn thành" },
  { id: 103, customer: "Le Van C", product: "Giày sneaker", total: 500000, status: "Đang vận chuyển" },
]);
</script>

<style scoped>
.dashboard {
  background: #f9fafb;
  min-height: 100%;
}

h1 {
  color: #111827;
}

.stats {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.stat-card {
  background: #fff;
  padding: 20px;
  flex: 1 1 200px;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  text-align: center;
  position: relative;
}

.stat-card i {
  position: absolute;
  top: 10px;
  right: 10px;
  font-size: 1.5rem;
  color: #3b82f6;
}

.stat-card h3 {
  font-size: 2rem;
  margin-bottom: 5px;
}

.stat-card p {
  color: #6b7280;
  font-weight: 500;
}

.orders-table table {
  width: 100%;
  border-collapse: collapse;
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
}

.orders-table th, .orders-table td {
  padding: 12px 15px;
  border-bottom: 1px solid #e5e7eb;
}

.orders-table th {
  background: #2563eb;
  color: #fff;
  text-align: left;
}

.orders-table tr:hover {
  background: #f3f4f6;
}
</style>
