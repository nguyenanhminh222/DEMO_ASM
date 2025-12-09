<template>
  <div id="bannerCarousel" class="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="3000">
    <div class="carousel-inner">
      <div class="carousel-item active">
        <div class="banner-slide" style="background-image: url('https://picsum.photos/1200/400?random=1');">
          <div class="overlay-text">
            <h2>Summer Collection</h2>
            <p>Discover the latest trends</p>
            <button class="btn btn-primary">Shop Now</button>
          </div>
        </div>
      </div>
      <div class="carousel-item">
        <div class="banner-slide" style="background-image: url('https://picsum.photos/1200/400?random=2');">
          <div class="overlay-text">
            <h2>New Arrivals</h2>
            <p>Check out our fresh products</p>
            <button class="btn btn-primary">Shop Now</button>
          </div>
        </div>
      </div>
      <div class="carousel-item">
        <div class="banner-slide" style="background-image: url('https://picsum.photos/1200/400?random=3');">
          <div class="overlay-text">
            <h2>Exclusive Deals</h2>
            <p>Don't miss our offers</p>
            <button class="btn btn-primary">Shop Now</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Nút điều hướng -->
    <button class="carousel-control-prev" type="button" data-bs-target="#bannerCarousel" data-bs-slide="prev">
      <span class="carousel-control-prev-icon"></span>
      <span class="visually-hidden">Trước</span>
    </button>
    <button class="carousel-control-next" type="button" data-bs-target="#bannerCarousel" data-bs-slide="next">
      <span class="carousel-control-next-icon"></span>
      <span class="visually-hidden">Sau</span>
    </button>
  </div>
</template>

<style scoped>
.carousel {
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 8px 20px rgba(0,0,0,0.2);
}

.banner-slide {
  height: 450px;
  background-size: cover;
  background-position: center;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.overlay-text {
  background: rgba(0, 0, 0, 0.4);
  padding: 20px 40px;
  border-radius: 12px;
  text-align: center;
  color: #fff;
}

.overlay-text h2 {
  font-size: 2rem;
  margin-bottom: 10px;
}

.overlay-text p {
  font-size: 1rem;
  margin-bottom: 15px;
}

.overlay-text .btn {
  font-weight: bold;
  padding: 8px 20px;
  border-radius: 25px;
  transition: transform 0.2s;
}

.overlay-text .btn:hover {
  transform: scale(1.05);
}

/* Nút điều hướng nhỏ, tinh tế */
.carousel-control-prev-icon,
.carousel-control-next-icon {
  background-color: rgba(0,0,0,0.4);
  border-radius: 50%;
  padding: 12px;
}
</style>
