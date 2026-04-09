<template>
  <div class="container my-5">
    <div class="row">
      <!-- Bộ lọc (Sidebar) -->
      <div class="col-md-3 mb-4">
        <div class="filter-box sticky-top" style="top: 90px;">
          <h5 class="fw-bold mb-3">Bộ Lọc</h5>
          
          <!-- Danh mục -->
          <div class="mb-3">
            <label class="fw-bold mb-2">Danh mục</label>
            <div v-for="cat in categories" :key="cat" class="form-check">
              <input 
                type="checkbox" 
                class="form-check-input" 
                :value="cat" 
                v-model="selectedCategories"
                :id="'cat-'+cat"
              >
              <label :for="'cat-'+cat" class="form-check-label">{{ cat }}</label>
            </div>
          </div>

          <!-- Giới tính -->
          <div class="mb-3">
            <label class="fw-bold mb-2">Giới tính</label>
            <div v-for="gender in genders" :key="gender" class="form-check">
              <input 
                type="checkbox" 
                class="form-check-input" 
                :value="gender" 
                v-model="selectedGenders"
                :id="'gender-'+gender"
              >
              <label :for="'gender-'+gender" class="form-check-label">{{ gender }}</label>
            </div>
          </div>

          <button class="btn btn-dark w-100 rounded-pill" @click="applyFilters">
            Áp dụng
          </button>
        </div>
      </div>

      <!-- Danh sách sản phẩm -->
      <div class="col-md-9">
        <h2 class="fw-bold mb-4">Tất Cả Sản Phẩm</h2>
        <div class="row g-4">
          <div 
            v-for="product in filteredProducts" 
            :key="product.id" 
            class="col-md-4 col-6"
          >
            <div class="card border-0 product-card h-100">
              <router-link :to="`/product/${product.id}`">
                <img 
                  :src="product.image" 
                  class="card-img-top card-img-fixed" 
                  :alt="product.name"
                  @error="handleImageError"
                >
              </router-link>
              <div class="card-body">
                <router-link :to="`/product/${product.id}`" class="text-decoration-none text-dark">
                  <h6 class="fw-bold">{{ product.name }}</h6>
                </router-link>
                <p class="text-muted small">{{ product.category }}</p>
                <div class="d-flex justify-content-between align-items-center">
                  <span class="fw-bold">{{ formatPrice(product.price) }}</span>
                  <button 
                    class="btn btn-sm btn-dark rounded-circle" 
                    @click="addToCart(product)"
                    title="Thêm vào giỏ"
                  >
                    <i class="fas fa-plus"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Phân trang (tĩnh) -->
        <nav class="mt-5">
          <ul class="pagination justify-content-center">
            <li class="page-item active"><a class="page-link bg-dark border-dark" href="#">1</a></li>
            <li class="page-item"><a class="page-link text-dark" href="#">2</a></li>
            <li class="page-item"><a class="page-link text-dark" href="#">3</a></li>
            <li class="page-item"><a class="page-link text-dark" href="#"><i class="fas fa-chevron-right"></i></a></li>
          </ul>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { products } from '@/data/products'
import { useCart } from '@/composables/useCart'

const route = useRoute()
const { addToCart } = useCart()

// Dữ liệu lọc
const categories = ['Giày Lifestyle', 'Chạy bộ (Running)', 'Bóng rổ (Jordan)', 'Gym & Tập luyện']
const genders = ['Nam', 'Nữ', 'Unisex']

const selectedCategories = ref([])
const selectedGenders = ref([])
const searchKeyword = ref('')

// Lấy từ khóa tìm kiếm từ URL (nếu có)
onMounted(() => {
  if (route.query.search) {
    searchKeyword.value = route.query.search.toLowerCase()
  }
})

// Lọc sản phẩm
const filteredProducts = computed(() => {
  return products.filter(product => {
    // Lọc theo từ khóa tìm kiếm
    if (searchKeyword.value && !product.name.toLowerCase().includes(searchKeyword.value)) {
      return false
    }
    
    // Lọc theo danh mục (nếu có chọn)
    if (selectedCategories.value.length > 0) {
      // Giả sử product.category có thể map với categories
      const productCat = product.category
      if (!selectedCategories.value.some(cat => productCat.includes(cat))) {
        return false
      }
    }
    
    // Lọc theo giới tính (dữ liệu mẫu chưa có gender, tạm thời bỏ qua)
    // if (selectedGenders.value.length > 0 && !selectedGenders.value.includes(product.gender)) {
    //   return false
    // }
    
    return true
  })
})

// Format giá
const formatPrice = (price) => {
  return price.toLocaleString() + '₫'
}

// Xử lý ảnh lỗi
const handleImageError = (e) => {
  e.target.src = 'https://placehold.co/300x300?text=No+Image'
}

// Áp dụng bộ lọc (chỉ cần v-model là đủ, nhưng có thể thêm logic nếu cần)
const applyFilters = () => {
  // Computed sẽ tự động cập nhật
  console.log('Filters applied', selectedCategories.value, selectedGenders.value)
}
</script>

<style scoped>
/* Giữ nguyên CSS từ file gốc, bổ sung thêm */
body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f9f9f9; }
.product-card { transition: 0.3s; background: white; }
.product-card:hover { transform: translateY(-5px); box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
.filter-box { background: white; padding: 20px; border-radius: 8px; }

/* Fix khung ảnh */
.card-img-fixed {
  height: 250px;
  object-fit: contain;
  width: 100%;
  padding: 15px;
  background-color: #fff;
}

/* Pagination */
.pagination .page-link {
  color: #333;
}
.pagination .active .page-link {
  background-color: #000;
  border-color: #000;
  color: white;
}
</style>