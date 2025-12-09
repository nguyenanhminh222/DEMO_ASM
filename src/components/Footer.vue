<template>
  <footer class="footer-modern text-light pt-5 pb-3 mt-5">
    <div class="container">
      <div class="row g-4">
        <!-- About -->
        <div class="col-md-4">
          <h5 class="mb-3">Về chúng tôi</h5>
          <p>
            Chúng tôi mang đến sản phẩm chất lượng, trải nghiệm tốt nhất cho khách hàng.
            Cam kết uy tín và hài lòng tối đa.
          </p>
        </div>

        <!-- Quick Links -->
        <div class="col-md-4">
          <h5 class="mb-3">Liên kết nhanh</h5>
          <ul class="list-unstyled footer-links">
            <li><a href="#">Trang chủ</a></li>
            <li><a href="#">Giới thiệu</a></li>
            <li><a href="#">Sản phẩm</a></li>
            <li><a href="#">Liên hệ</a></li>
          </ul>
        </div>

        <!-- Contact -->
        <div class="col-md-4">
          <h5 class="mb-3">Liên hệ</h5>
          <p><i class="bi bi-geo-alt-fill me-2"></i> 123 Đường ABC, TP. Cần Thơ</p>
          <p><i class="bi bi-telephone-fill me-2"></i> 0123 456 789</p>
          <p><i class="bi bi-envelope-fill me-2"></i> cuongdxpc10808@example.com</p>

          <div class="d-flex gap-3 mt-3">
            <a href="#" class="social-icon"><i class="bi bi-facebook"></i></a>
            <a href="#" class="social-icon"><i class="bi bi-instagram"></i></a>
            <a href="#" class="social-icon"><i class="bi bi-twitter"></i></a>
            <a href="#" class="social-icon"><i class="bi bi-youtube"></i></a>
          </div>
        </div>
      </div>

      <div class="text-center mt-5 small border-top pt-3">
        © 2025 ASM Company. All rights reserved.
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer-modern {
  background: linear-gradient(135deg, #000000, #1a1a1a);
  border-radius: 15px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.5);
  padding: 40px 0;
}

.footer-modern h5 {
  font-weight: 600;
  color: #fff;
  margin-bottom: 15px;
}

.footer-modern p {
  color: #cccccc;
  font-size: 0.95rem;
}

.footer-links li {
  margin-bottom: 8px;
}

.footer-links li a {
  color: #bfbfbf;
  text-decoration: none;
  transition: color 0.3s;
}

.footer-links li a:hover {
  color: #ffffff;
  text-decoration: underline;
}

.social-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  font-size: 1.2rem;
  transition: all 0.3s;
}

.social-icon:hover {
  background: #ffffff;
  color: #000000;
  transform: scale(1.2);
}

.border-top {
  border-color: rgba(255, 255, 255, 0.2) !important;
}
</style>
