<template>
  <div class="container my-5">
    <h2 class="fw-bold mb-4">Giỏ Hàng Của Bạn</h2>

    <div v-if="cart.length === 0" class="text-center py-5">
      <i class="fas fa-shopping-cart fa-4x text-muted mb-3"></i>
      <p>Giỏ hàng của bạn đang trống.</p>
      <router-link to="/san-pham" class="btn btn-dark rounded-pill px-5">Tiếp tục mua sắm</router-link>
    </div>

    <div v-else class="row g-5">
      <div class="col-lg-8">
        <!-- Danh sách sản phẩm trong giỏ -->
        <div v-for="item in cart" :key="item.id" class="card border-0 shadow-sm mb-3">
          <div class="card-body">
            <div class="d-flex align-items-center">
              <img :src="item.image" class="cart-item-img me-3" :alt="item.name">
              <div class="flex-grow-1">
                <div class="d-flex justify-content-between mb-1">
                  <h5 class="fw-bold mb-0">{{ item.name }}</h5>
                  <h5 class="fw-bold mb-0">{{ formatPrice(item.price) }}</h5>
                </div>
                <p class="text-muted small mb-2">Size: {{ item.size || '38' }} | Màu: {{ item.color || 'Đen/Trắng' }}</p>

                <div class="d-flex justify-content-between align-items-center mt-3">
                  <div class="d-flex align-items-center bg-light rounded px-2">
                    <button class="btn btn-sm" @click="decreaseQuantity(item)"><i class="fas fa-minus small"></i></button>
                    <input type="text" class="quantity-input" :value="item.quantity" readonly>
                    <button class="btn btn-sm" @click="increaseQuantity(item)"><i class="fas fa-plus small"></i></button>
                  </div>

                  <button class="btn btn-link text-danger text-decoration-none p-0" @click="removeItem(item.id)">
                    <i class="far fa-trash-alt me-1"></i> Xoá
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-lg-4">
        <div class="summary-card">
          <h4 class="fw-bold mb-4">Tổng Đơn Hàng</h4>

          <div class="d-flex justify-content-between mb-3">
            <span class="text-muted">Tạm tính</span>
            <span class="fw-bold">{{ formatPrice(subtotal) }}</span>
          </div>
          <div class="d-flex justify-content-between mb-3">
            <span class="text-muted">Giảm giá</span>
            <span class="fw-bold text-success">-0₫</span>
          </div>
          <div class="d-flex justify-content-between mb-4 border-bottom pb-3">
            <span class="text-muted">Phí vận chuyển</span>
            <span class="fw-bold text-success">Miễn phí</span>
          </div>

          <div class="d-flex justify-content-between mb-4">
            <span class="fw-bold fs-5">Tổng cộng</span>
            <span class="fw-bold fs-5">{{ formatPrice(total) }}</span>
          </div>

          <router-link to="/checkout" class="btn btn-dark w-100 py-3 rounded-pill fw-bold mb-3">Thanh Toán</router-link>

          <div class="input-group">
            <input type="text" class="form-control rounded-start-pill ps-3" placeholder="Mã giảm giá">
            <button class="btn btn-outline-dark rounded-end-pill px-4">Áp dụng</button>
          </div>

          <div class="mt-4 text-center">
            <span class="text-muted small"><i class="fas fa-lock me-1"></i> Thanh toán bảo mật</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useCart } from '@/composables/useCart'

const { cart, removeFromCart, updateQuantity, totalPrice } = useCart()

// Tính tạm tính
const subtotal = computed(() => totalPrice())

// Tổng cộng (tạm thời bằng subtotal)
const total = computed(() => subtotal.value)

// Format giá
const formatPrice = (price) => {
  return price.toLocaleString() + '₫'
}

// Tăng số lượng
const increaseQuantity = (item) => {
  updateQuantity(item.id, item.quantity + 1)
}

// Giảm số lượng
const decreaseQuantity = (item) => {
  updateQuantity(item.id, item.quantity - 1)
}

// Xóa item
const removeItem = (id) => {
  removeFromCart(id)
}
</script>

<style scoped>
body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f9f9f9; }

.cart-item-img {
  width: 120px;
  height: 120px;
  object-fit: contain;
  background-color: #fff;
  border-radius: 8px;
  border: 1px solid #eee;
}

.quantity-input {
  width: 50px;
  text-align: center;
  border: none;
  background: transparent;
  font-weight: bold;
}

.btn-quantity {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #ddd;
  background: white;
  transition: 0.2s;
}
.btn-quantity:hover { background: #f0f0f0; }

.summary-card {
  background: white;
  padding: 25px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  position: sticky;
  top: 20px;
}
</style>