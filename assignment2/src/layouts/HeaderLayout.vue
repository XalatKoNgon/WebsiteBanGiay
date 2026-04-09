<template>
  <div>
    <!-- Overlay -->
    <div class="sidebar-overlay" :class="{ show: isSidebarOpen }" @click="toggleSidebar"></div>

    <!-- Sidebar -->
    <aside id="adminSidebar" class="admin-sidebar" :class="{ show: isSidebarOpen }">
      <div class="d-flex justify-content-between align-items-center mb-4 ps-2">
        <router-link to="/dashboard" class="d-flex align-items-center text-decoration-none text-dark">
          <i class="fas fa-check fs-3 me-2"></i>
          <span class="fw-black fs-4" style="font-family: 'Arial Black', sans-serif; letter-spacing: -1px;">NIKE ADMIN</span>
        </router-link>
        <button class="btn btn-sm btn-light d-md-none" @click="toggleSidebar">
          <i class="fas fa-times"></i>
        </button>
      </div>

      <div class="nav-title">Tổng quan</div>
      <nav class="nav flex-column mb-3">
        <router-link to="/dashboard" class="nav-link" active-class="active">
          <i class="fas fa-th-large"></i> Dashboard
        </router-link>
      </nav>

      <div class="nav-title">Quản lý cửa hàng</div>
      <nav class="nav flex-column mb-3">
        <router-link to="/products" class="nav-link" active-class="active">
          <i class="fas fa-box"></i> Sản phẩm
        </router-link>
        <router-link to="/orders" class="nav-link" active-class="active">
          <i class="fas fa-receipt"></i> Hoá đơn
        </router-link>
        <router-link to="/pos" class="nav-link" active-class="active">
          <i class="fas fa-cash-register"></i> Bán hàng
        </router-link>
      </nav>

      <div class="nav-title">Người dùng</div>
      <nav class="nav flex-column mb-3">
        <router-link to="/customers" class="nav-link" active-class="active">
          <i class="fas fa-users"></i> Khách hàng
        </router-link>
        <router-link to="/employees" class="nav-link" active-class="active">
          <i class="fas fa-user-tie"></i> Nhân viên
        </router-link>
      </nav>

      <div class="mt-auto pt-4">
        <router-link to="/" class="nav-link text-danger fw-bold">
          <i class="fas fa-sign-out-alt"></i> Thoát
        </router-link>
      </div>
    </aside>

    <!-- Nội dung chính -->
    <div class="main-content-wrapper" :style="{ marginLeft: isDesktop ? '260px' : '0' }">
      <!-- Header -->
      <header class="sticky-top bg-white border-bottom px-3 px-md-4 py-3 d-flex justify-content-between align-items-center">
        <div class="d-flex align-items-center gap-3">
          <button class="btn btn-light border d-md-none rounded-circle" @click="toggleSidebar">
            <i class="fas fa-bars"></i>
          </button>
          <h4 class="fw-bold mb-0 fs-5 fs-md-4 text-truncate" style="max-width: 200px;">
            {{ title }}
          </h4>
        </div>

        <div class="d-flex align-items-center gap-3">
          <!-- Search -->
          <div class="d-none d-md-block">
            <div class="input-group">
              <span class="input-group-text bg-light border-0 rounded-start-pill ps-3">
                <i class="fas fa-search text-muted"></i>
              </span>
              <input type="text" class="form-control bg-light border-0 rounded-end-pill" placeholder="Tìm kiếm nhanh..." style="width: 200px;">
            </div>
          </div>

          <div class="d-flex align-items-center gap-2 border-start ps-3 admin-user-info">
            <div class="text-end d-none d-md-block">
              <div class="fw-bold small">Admin User</div>
              <div class="text-muted small" style="font-size: 11px;">Quản lý</div>
            </div>
            <img src="https://ui-avatars.com/api/?name=Admin&background=000&color=fff" class="rounded-circle" width="40" height="40">
          </div>
          <img src="https://ui-avatars.com/api/?name=Admin&background=000&color=fff" class="rounded-circle d-md-none" width="35" height="35">
        </div>
      </header>

      <!-- Slot để nhận nội dung trang (thay vì router-view) -->
      <router-view />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// Nhận title từ props (có thể truyền từ App.vue)
defineProps({
  title: {
    type: String,
    default: 'Quản Trị'
  }
})

const isSidebarOpen = ref(false)
const isDesktop = ref(window.innerWidth >= 768)

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value
}

const handleResize = () => {
  isDesktop.value = window.innerWidth >= 768
  if (isDesktop.value) {
    isSidebarOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
/* Giữ nguyên CSS */
.nav-title {
  font-size: 12px;
  text-transform: uppercase;
  color: #757575;
  font-weight: 700;
  margin-bottom: 15px;
  margin-top: 20px;
  padding-left: 10px;
}
.admin-sidebar .nav-link {
  color: #111;
  padding: 10px 15px;
  border-radius: 30px;
  font-weight: 500;
  transition: all 0.2s ease;
  margin-bottom: 5px;
  display: flex;
  align-items: center;
}
.admin-sidebar .nav-link:hover {
  background-color: #f0f0f0;
  transform: translateX(5px);
}
.admin-sidebar .nav-link.active {
  background-color: #000;
  color: #fff;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}
.admin-sidebar .nav-link i {
  width: 25px;
  text-align: center;
  margin-right: 10px;
}
.admin-sidebar {
  width: 260px;
  position: fixed;
  height: 100vh;
  background: white;
  border-right: 1px solid #e5e5e5;
  padding: 30px 20px;
  overflow-y: auto;
  top: 0;
  left: 0;
  z-index: 1050;
  transition: transform 0.3s ease-in-out;
}
.sidebar-overlay {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.5);
  z-index: 1040;
  display: none;
}
.sidebar-overlay.show {
  display: block;
}
@media (max-width: 768px) {
  .admin-sidebar {
    transform: translateX(-100%);
    box-shadow: 0 0 15px rgba(0,0,0,0.2);
  }
  .admin-sidebar.show {
    transform: translateX(0);
  }
  .admin-user-info {
    display: none !important;
  }
}
</style>