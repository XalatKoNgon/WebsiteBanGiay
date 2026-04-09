<template>
  <div class="container-fluid p-3 p-md-4">
    <!-- Thanh công cụ: tìm kiếm, lọc, xuất Excel -->
    <div class="d-flex flex-wrap gap-3 justify-content-between align-items-center mb-4">
      <div class="d-flex flex-wrap gap-2 search-group">
        <input
          type="text"
          v-model="searchKeyword"
          class="form-control rounded-pill"
          placeholder="Tìm mã đơn, tên khách..."
          style="min-width: 200px;"
        />
        <select
          class="form-select rounded-pill"
          style="min-width: 160px;"
          v-model="selectedStatus"
        >
          <option value="all">Tất cả trạng thái</option>
          <option value="pending">Chờ xử lý</option>
          <option value="shipping">Đang giao</option>
          <option value="completed">Hoàn thành</option>
          <option value="cancelled">Đã huỷ</option>
        </select>
      </div>
      <button class="btn btn-outline-dark rounded-pill px-4 fw-bold">
        <i class="fas fa-file-export me-2"></i> Xuất Excel
      </button>
    </div>

    <!-- Bảng đơn hàng -->
    <div class="bg-white rounded-4 shadow-sm p-4">
      <div class="table-responsive">
        <table class="table table-custom align-middle mb-0" style="min-width: 800px;">
          <thead>
            <tr>
              <th>Mã HĐ</th>
              <th>Khách Hàng</th>
              <th>Ngày Đặt</th>
              <th>Tổng Tiền</th>
              <th>Trạng Thái</th>
              <th class="text-end">Hành Động</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="order in filteredOrders" :key="order.id">
              <td class="fw-bold">{{ order.id }}</td>
              <td>
                <div class="fw-bold text-dark">{{ order.customer }}</div>
                <div class="small text-muted">{{ order.phone }}</div>
              </td>
              <td>{{ order.date }}</td>
              <td class="fw-bold">{{ formatCurrency(order.total) }}</td>
              <td>
                <span class="badge rounded-pill px-3 fw-normal" :class="statusBadgeClass(order.status)">
                  {{ statusText(order.status) }}
                </span>
              </td>
              <td class="text-end">
                <button class="btn-action" @click="viewOrder(order.id)" title="Xem chi tiết">
                  <i class="fas fa-eye"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal chi tiết đơn hàng -->
    <div
      class="modal fade"
      id="orderModal"
      tabindex="-1"
      aria-hidden="true"
      ref="orderModalRef"
    >
      <div class="modal-dialog modal-dialog-centered modal-lg">
        <div class="modal-content border-0 rounded-4 shadow">
          <div class="modal-header border-bottom-0 pb-0">
            <div>
              <h5 class="modal-title fw-bold">Chi Tiết Đơn Hàng #{{ currentOrder?.id }}</h5>
              <p class="text-muted small mb-0">Ngày đặt: {{ currentOrder?.date }}</p>
            </div>
            <button type="button" class="btn-close" @click="hideModal" aria-label="Close"></button>
          </div>
          <div class="modal-body pt-4" v-if="currentOrder">
            <div class="row mb-4">
              <div class="col-md-6 mb-3 mb-md-0">
                <h6 class="fw-bold text-uppercase small text-muted">Thông tin khách hàng</h6>
                <div class="fw-bold">{{ currentOrder.customer }}</div>
                <div class="small">{{ currentOrder.phone }}</div>
                <div class="small">{{ currentOrder.address }}</div>
              </div>
              <div class="col-md-6 text-md-end">
                <h6 class="fw-bold text-uppercase small text-muted">Trạng thái hiện tại</h6>
                <span class="badge px-3 py-2 rounded-pill" :class="statusBadgeClass(currentOrder.status)">
                  {{ statusText(currentOrder.status) }}
                </span>
              </div>
            </div>

            <div class="bg-light rounded-3 p-3 mb-4">
              <h6 class="fw-bold mb-3 small">Sản phẩm đã mua</h6>
              <div v-for="(item, index) in currentOrder.items" :key="index">
                <div class="d-flex align-items-center mb-3">
                  <img :src="item.img" class="order-item-img me-3" @error="handleImageError" />
                  <div class="flex-grow-1">
                    <div class="fw-bold small">{{ item.name }}</div>
                    <div class="text-muted small">x{{ item.qty }}</div>
                  </div>
                  <div class="fw-bold small">{{ formatCurrency(item.price) }}</div>
                </div>
              </div>
              <div class="border-top mt-3 pt-3 d-flex justify-content-between align-items-center">
                <span class="fw-bold">Tổng cộng</span>
                <span class="fw-bold fs-5 text-danger">{{ formatCurrency(currentOrder.total) }}</span>
              </div>
            </div>

            <div class="mb-3">
              <label class="form-label fw-bold small">Cập nhật trạng thái đơn hàng</label>
              <select class="form-select bg-white border-secondary" v-model="updateStatus">
                <option value="pending">⏳ Chờ xử lý</option>
                <option value="shipping">🚚 Đang giao hàng</option>
                <option value="completed">✅ Hoàn thành</option>
                <option value="cancelled">❌ Huỷ đơn hàng</option>
              </select>
            </div>
          </div>
          <div class="modal-footer border-top-0">
            <button type="button" class="btn btn-light rounded-pill px-4 fw-bold" @click="hideModal">
              Đóng
            </button>
            <button type="button" class="btn btn-dark rounded-pill px-4 fw-bold" @click="saveOrderStatus">
              Cập Nhật
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { Modal } from 'bootstrap'

