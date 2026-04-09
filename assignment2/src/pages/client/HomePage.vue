<template>
  <div>
    <!-- Hero Section -->
    <section class="hero-section" :style="{ backgroundImage: `url(${heroImage})` }">
      <div class="hero-overlay text-center px-3">
        <h1 class="display-3 fw-black text-uppercase">Just Do It</h1>
        <p class="lead mb-4">Bộ sưu tập mùa hè mới nhất.</p>
        <router-link to="/san-pham" class="btn btn-light rounded-pill px-4 py-2 fw-bold me-2">
          Mua ngay
        </router-link>
      </div>
    </section>

    <!-- Sản phẩm mới -->
    <div class="my-5">
      <div class="container text-center mb-4">
        <h3 class="fw-bold">SẢN PHẨM MỚI</h3>
      </div>

      <div class="d-flex flex-nowrap overflow-x-auto gap-3 px-4 pb-3 no-scrollbar">
        <div v-for="product in featuredProducts" :key="product.id" class="flex-shrink-0" style="width: 280px;">
          <div class="card border-0 shadow-sm p-3 h-100">
            <router-link :to="`/product/${product.id}`">
              <img :src="product.image" class="card-img-top card-img-fixed" :alt="product.name" />
            </router-link>
            <router-link :to="`/product/${product.id}`" class="text-decoration-none text-dark">
              <h5 class="fw-bold mt-2">{{ product.name }}</h5>
            </router-link>
            <p class="text-muted">{{ formatPrice(product.price) }}</p>
          </div>
        </div>
      </div>

      <div class="container text-center mt-4">
        <router-link to="/san-pham" class="btn btn-dark rounded-pill px-5">Xem tất cả sản phẩm</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { products } from '@/data/products'

const heroImage = 'https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=2000&auto=format&fit=crop'

// Lấy 5 sản phẩm đầu làm nổi bật (có thể slice)
const featuredProducts = products.slice(0, 5)

const formatPrice = (price) => price.toLocaleString() + '₫'
</script>

<style scoped>
.hero-section {
  height: 80vh;
  position: relative;
  background-size: cover;
  background-position: center;
}
.hero-overlay {
  background: rgba(0, 0, 0, 0.3);
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  display: flex; flex-direction: column; justify-content: center; align-items: center;
  color: white;
}
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
.card-img-fixed { height: 250px; object-fit: contain; width: 100%; padding: 10px; background: white; }
</style>