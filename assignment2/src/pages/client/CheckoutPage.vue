<template>
  <div class="container py-5">
    <h2 class="fw-bold mb-4">Thanh toán</h2>

    <div v-if="cart.length === 0" class="text-center py-5">
      <i class="fas fa-shopping-cart fa-4x text-muted mb-3"></i>
      <p>Giỏ hàng trống, không thể thanh toán.</p>
      <router-link to="/san-pham" class="btn btn-dark rounded-pill px-5">Mua sắm ngay</router-link>
    </div>

    <div v-else class="row g-5">
      <!-- Cột thông tin giao hàng -->
      <div class="col-lg-7">
        <div class="card border-0 shadow-sm p-4">
          <h5 class="fw-bold mb-3">Thông tin giao hàng</h5>
          <form @submit.prevent="placeOrder">
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label fw-bold small">Họ và tên <span class="text-danger">*</span></label>
                <input type="text" class="form-control bg-light border-0" v-model="form.name" required>
              </div>
              <div class="col-md-6">
                <label class="form-label fw-bold small">Số điện thoại <span class="text-danger">*</span></label>
                <input type="tel" class="form-control bg-light border-0" v-model="form.phone" required>
              </div>
              <div class="col-12">
                <label class="form-label fw-bold small">Địa chỉ <span class="text-danger">*</span></label>
                <input type="text" class="form-control bg-light border-0" v-model="form.address" required>
              </div>
              <div class="col-md-6">
                <label class="form-label fw-bold small">Tỉnh/Thành phố</label>
                <select class="form-select bg-light border-0" v-model="form.city">
                  <option value="">Chọn tỉnh/thành</option>
                  <option value="Hà Nội">Hà Nội</option>
                  <option value="TP.HCM">TP.HCM</option>
                  <option value="Đà Nẵng">Đà Nẵng</option>
                </select>
              </div>
              <div class="col-md-6">
                <label class="form-label fw-bold small">Phương thức thanh toán</label>
                <select class="form-select bg-light border-0" v-model="form.payment">
                  <option value="cod">Thanh toán khi nhận hàng (COD)</option>
                  <option value="bank">Chuyển khoản ngân hàng</option>
                  <option value="momo">Ví MoMo</option>
                </select>
              </div>
              <div class="col-12">
                <label class="form-label fw-bold small">Ghi chú (tùy chọn)</label>
                <textarea class="form-control bg-light border-0" rows="2" v-model="form.note" placeholder="Ghi chú về đơn hàng, ví dụ: thời gian giao hàng..."></textarea>
              </div>
            </div>

            <div class="mt-4">
              <button type="submit" class="btn btn-dark rounded-pill w-100 py-3 fw-bold">Đặt hàng</button>
            </div>
          </form>
        </div>
      </div>

      <!-- Cột tóm tắt đơn hàng -->
      <div class="col-lg-5">
        <div class="card border-0 shadow-sm p-4 summary-card">
          <h5 class="fw-bold mb-3">Đơn hàng của bạn</h5>
          
          <div class="cart-items mb-3" style="max-height: 300px; overflow-y: auto;">
            <div v-for="item in cart" :key="item.id" class="d-flex align-items-center mb-3 pb-2 border-bottom">
              <img :src="item.image" class="cart-item-img me-3" :alt="item.name">
              <div class="flex-grow-1">
                <h6 class="fw-bold small mb-0">{{ item.name }}</h6>
                <p class="small text-muted mb-0">Số lượng: {{ item.quantity }}</p>
              </div>
              <div class="fw-bold">{{ formatPrice(item.price * item.quantity) }}</div>
            </div>
          </div>

          <div class="d-flex justify-content-between mb-2">
            <span class="text-muted">Tạm tính</span>
            <span class="fw-bold">{{ formatPrice(subTotal) }}</span>
          </div>
          <div class="d-flex justify-content-between mb-2">
            <span class="text-muted">Phí vận chuyển</span>
            <span class="fw-bold text-success">Miễn phí</span>
          </div>
          <div class="d-flex justify-content-between mb-4 border-top pt-3">
            <span class="fw-bold fs-5">Tổng cộng</span>
            <span class="fw-bold fs-5 text-danger">{{ formatPrice(total) }}</span>
          </div>

          <div class="input-group mb-3">
            <input type="text" class="form-control rounded-start-pill" placeholder="Mã giảm giá">
            <button class="btn btn-outline-dark rounded-end-pill">Áp dụng</button>
          </div>

          <div class="text-center small text-muted">
            <i class="fas fa-lock me-1"></i> Thông tin thanh toán được bảo mật
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCart } from '@/composables/useCart'

const router = useRouter()
const { cart, clearCart, totalPrice } = useCart()

const form = ref({
  name: '',
  phone: '',
  address: '',
  city: '',
  payment: 'cod',
  note: ''
})

const subTotal = computed(() => totalPrice())
const total = computed(() => subTotal.value) // phí ship miễn phí, chưa có giảm giá

const formatPrice = (price) => {
  return price.toLocaleString() + '₫'
}

// Hàm tải hóa đơn dạng file .txt
const downloadReceipt = () => {
  // Tạo nội dung hóa đơn
  let receiptContent = '';
  receiptContent += '=====================================\n';
  receiptContent += '           HÓA ĐƠN MUA HÀNG          \n';
  receiptContent += '         NIKE STORE VIETNAM          \n';
  receiptContent += '=====================================\n';
  receiptContent += `Khách hàng: ${form.value.name}\n`;
  receiptContent += `SĐT: ${form.value.phone}\n`;
  receiptContent += `Địa chỉ: ${form.value.address}\n`;
  receiptContent += `Thanh toán: ${form.value.payment === 'cod' ? 'COD' : form.value.payment}\n`;
  receiptContent += `Ngày mua: ${new Date().toLocaleDateString('vi-VN')}\n`;
  receiptContent += `Thời gian: ${new Date().toLocaleTimeString('vi-VN')}\n`;
  receiptContent += '-------------------------------------\n';
  receiptContent += 'Sản phẩm:\n';
  cart.value.forEach(item => {
    receiptContent += `${item.name} x${item.quantity} - ${formatPrice(item.price * item.quantity)}\n`;
  });
  receiptContent += '-------------------------------------\n';
  receiptContent += `Tạm tính: ${formatPrice(subTotal.value)}\n`;
  receiptContent += `Phí vận chuyển: Miễn phí\n`;
  receiptContent += `Tổng cộng: ${formatPrice(total.value)}\n`;
  receiptContent += '=====================================\n';
  receiptContent += 'Cảm ơn quý khách!\n';

  // Tạo file và tải về
  const blob = new Blob([receiptContent], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `hoa-don-${Date.now()}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

const placeOrder = () => {
  // Validate form
  if (!form.value.name || !form.value.phone || !form.value.address) {
    alert('Vui lòng nhập đầy đủ thông tin giao hàng')
    return
  }

  // Tải hóa đơn
  downloadReceipt()

  // Thông báo thành công (có thể thay bằng toast)
  alert('Đặt hàng thành công! Hóa đơn đã được tải về.')

  // Xóa giỏ hàng và chuyển về trang chủ
  clearCart()
  router.push('/')
}
</script>

<style scoped>
.cart-item-img {
  width: 60px;
  height: 60px;
  object-fit: contain;
  background-color: #fff;
  border-radius: 4px;
  border: 1px solid #eee;
}

.summary-card {
  position: sticky;
  top: 90px;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .summary-card {
    position: static;
    top: auto;
  }
}
</style>