<script setup>
import { ref } from "vue";
import { useRouter, RouterLink } from "vue-router";

const router = useRouter();
const user = ref(JSON.parse(localStorage.getItem("user")) || null);

const email = ref("");
const password = ref("");
const loginError = ref("");
const showLogin = ref(false);

// login demo
const handleLogin = () => {
  if (!email.value || !password.value) {
    loginError.value = "Vui lòng nhập đầy đủ thông tin!";
    return;
  }

  let role = "user";
  if (email.value === "admin@admin.com" && password.value === "admin123") {
    role = "admin";
  }

  const fakeUser = {
    name: role === "admin" ? "Admin" : "User Demo",
    email: email.value,
    role: role
  };

  user.value = fakeUser;
  localStorage.setItem("user", JSON.stringify(fakeUser));

  showLogin.value = false;
  loginError.value = "";
  email.value = "";
  password.value = "";

  if (role === "admin") router.push("/admin/dashbroad");
  else router.push("/");
};

// logout
const logout = () => {
  localStorage.removeItem("user");
  user.value = null;
  router.push("/");
};
</script>

<template>
  <header class="header shadow-sm">
    <div class="container-fluid d-flex align-items-center justify-content-between py-2">

      <!-- Logo -->
      <RouterLink to="/" class="logo d-flex align-items-center">
        <i class="fa-solid fa-shop me-2"></i>
        <span>MyStore</span>
      </RouterLink>

      <!-- Icons -->
      <div class="header-icons d-flex align-items-center gap-3">

        <!-- Icon sản phẩm -->
        <RouterLink to="/product" class="icon-btn" title="Sản phẩm">
          <i class="fa-solid fa-box"></i>
        </RouterLink>

        <!-- Giỏ hàng -->
        <RouterLink to="/cart" class="icon-btn" title="Giỏ hàng">
          <i class="fa-solid fa-cart-shopping"></i>
        </RouterLink>

        <!-- User -->
        <div class="dropdown">
          <button class="icon-btn user-btn" data-bs-toggle="dropdown">
            <i class="fa-solid fa-user"></i>
          </button>
          <ul class="dropdown-menu dropdown-menu-end user-dropdown">
            <!-- Nếu chưa login -->
            <li v-if="!user">
              <button class="dropdown-item" @click="showLogin = true">Đăng nhập</button>
            </li>

            <!-- Nếu đã login -->
            <template v-else>
              <li class="px-3 py-2 text-dark fw-bold">👋 Xin chào, {{ user.name }}</li>
              <li v-if="user.role !== 'admin'">
                <RouterLink class="dropdown-item" to="/profile">Tài khoản</RouterLink>
              </li>
              <li v-if="user.role !== 'admin'">
                <RouterLink class="dropdown-item" to="/orders">Đơn hàng</RouterLink>
              </li>
              <li><button class="dropdown-item text-danger" @click="logout">Đăng xuất</button></li>
            </template>
          </ul>
        </div>

      </div>
    </div>

    <!-- MODAL LOGIN -->
    <div v-if="showLogin" class="modal-overlay" @click.self="showLogin = false">
      <div class="modal-box">
        <h4 class="mb-3">Đăng nhập</h4>
        <div class="mb-2">
          <label>Email</label>
          <input v-model="email" type="email" class="form-control" placeholder="Nhập email" />
        </div>
        <div class="mb-2">
          <label>Mật khẩu</label>
          <input v-model="password" type="password" class="form-control" placeholder="Nhập mật khẩu" />
        </div>
        <p v-if="loginError" class="text-danger small">{{ loginError }}</p>
        <button class="btn btn-primary w-100 mt-2" @click="handleLogin">Đăng nhập</button>
        <button class="btn btn-secondary w-100 mt-2" @click="showLogin = false">Đóng</button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  background: #fff;
  border-bottom: 1px solid #eee;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.logo {
  font-size: 1.4rem;
  font-weight: 700;
  color: #111;
  text-decoration: none;
}
.logo i { color: #0d6efd; }

.icon-btn {
  font-size: 1.3rem;
  color: #333;
  cursor: pointer;
  transition: 0.2s;
}
.icon-btn:hover { color: #0d6efd; }

.user-dropdown { min-width: 180px; }

/* Modal login */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
}
.modal-box {
  width: 350px;
  background: white;
  padding: 20px;
  border-radius: 12px;
  animation: popup 0.25s ease;
}
@keyframes popup { from { transform: scale(0.8); opacity: 0; } to { transform: scale(1); opacity: 1; } }
</style>