// --- Dữ liệu mẫu ---
const orders = ref([
  {
    id: "ORD-7829",
    customer: "Nguyễn Văn A",
    phone: "0912345678",
    address: "123 Cầu Giấy, Hà Nội",
    date: "25/01/2026",
    total: 5850000,
    status: "pending",
    items: [
      { name: "Nike Air Force 1 '07", price: 2650000, qty: 1, img: "https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto/b7d9211c-26e7-431a-ac24-b0540fb3c00f/AIR+FORCE+1+%2707.png" },
      { name: "Air Jordan 1 Low", price: 3200000, qty: 1, img: "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/0eb02444-2453-4da6-9f4a-950e82c89286/air-jordan-1-low-se-shoes-H7DD5v.png" }
    ]
  },
  {
    id: "ORD-7830",
    customer: "Trần Thị B",
    phone: "0987654321",
    address: "45 Lê Lợi, Quận 1, TP.HCM",
    date: "24/01/2026",
    total: 6100000,
    status: "shipping",
    items: [
      { name: "Nike Vaporfly 3", price: 6100000, qty: 1, img: "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/56214371-2943-4f9e-8c35-189f76c025b6/vaporfly-3-road-racing-shoes-xsDgvM.png" }
    ]
  },
  {
    id: "ORD-7831",
    customer: "Lê Văn C",
    phone: "0909090909",
    address: "Đà Nẵng",
    date: "23/01/2026",
    total: 2650000,
    status: "completed",
    items: [
      { name: "Nike Air Force 1 '07", price: 2650000, qty: 1, img: "https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto/b7d9211c-26e7-431a-ac24-b0540fb3c00f/AIR+FORCE+1+%2707.png" }
    ]
  },
  {
    id: "ORD-7832",
    customer: "Phạm Thị D",
    phone: "0911223344",
    address: "Hải Phòng",
    date: "22/01/2026",
    total: 3200000,
    status: "cancelled",
    items: [
      { name: "Air Jordan 1 Low", price: 3200000, qty: 1, img: "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/0eb02444-2453-4da6-9f4a-950e82c89286/air-jordan-1-low-se-shoes-H7DD5v.png" }
    ]
  }
])

// --- Reactive state ---
const searchKeyword = ref('')
const selectedStatus = ref('all')
const currentOrder = ref(null)
const updateStatus = ref('pending')
const orderModalRef = ref(null)
let modalInstance = null

