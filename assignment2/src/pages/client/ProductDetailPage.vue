<template>
  <div>
    <div class="container my-5">
      <div class="row g-5">
        <!-- Cột ảnh sản phẩm -->
        <div class="col-md-6">
          <img :src="mainImage" class="img-fluid rounded mb-4 product-detail-img" :alt="product?.name">
          <div class="row g-2">
            <div class="col-3" v-for="(img, index) in productImages" :key="index">
              <img :src="img" class="img-fluid rounded product-thumb product-thumb-img" :class="{ active: mainImage === img }" @click="mainImage = img">
            </div>
          </div>
        </div>

        <!-- Cột thông tin sản phẩm -->
        <div class="col-md-6" v-if="product">
          <h2 class="fw-bold">{{ product.name }}</h2>
          <p class="text-muted">{{ product.category }}</p>
          <h3 class="fw-bold my-3">{{ formatPrice(product.price) }}</h3>
          <p>{{ product.description }}</p>

          <!-- Chọn size -->
          <div class="mb-4">
            <h6 class="fw-bold">Chọn Size</h6>
            <div class="d-flex flex-wrap gap-2">
              <button v-for="size in sizes" :key="size" class="btn btn-outline-dark px-3 py-2" @click="selectedSize = size" :class="{ 'btn-dark text-white': selectedSize === size }">{{ size }}</button>
            </div>
          </div>

          <!-- Nút hành động -->
          <div class="d-grid gap-2">
            <button class="btn btn-dark btn-lg rounded-pill" @click="handleAddToCart">Thêm vào giỏ hàng</button>
            <button class="btn btn-outline-dark btn-lg rounded-pill">Yêu thích <i class="far fa-heart"></i></button>
          </div>

          <!-- Accordion -->
          <div class="accordion mt-5" id="productAccordion">
            <div class="accordion-item border-0 border-bottom">
              <h2 class="accordion-header">
                <button class="accordion-button collapsed fw-bold bg-transparent shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo">
                  Chi tiết & Chất liệu
                </button>
              </h2>
              <div id="collapseTwo" class="accordion-collapse collapse" data-bs-parent="#productAccordion">
                <div class="accordion-body">
                  <ul class="list-unstyled">
                    <li>Màu sắc hiển thị: Trắng/Trắng</li>
                    <li>Phong cách: DD8959-100</li>
                    <li>Chất liệu: Da cao cấp, đế cao su bền bỉ.</li>
                  </ul>
                </div>
              </div>
            </div>
            <div class="accordion-item border-0 border-bottom">
              <h2 class="accordion-header">
                <button class="accordion-button collapsed fw-bold bg-transparent shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree">
                  Vận chuyển & Đổi trả
                </button>
              </h2>
              <div id="collapseThree" class="accordion-collapse collapse" data-bs-parent="#productAccordion">
                <div class="accordion-body">
                  <p>Miễn phí vận chuyển cho đơn hàng trên 5.000.000₫.</p>
                  <p>Đổi trả miễn phí trong vòng 30 ngày.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="col-md-6">
          <p>Không tìm thấy sản phẩm.</p>
        </div>
      </div>
    </div>

    <!-- Sản phẩm gợi ý -->
    <div class="container my-5">
      <h3 class="fw-bold mb-4">Có thể bạn sẽ thích</h3>
      <div class="d-flex flex-nowrap overflow-x-auto gap-3 pb-3 no-scrollbar">
        <div v-for="suggest in suggestedProducts" :key="suggest.id" class="flex-shrink-0" style="width: 250px;">
          <div class="card border-0 shadow-sm p-3 h-100">
            <router-link :to="`/product/${suggest.id}`">
              <img :src="suggest.image" class="card-img-top card-img-fixed" :alt="suggest.name">
            </router-link>
            <router-link :to="`/product/${suggest.id}`" class="text-decoration-none text-dark">
              <h6 class="fw-bold mt-2">{{ suggest.name }}</h6>
            </router-link>
            <p class="small text-muted mb-0">{{ suggest.category }}</p>
            <p class="fw-bold">{{ formatPrice(suggest.price) }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { products } from '@/data/products'
import { useCart } from '@/composables/useCart'

const quantity = ref(1);
const route = useRoute()
const { addToCart } = useCart()

const handleAddToCart = () => {
  addToCart({ ...product.value, size: selectedSize.value, color: 'Trắng' }, quantity.value)
  alert('Đã thêm vào giỏ hàng!')
}
// Tìm sản phẩm theo id
const product = computed(() => products.find(p => p.id === parseInt(route.params.id)))

// Ảnh chính
const mainImage = ref('')

// Danh sách ảnh phụ (giả lập)
const productImages = computed(() => {
  if (!product.value) return []
  // Tạo mảng ảnh mẫu (có thể thay bằng ảnh thật nếu có)
  return [
    product.value.image,
    'https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/623b57f0-3edf-42e1-b23f-9e0711f2023c/NIKE+DUNK+LOW+RETRO.png',
    product.value.image,
    'https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/623b57f0-3edf-42e1-b23f-9e0711f2023c/NIKE+DUNK+LOW+RETRO.png'
  ]
})

// Cập nhật mainImage khi product thay đổi
onMounted(() => {
  if (product.value) mainImage.value = product.value.image
})

// Size mẫu
const sizes = ['36', '37', '38', '39', '40']
const selectedSize = ref('38')

// Sản phẩm gợi ý (loại trừ sản phẩm hiện tại)
const suggestedProducts = computed(() => {
  if (!product.value) return []
  return products.filter(p => p.id !== product.value.id).slice(0, 6)
})

// Format giá
const formatPrice = (price) => price.toLocaleString() + '₫'
</script>

<style scoped>
/* Giữ nguyên CSS từ file gốc */
body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f9f9f9; }

.product-detail-img {
  height: 500px;
  width: 100%;
  object-fit: contain;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
}

.btn-outline-dark:hover { background-color: #000; color: #fff; }
.product-thumb { cursor: pointer; opacity: 0.6; transition: 0.3s; }
.product-thumb:hover, .product-thumb.active { opacity: 1; border: 2px solid #000; }
.product-thumb-img {
  height: 80px;
  object-fit: contain;
  width: 100%;
  border-radius: 4px;
  background-color: #fff;
}

.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

.card-img-fixed {
  height: 250px;
  object-fit: contain;
  width: 100%;
  padding: 10px;
  background-color: white;
}

/* Điều chỉnh active cho size */
.btn-dark.text-white {
  background-color: #000;
  color: #fff !important;
  border-color: #000;
}
</style>