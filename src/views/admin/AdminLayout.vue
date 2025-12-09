<template>
  <div class="admin-layout">
    <!-- Header admin -->
    <header class="admin-header d-flex justify-content-between align-items-center px-4 py-2 shadow-sm">
      <div class="logo d-flex align-items-center">
        <i class="fa-solid fa-cubes me-2"></i>
        <span>Admin Panel</span>
      </div>
      <div class="admin-user d-flex align-items-center gap-2">
        <span class="fw-bold">{{ user.name }}</span>
        <button class="btn btn-sm btn-danger" @click="logout">
          <i class="fa-solid fa-right-from-bracket"></i> Đăng xuất
        </button>
      </div>
    </header>

    <div class="admin-body d-flex">
      <!-- Sidebar -->
      <aside class="admin-sidebar bg-dark text-white p-3">
        <ul class="list-unstyled">
          <li>
            <RouterLink to="/admin/dashbroad" class="sidebar-link">
              <i class="fa-solid fa-chart-line me-2"></i> Dashboard
            </RouterLink>
          </li>
          <li>
            <RouterLink to="/admin/products" class="sidebar-link">
              <i class="fa-solid fa-box me-2"></i> Sản phẩm
            </RouterLink>
          </li>
          <li>
            <RouterLink to="/admin/categories" class="sidebar-link">
              <i class="fa-solid fa-layer-group me-2"></i> Danh mục
            </RouterLink>
          </li>
          <li>
            <RouterLink to="/admin/customers" class="sidebar-link">
              <i class="fa-solid fa-users me-2"></i> Khách hàng
            </RouterLink>
          </li>
        </ul>
      </aside>

      <!-- Nội dung trang con -->
      <main class="admin-content flex-grow-1 p-4">
        <router-view />
      </main>
    </div>

    <!-- Footer admin -->
    <footer class="admin-footer text-center py-2 shadow-sm">
      © 2025 MyStore Admin Panel
    </footer>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const user = ref(JSON.parse(localStorage.getItem("user")) || { name: "Admin" });

// logout
const logout = () => {
  localStorage.removeItem("user");
  router.push("/");
};
</script>

<style scoped>
.admin-header {
  background: #1f2937;
  color: white;
}

.admin-header .logo {
  font-size: 1.3rem;
  font-weight: 700;
}

.admin-body {
  display: flex;
  min-height: calc(100vh - 120px); /* trừ header + footer */
}

.admin-sidebar {
  width: 220px;
  background: #111827;
  min-height: 100%;
  border-right: 1px solid #333;
}

.sidebar-link {
  display: block;
  color: #e5e7eb;
  padding: 10px 8px;
  margin-bottom: 4px;
  border-radius: 6px;
  transition: 0.2s;
  text-decoration: none;
}

.sidebar-link:hover {
  background: #2563eb;
  color: #fff;
}

.admin-content {
  background: #f9fafb;
  min-height: 100%;
}

.admin-footer {
  background: #1f2937;
  color: white;
  font-size: 0.9rem;
}
</style>
