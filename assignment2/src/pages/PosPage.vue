<template>
  <div class="d-flex flex-column h-100">
    <!-- Header POS -->
    <div class="bg-white border-bottom px-4 py-2 d-flex justify-content-between align-items-center" style="height: 70px;">
      <div class="d-flex align-items-center">
        <router-link to="/dashboard" class="btn btn-light rounded-circle me-3">
          <i class="fas fa-arrow-left"></i>
        </router-link>
        <h5 class="fw-bold mb-0"><i class="fas fa-cash-register me-2"></i> Bán Hàng Tại Quầy</h5>
      </div>
      <div class="d-flex align-items-center gap-3">
        <div class="fw-bold text-end">
          <div class="small text-muted">Thu ngân</div>
          <div>Phạm Tuấn Anh</div>
        </div>
        <img src="https://ui-avatars.com/api/?name=Pham+Tuan+Anh&background=000&color=fff" class="rounded-circle" width="40">
      </div>
    </div>

    <!-- POS Container: product area + cart area -->
    <div class="pos-container">
      <!-- Product Area -->
      <div class="product-area">
        <div class="d-flex gap-3 mb-4">
          <input type="text" v-model="searchKeyword" class="form-control rounded-pill border-0 shadow-sm py-2 px-3" placeholder="Tìm tên sản phẩm, mã SKU...">
          <select v-model="selectedCategory" class="form-select rounded-pill border-0 shadow-sm py-2 px-3" style="width: 200px;">
            <option value="all">Tất cả danh mục</option>
            <option value="Lifestyle">Lifestyle</option>
            <option value="Jordan">Jordan</option>
            <option value="Running">Running</option>
            <option value="Gym">Gym</option>
          </select>
        </div>

        <div class="row g-3" id="productGrid">
          <div v-for="product in filteredProducts" :key="product.id" class="col-md-4 col-lg-3 col-6">
            <div class="pos-product-card p-2" @click="addToCart(product)">
              <img :src="product.image" class="pos-product-img" @error="handleImageError">
              <div class="p-2 text-center">
                <div class="fw-bold text-truncate small">{{ product.name }}</div>
                <div class="text-muted small">{{ formatCurrency(product.price) }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Cart Area -->
      <div class="cart-area">
        <div class="p-3 border-bottom">
          <div class="input-group">
            <span class="input-group-text bg-white border-end-0"><i class="fas fa-user text-muted"></i></span>
            <input type="text" class="form-control border-start-0" placeholder="Tìm khách hàng (SĐT)..." v-model="customerSearch">
            <button class="btn btn-outline-dark" @click="addNewCustomer"><i class="fas fa-plus"></i></button>
          </div>
        </div>

        <div class="cart-items-wrapper" id="cartItems">
          <div v-if="cart.length === 0" class="text-center text-muted mt-5">
            <i class="fas fa-shopping-basket fa-3x mb-3 text-light"></i>
            <p>Chưa có sản phẩm nào</p>
          </div>
          <div v-else>
            <div v-for="item in cart" :key="item.id" class="cart-item">
              <img :src="item.image" class="cart-item-img" @error="handleImageError">
              <div class="flex-grow-1">
                <div class="fw-bold small text-truncate" style="max-width: 150px;">{{ item.name }}</div>
                <div class="text-muted small">{{ formatCurrency(item.price) }}</div>
              </div>
              <div class="d-flex align-items-center gap-2">
                <div class="qty-btn" @click="updateQty(item, -1)">-</div>
                <span class="fw-bold small" style="width: 20px; text-align:center;">{{ item.qty }}</span>
                <div class="qty-btn" @click="updateQty(item, 1)">+</div>
              </div>
            </div>
          </div>
        </div>

        <div class="cart-summary">
          <div class="d-flex justify-content-between mb-2">
            <span class="text-muted">Tạm tính</span>
            <span class="fw-bold">{{ formatCurrency(subTotal) }}</span>
          </div>
          <div class="d-flex justify-content-between mb-2">
            <span class="text-muted">Thuế (8%)</span>
            <span class="fw-bold">{{ formatCurrency(tax) }}</span>
          </div>
          <div class="d-flex justify-content-between mb-4">
            <span class="fs-5 fw-bold">Tổng cộng</span>
            <span class="fs-4 fw-bold text-danger">{{ formatCurrency(total) }}</span>
          </div>

          <div class="row g-2">
            <div class="col-6">
              <button class="btn btn-outline-danger w-100 py-3 fw-bold rounded-3" @click="clearCart">Huỷ</button>
            </div>
            <div class="col-6">
              <button class="btn btn-dark w-100 py-3 fw-bold rounded-3" @click="processPayment">
                <i class="fas fa-money-bill-wave me-2"></i> Thanh toán
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal thanh toán -->
    <div class="modal fade" id="paymentModal" tabindex="-1" aria-hidden="true" ref="paymentModalRef">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content rounded-4 border-0 shadow">
          <div class="modal-header border-bottom-0">
            <h5 class="modal-title fw-bold">Xác Nhận Thanh Toán</h5>
            <button type="button" class="btn-close" @click="hidePaymentModal"></button>
          </div>
          <div class="modal-body">
            <h1 class="text-center fw-bold text-success mb-4">{{ formatCurrency(total) }}</h1>

            <div class="mb-3">
              <label class="fw-bold small text-uppercase">Khách đưa</label>
              <input type="number" class="form-control form-control-lg bg-light border-0" v-model.number="customerPay" @input="calculateChange">
            </div>

            <div class="d-flex justify-content-between mt-4 p-3 bg-light rounded-3">
              <span class="fw-bold">Tiền thừa trả khách:</span>
              <span class="fw-bold text-primary fs-5" :class="{ 'text-danger': change < 0 }">{{ formatCurrency(change) }}</span>
            </div>
          </div>
          <div class="modal-footer border-top-0">
            <button class="btn btn-dark w-100 py-3 fw-bold rounded-pill" @click="completeOrder">Hoàn Tất Đơn Hàng</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { Modal } from 'bootstrap'
import { products as allProducts } from '@/data/products'

// --- Dữ liệu sản phẩm mẫu ---
const products = ref(allProducts)

// --- Reactive state ---
const searchKeyword = ref('')
const selectedCategory = ref('all')
const cart = ref([])
const customerSearch = ref('')
const customerPay = ref(0)
const paymentModalRef = ref(null)
let modalInstance = null

// --- Computed: lọc sản phẩm ---
const filteredProducts = computed(() => {
  let filtered = products.value
  if (searchKeyword.value) {
    const keyword = searchKeyword.value.toLowerCase()
    filtered = filtered.filter(p => p.name.toLowerCase().includes(keyword))
  }
  if (selectedCategory.value !== 'all') {
    filtered = filtered.filter(p => p.category === selectedCategory.value)
  }
  return filtered
})

// --- Computed: tổng tiền giỏ hàng ---
const subTotal = computed(() => {
  return cart.value.reduce((sum, item) => sum + (item.price * item.qty), 0)
})
const tax = computed(() => subTotal.value * 0.08)
const total = computed(() => subTotal.value + tax.value)
const change = computed(() => customerPay.value - total.value)

// --- Helper functions ---
const formatCurrency = (value) => {
  return value.toLocaleString() + '₫'
}
const handleImageError = (e) => {
  e.target.src = 'https://placehold.co/150'
}

// --- Giỏ hàng methods ---
const addToCart = (product) => {
  const existing = cart.value.find(item => item.id === product.id)
  if (existing) {
    existing.qty++
  } else {
    cart.value.push({ ...product, qty: 1 })
  }
}
const updateQty = (item, delta) => {
  const newQty = item.qty + delta
  if (newQty <= 0) {
    const index = cart.value.findIndex(i => i.id === item.id)
    if (index !== -1) cart.value.splice(index, 1)
  } else {
    item.qty = newQty
  }
}
const clearCart = () => {
  if (confirm("Bạn có chắc muốn xoá toàn bộ giỏ hàng?")) {
    cart.value = []
  }
}

// --- Thanh toán ---
const processPayment = () => {
  if (cart.value.length === 0) {
    alert("Giỏ hàng đang trống!")
    return
  }
  customerPay.value = 0
  showPaymentModal()
}
const calculateChange = () => {} // computed tự cập nhật

// --- In hóa đơn ---
const printReceipt = () => {
  const receiptContent = `
    <html>
      <head>
        <title>Hóa đơn thanh toán</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; }
          .header { text-align: center; margin-bottom: 20px; }
          .header h2 { margin: 0; }
          .header p { margin: 5px 0; color: #555; }
          table { width: 100%; border-collapse: collapse; margin: 20px 0; }
          th, td { padding: 10px; text-align: left; border-bottom: 1px solid #ddd; }
          th { background-color: #f2f2f2; }
          .total { font-size: 18px; font-weight: bold; text-align: right; margin-top: 20px; }
          .footer { text-align: center; margin-top: 30px; color: #777; }
        </style>
      </head>
      <body>
        <div class="header">
          <h2>NIKE STORE</h2>
          <p>123 Đường ABC, Quận 1, TP.HCM</p>
          <p>Điện thoại: 0123 456 789</p>
          <hr>
          <h3>HÓA ĐƠN BÁN HÀNG</h3>
          <p>Ngày: ${new Date().toLocaleDateString('vi-VN')} - Giờ: ${new Date().toLocaleTimeString('vi-VN')}</p>
          <p>Nhân viên: Phạm Tuấn Anh</p>
        </div>
        <table>
          <thead>
            <tr>
              <th>Sản phẩm</th>
              <th>Đơn giá</th>
              <th>Số lượng</th>
              <th>Thành tiền</th>
            </tr>
          </thead>
          <tbody>
            ${cart.value.map(item => `
              <tr>
                <td>${item.name}</td>
                <td>${formatCurrency(item.price)}</td>
                <td>${item.qty}</td>
                <td>${formatCurrency(item.price * item.qty)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        <div class="total">
          <p>Tạm tính: ${formatCurrency(subTotal.value)}</p>
          <p>Thuế (8%): ${formatCurrency(tax.value)}</p>
          <p style="font-size: 20px;">Tổng cộng: ${formatCurrency(total.value)}</p>
          <p>Khách đưa: ${formatCurrency(customerPay.value)}</p>
          <p>Tiền thừa: ${formatCurrency(change.value)}</p>
        </div>
        <div class="footer">
          <p>Cảm ơn quý khách!</p>
        </div>
      </body>
    </html>
  `;

  const printWindow = window.open('', '_blank');
  printWindow.document.write(receiptContent);
  printWindow.document.close();
  printWindow.focus();
  
  // Sử dụng setTimeout để đóng cửa sổ sau khi in (khoảng 1 giây)
  printWindow.print();
  setTimeout(() => {
    printWindow.close();
  }, 1000);
};

const completeOrder = () => {
  if (customerPay.value < total.value) {
    alert("Khách chưa trả đủ tiền!")
    return
  }
  // In hóa đơn
  printReceipt()
  // Xóa giỏ hàng và đóng modal
  cart.value = []
  hidePaymentModal()
}

// --- Modal handling ---
onMounted(() => {
  if (paymentModalRef.value) {
    modalInstance = new Modal(paymentModalRef.value)
  }
})
const showPaymentModal = () => modalInstance?.show()
const hidePaymentModal = () => modalInstance?.hide()

// --- Customer (tạm) ---
const addNewCustomer = () => {
  alert("Thêm khách mới (chức năng đang phát triển)")
}
</script>

<style scoped>
/* Toàn bộ CSS từ file gốc */
body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f7f7f7; color: #111; height: 100vh; overflow: hidden; }

.pos-container { height: calc(100vh - 75px); display: flex; }
.product-area { flex: 1; overflow-y: auto; padding: 20px; }
.cart-area { width: 400px; background: white; border-left: 1px solid #e5e5e5; display: flex; flex-direction: column; height: 100%; }

.pos-product-card {
  background: white; border-radius: 12px; overflow: hidden; cursor: pointer; transition: 0.2s;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05); border: 1px solid transparent;
}
.pos-product-card:hover { transform: translateY(-3px); box-shadow: 0 5px 15px rgba(0,0,0,0.1); border-color: #000; }
.pos-product-img { width: 100%; height: 150px; object-fit: contain; padding: 10px; }

.cart-items-wrapper { flex: 1; overflow-y: auto; padding: 15px; }
.cart-item { display: flex; align-items: center; margin-bottom: 15px; border-bottom: 1px solid #f0f0f0; padding-bottom: 15px; }
.cart-item-img { width: 50px; height: 50px; object-fit: cover; border-radius: 6px; margin-right: 12px; }

.qty-btn {
  width: 25px; height: 25px; border-radius: 50%; border: 1px solid #ddd; background: white;
  display: flex; align-items: center; justify-content: center; cursor: pointer;
}
.qty-btn:hover { background: #000; color: white; border-color: #000; }

.cart-summary { padding: 20px; background: #f8f9fa; border-top: 1px solid #e5e5e5; }

@media (max-width: 992px) {
  body { overflow: auto; height: auto; }
  .pos-container { flex-direction: column; height: auto; }
  .product-area { height: auto; overflow: visible; padding-bottom: 100px; }
  .cart-area {
    width: 100%;
    position: fixed;
    bottom: 0;
    left: 0;
    height: auto;
    max-height: 40vh;
    border-top: 2px solid #000;
    z-index: 1000;
    box-shadow: 0 -5px 20px rgba(0,0,0,0.1);
  }
  .cart-items-wrapper { display: none; }
  .cart-area.expanded .cart-items-wrapper { display: block; }
  .cart-summary { padding: 10px 15px; }
}
</style>