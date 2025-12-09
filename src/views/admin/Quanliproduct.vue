<template>
  <div class="quanli-product">
    <h1 class="mb-4">Quản lý sản phẩm</h1>

    <!-- Form thêm / sửa sản phẩm -->
    <div class="card mb-4 p-3">
      <h3>{{ editIndex === null ? "Thêm sản phẩm" : "Sửa sản phẩm" }}</h3>
      <div class="mb-2">
        <input v-model="form.name" type="text" placeholder="Tên sản phẩm" class="form-control" />
      </div>
      <div class="mb-2">
        <input v-model="form.price" type="number" placeholder="Giá sản phẩm" class="form-control" />
      </div>
      <div class="mb-2">
        <input v-model="form.category" type="text" placeholder="Danh mục" class="form-control" />
      </div>
      <div class="mb-2">
        <input v-model="form.image" type="text" placeholder="URL hình ảnh" class="form-control" />
      </div>
      <button class="btn btn-primary me-2" @click="saveProduct">
        {{ editIndex === null ? "Thêm" : "Cập nhật" }}
      </button>
      <button class="btn btn-secondary" v-if="editIndex !== null" @click="cancelEdit">Hủy</button>
    </div>

    <!-- Bảng danh sách sản phẩm -->
    <table class="table table-striped">
      <thead>
        <tr>
          <th>ID</th>
          <th>Hình ảnh</th>
          <th>Tên</th>
          <th>Giá</th>
          <th>Danh mục</th>
          <th>Hành động</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(p, index) in products" :key="p.id">
          <td>{{ p.id }}</td>
          <td><img :src="p.image" alt="" width="60" /></td>
          <td>{{ p.name }}</td>
          <td>{{ p.price.toLocaleString() }} đ</td>
          <td>{{ p.category }}</td>
          <td>
            <button class="btn btn-sm btn-warning me-2" @click="editProduct(index)">Sửa</button>
            <button class="btn btn-sm btn-danger" @click="deleteProduct(index)">Xóa</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";

// Dữ liệu demo
const products = ref([
  { id: 1, name: "Áo thun", price: 200000, category: "Áo", image: "https://via.placeholder.com/80" },
  { id: 2, name: "Quần jeans", price: 350000, category: "Quần", image: "https://via.placeholder.com/80" },
  { id: 3, name: "Giày sneaker", price: 500000, category: "Giày", image: "https://via.placeholder.com/80" },
]);

const form = reactive({
  name: "",
  price: 0,
  category: "",
  image: "",
});

const editIndex = ref(null);

// Thêm hoặc cập nhật sản phẩm
const saveProduct = () => {
  if (!form.name || !form.price || !form.category || !form.image) {
    alert("Vui lòng nhập đầy đủ thông tin");
    return;
  }

  if (editIndex.value === null) {
    // Thêm mới
    const newId = products.value.length ? Math.max(...products.value.map(p => p.id)) + 1 : 1;
    products.value.push({ id: newId, ...form });
  } else {
    // Cập nhật
    products.value[editIndex.value] = { ...products.value[editIndex.value], ...form };
  }

  // Reset form
  form.name = "";
  form.price = 0;
  form.category = "";
  form.image = "";
  editIndex.value = null;
};

// Chỉnh sửa sản phẩm
const editProduct = (index) => {
  editIndex.value = index;
  Object.assign(form, products.value[index]);
};

// Hủy chỉnh sửa
const cancelEdit = () => {
  form.name = "";
  form.price = 0;
  form.category = "";
  form.image = "";
  editIndex.value = null;
};

// Xóa sản phẩm
const deleteProduct = (index) => {
  if (confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
    products.value.splice(index, 1);
  }
};
</script>

<style scoped>
.quanli-product img {
  border-radius: 6px;
  object-fit: cover;
}
.card {
  background: #f3f4f6;
  border-radius: 8px;
}
</style>