// --- Computed: lọc đơn hàng theo từ khóa và trạng thái ---
const filteredOrders = computed(() => {
  let filtered = orders.value

  // Lọc theo trạng thái
  if (selectedStatus.value !== 'all') {
    filtered = filtered.filter(o => o.status === selectedStatus.value)
  }

  // Lọc theo từ khóa (mã đơn hoặc tên khách)
  if (searchKeyword.value.trim() !== '') {
    const keyword = searchKeyword.value.toLowerCase()
    filtered = filtered.filter(o =>
      o.id.toLowerCase().includes(keyword) ||
      o.customer.toLowerCase().includes(keyword)
    )
  }

  return filtered
})

// --- Helper functions ---
const formatCurrency = (value) => {
  return value.toLocaleString() + '₫'
}

const statusBadgeClass = (status) => {
  switch (status) {
    case 'pending': return 'badge-soft-warning text-dark'
    case 'shipping': return 'badge-soft-info text-dark'
    case 'completed': return 'badge-soft-success text-success'
    case 'cancelled': return 'badge-soft-danger text-danger'
    default: return ''
  }
}

const statusText = (status) => {
  switch (status) {
    case 'pending': return 'Chờ xử lý'
    case 'shipping': return 'Đang giao'
    case 'completed': return 'Hoàn thành'
    case 'cancelled': return 'Đã huỷ'
    default: return ''
  }
}

const handleImageError = (e) => {
  e.target.src = 'https://placehold.co/50'
}

// --- Modal handling ---
onMounted(() => {
  if (orderModalRef.value) {
    modalInstance = new Modal(orderModalRef.value)
  }
})

const showModal = () => {
  modalInstance?.show()
}

const hideModal = () => {
  modalInstance?.hide()
  currentOrder.value = null
  updateStatus.value = 'pending'
}

// --- Xem chi tiết đơn hàng ---
const viewOrder = (orderId) => {
  const order = orders.value.find(o => o.id === orderId)
  if (order) {
    currentOrder.value = { ...order } // copy để tránh mutate trực tiếp
    updateStatus.value = order.status
    showModal()
  }
}

// --- Cập nhật trạng thái ---
const saveOrderStatus = () => {
  if (!currentOrder.value) return
  const orderIndex = orders.value.findIndex(o => o.id === currentOrder.value.id)
  if (orderIndex !== -1) {
    orders.value[orderIndex].status = updateStatus.value
    // Cập nhật currentOrder để modal hiển thị trạng thái mới
    currentOrder.value.status = updateStatus.value
    hideModal()
    // Có thể thêm thông báo thành công
    alert(`Đã cập nhật đơn hàng ${currentOrder.value.id} thành công!`)
  }
}
</script>

<style scoped>
/* Table Styles */
.table-custom th {
  font-size: 12px;
  text-transform: uppercase;
  color: #757575;
  border-bottom: 1px solid #e5e5e5;
  padding-bottom: 15px;
  font-weight: 600;
}

.table-custom td {
  padding: 15px 0;
  vertical-align: middle;
}

/* Action Buttons */
.btn-action {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #e5e5e5;
  color: #555;
  background: white;
  transition: 0.2s;
  margin-left: 5px;
  cursor: pointer;
}

.btn-action:hover {
  background: #000;
  color: #fff;
  border-color: #000;
}

/* Status Badges */
.badge-soft-success {
  background-color: #d1e7dd;
  color: #0f5132;
}

.badge-soft-warning {
  background-color: #fff3cd;
  color: #664d03;
}

.badge-soft-info {
  background-color: #cff4fc;
  color: #055160;
}

.badge-soft-danger {
  background-color: #f8d7da;
  color: #842029;
}

/* Modal Order Items */
.order-item-img {
  width: 50px;
  height: 50px;
  object-fit: cover;
  border-radius: 6px;
  border: 1px solid #eee;
}

/* Responsive */
@media (max-width: 576px) {
  .search-group {
    width: 100%;
  }
  .search-group input,
  .search-group select {
    width: 100% !important;
    margin-bottom: 10px;
  }
}
</style>