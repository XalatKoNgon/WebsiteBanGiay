<template>
  <div>
    <!-- Header -->
    <nav class="navbar navbar-expand-lg navbar-light bg-white py-3 shadow-sm sticky-top">
      <div class="container">
        <router-link class="navbar-brand fw-black fs-3" to="/" style="font-family: 'Arial Black', sans-serif; letter-spacing: -1px;">
          <i class="fas fa-check"></i> NIKE STORE
        </router-link>

        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav mx-auto fw-bold text-uppercase gap-3">
            <li class="nav-item"><router-link class="nav-link" to="/">Trang Chủ</router-link></li>
            <li class="nav-item"><router-link class="nav-link" to="/san-pham">Sản Phẩm</router-link></li>
          </ul>

          <div class="d-flex gap-3 align-items-center">
            <!-- Form tìm kiếm -->
            <form class="d-flex" role="search" @submit.prevent="handleSearch">
              <div class="input-group">
                <input
                  type="text"
                  class="form-control form-control-sm border-end-0 rounded-start-pill"
                  v-model="searchQuery"
                  placeholder="Tìm sản phẩm..."
                  style="width: 150px;"
                />
                <button class="btn btn-outline-secondary border-start-0 rounded-end-pill bg-white" type="submit">
                  <i class="fas fa-search"></i>
                </button>
              </div>
            </form>

            <!-- Giỏ hàng -->
            <router-link to="/cart" class="text-dark position-relative ms-2">
              <i class="fas fa-shopping-bag fa-lg"></i>
              <span
                v-if="cartTotal > 0"
                class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                style="font-size: 0.6rem;"
              >
                {{ cartTotal }}
              </span>
            </router-link>

            <!-- Dropdown user -->
            <!-- Dropdown user dùng Vue (thay vì Bootstrap) -->
    <div class="dropdown" ref="dropdownRef">
      <button 
        class="btn text-dark p-0 border-0 bg-transparent" 
        @click="toggleDropdown"
        @blur="closeDropdown"
      >
        <i class="far fa-user fa-lg"></i>
      </button>
      <ul v-show="isDropdownOpen" class="dropdown-menu show" style="position: absolute; inset: 0px auto auto 0px; transform: translate(-130px, 35px);">
        <li><router-link class="dropdown-item" to="/account" @click="closeDropdown">Tài khoản của tôi</router-link></li>
        <li><hr class="dropdown-divider" /></li>
        <li><router-link class="dropdown-item fw-bold text-primary" to="/dashboard" @click="closeDropdown">Vào trang Admin</router-link></li>
      </ul>
    </div>
          </div>
        </div>
      </div>
    </nav>

    <!-- Nội dung chính -->
    <main>
      <router-view />
    </main>

    <!-- Footer -->
    <footer class="bg-dark text-white pt-5 pb-4 mt-5">
      <div class="container">
        <div class="row">
          <div class="col-md-4 mb-4">
            <h5 class="fw-bold mb-3">VỀ NIKE STORE</h5>
            <p class="small text-secondary">
              Chúng tôi cung cấp những sản phẩm thể thao chính hãng chất lượng cao, giúp bạn bứt phá mọi giới hạn.
            </p>
          </div>
          <div class="col-md-2 col-6 mb-4">
            <h6 class="fw-bold mb-3">MUA HÀNG</h6>
            <ul class="list-unstyled small text-secondary">
              <li class="mb-2"><router-link to="/san-pham" class="text-decoration-none text-secondary">Giày Nam</router-link></li>
              <li class="mb-2"><router-link to="/san-pham" class="text-decoration-none text-secondary">Giày Nữ</router-link></li>
              <li class="mb-2"><a href="#" class="text-decoration-none text-secondary">Thời trang</a></li>
            </ul>
          </div>
          <div class="col-md-2 col-6 mb-4">
            <h6 class="fw-bold mb-3">HỖ TRỢ</h6>
            <ul class="list-unstyled small text-secondary">
              <li class="mb-2"><a href="#" class="text-decoration-none text-secondary">Trạng thái đơn hàng</a></li>
              <li class="mb-2"><a href="#" class="text-decoration-none text-secondary">Đổi trả</a></li>
              <li class="mb-2"><a href="#" class="text-decoration-none text-secondary">Liên hệ</a></li>
            </ul>
          </div>
          <div class="col-md-4 mb-4">
            <h6 class="fw-bold mb-3">THEO DÕI CHÚNG TÔI</h6>
            <div class="d-flex gap-3">
              <a href="#" class="text-white"><i class="fab fa-facebook fa-lg"></i></a>
              <a href="#" class="text-white"><i class="fab fa-instagram fa-lg"></i></a>
              <a href="#" class="text-white"><i class="fab fa-youtube fa-lg"></i></a>
            </div>
          </div>
        </div>
        <hr class="border-secondary" />
        <div class="text-center small text-secondary">
          &copy; 2024 Nike Store Vietnam. All rights reserved.
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCart } from '@/composables/useCart'

const router = useRouter()
const searchQuery = ref('')
const { totalItems } = useCart()
const cartTotal = computed(() => totalItems())

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    router.push({ path: '/san-pham', query: { search: searchQuery.value.trim() } })
  }
}
const isDropdownOpen = ref(false)
const dropdownRef = ref(null)

const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value
}

const closeDropdown = () => {
  // Dùng setTimeout để tránh xung đột với router-link
  setTimeout(() => {
    isDropdownOpen.value = false
  }, 200)
}
</script>