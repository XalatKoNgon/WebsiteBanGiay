<template>
  <div class="container-fluid p-4">
    <!-- Thanh tìm kiếm và lọc -->
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div class="d-flex gap-2">
        <input
          type="text"
          v-model="searchKeyword"
          class="form-control rounded-pill"
          placeholder="Tìm tên, email, sđt..."
          style="width: 250px;"
        />
        <select v-model="selectedStatus" class="form-select rounded-pill" style="width: 160px;">
          <option value="all">Tất cả</option>
          <option value="active">Hoạt động</option>
          <option value="blocked">Đã chặn</option>
        </select>
      </div>
      <button class="btn btn-dark rounded-pill px-4 fw-bold" @click="openAddModal">
        <i class="fas fa-user-plus me-2"></i> Thêm Khách Hàng
      </button>
    </div>

    <!-- Bảng khách hàng -->
    <div class="bg-white rounded-4 shadow-sm p-4">
      <div class="table-responsive">
        <table class="table table-custom align-middle mb-0">
          <thead>
            <tr>
              <th>Khách hàng</th>
              <th>Liên hệ</th>
              <th>Đơn hàng</th>
              <th>Tổng chi tiêu</th>
              <th>Trạng thái</th>
              <th class="text-end">Hành động</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="customer in filteredCustomers" :key="customer.id">
              <td>
                <div class="d-flex align-items-center">
                  <img
                    :src="getAvatar(customer)"
                    class="customer-avatar me-3"
                    @error="handleImageError"
                  />
                  <div>
                    <div class="fw-bold text-dark">{{ customer.name }}</div>
                    <div class="small text-muted">{{ customer.email }}</div>
                  </div>
                </div>
              </td>
              <td>{{ customer.phone }}</td>
              <td class="text-center">
                <span class="badge badge-soft-primary rounded-pill text-dark">{{ customer.total_orders }} đơn</span>
              </td>
              <td class="fw-bold">{{ formatCurrency(customer.total_spent) }}</td>
              <td>
                <span
                  class="badge rounded-pill px-3 fw-normal"
                  :class="customer.status === 'active' ? 'badge-soft-success' : 'badge-soft-danger'"
                >
                  {{ customer.status === 'active' ? 'Hoạt động' : 'Đã chặn' }}
                </span>
              </td>
              <td class="text-end">
                <button class="btn-action" @click="viewCustomer(customer.id)" title="Xem chi tiết">
                  <i class="fas fa-eye"></i>
                </button>
                <button class="btn-action" @click="editCustomer(customer.id)" title="Sửa">
                  <i class="fas fa-pen"></i>
                </button>
                <button class="btn-action delete" @click="deleteCustomer(customer.id)" title="Xoá">
                  <i class="fas fa-trash"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal thêm/sửa khách hàng -->
    <div
      class="modal fade"
      id="customerFormModal"
      tabindex="-1"
      aria-hidden="true"
      ref="formModalRef"
    >
      <div class="modal-dialog modal-dialog-centered modal-lg">
        <div class="modal-content border-0 rounded-4 shadow">
          <div class="modal-header border-bottom-0 pb-0">
            <h5 class="modal-title fw-bold">{{ modalTitle }}</h5>
            <button type="button" class="btn-close" @click="hideFormModal" aria-label="Close"></button>
          </div>
          <div class="modal-body pt-4">
            <form @submit.prevent="saveCustomer">
              <input type="hidden" v-model="form.id" />
              <div class="row g-3">
                <div class="col-md-6">
                  <label class="form-label small fw-bold text-uppercase">Họ và Tên <span class="text-danger">*</span></label>
                  <input type="text" class="form-control bg-light border-0 py-2" v-model="form.name" required />
                </div>
                <div class="col-md-6">
                  <label class="form-label small fw-bold text-uppercase">Email <span class="text-danger">*</span></label>
                  <input type="email" class="form-control bg-light border-0 py-2" v-model="form.email" required />
                </div>
                <div class="col-md-6">
                  <label class="form-label small fw-bold text-uppercase">Số điện thoại <span class="text-danger">*</span></label>
                  <input type="number" class="form-control bg-light border-0 py-2" v-model="form.phone" required />
                </div>
                <div class="col-md-6">
                  <label class="form-label small fw-bold text-uppercase">Trạng thái</label>
                  <select class="form-select bg-light border-0 py-2" v-model="form.status">
                    <option value="active">Hoạt động</option>
                    <option value="blocked">Bị chặn</option>
                  </select>
                </div>
                <div class="col-12">
                  <label class="form-label small fw-bold text-uppercase">Địa chỉ</label>
                  <input type="text" class="form-control bg-light border-0 py-2" v-model="form.address" placeholder="VD: 123 Nguyễn Huệ, Quận 1..." />
                </div>
                <div class="col-12">
                  <label class="form-label small fw-bold text-uppercase">Avatar URL (Tuỳ chọn)</label>
                  <input type="text" class="form-control bg-light border-0 py-2" v-model="form.avatar" placeholder="https://..." />
                  <div class="form-text small">Để trống sẽ tự động tạo avatar theo tên.</div>
                </div>
              </div>
            </form>
          </div>
          <div class="modal-footer border-top-0">
            <button type="button" class="btn btn-light rounded-pill px-4 fw-bold" @click="hideFormModal">Hủy</button>
            <button type="button" class="btn btn-dark rounded-pill px-4 fw-bold" @click="saveCustomer">Lưu Thông Tin</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal xem chi tiết khách hàng -->
    <div
      class="modal fade"
      id="customerViewModal"
      tabindex="-1"
      aria-hidden="true"
      ref="viewModalRef"
    >
      <div class="modal-dialog modal-dialog-centered modal-lg">
        <div class="modal-content border-0 rounded-4 shadow">
          <div class="modal-body pt-4 position-relative">
            <button type="button" class="btn-close position-absolute top-0 end-0 m-3" @click="hideViewModal"></button>
            <div class="row">
              <div class="col-md-4 text-center border-end">
                <img
                  :src="viewData.avatar"
                  class="rounded-circle mb-3"
                  width="100"
                  height="100"
                  style="object-fit: cover;"
                  @error="viewAvatarError"
                />
                <h5 class="fw-bold mb-1">{{ viewData.name }}</h5>
                <div class="text-muted small mb-3">Thành viên từ: {{ viewData.join_date }}</div>
                <div class="text-start px-3 small">
                  <div class="mb-2"><i class="fas fa-envelope text-muted me-2"></i> {{ viewData.email }}</div>
                  <div class="mb-2"><i class="fas fa-phone text-muted me-2"></i> {{ viewData.phone }}</div>
                  <div class="mb-3"><i class="fas fa-map-marker-alt text-muted me-2"></i> {{ viewData.address }}</div>
                </div>
              </div>
              <div class="col-md-8 ps-md-4">
                <div class="row g-3 mb-4">
                  <div class="col-6">
                    <div class="bg-light p-3 rounded-3 text-center">
                      <div class="small fw-bold text-muted">TỔNG ĐƠN</div>
                      <h4 class="fw-bold mb-0">{{ viewData.total_orders }}</h4>
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="bg-light p-3 rounded-3 text-center">
                      <div class="small fw-bold text-muted">CHI TIÊU</div>
                      <h4 class="fw-bold mb-0 text-success">{{ formatCurrency(viewData.total_spent) }}</h4>
                    </div>
                  </div>
                </div>
                <h6 class="fw-bold small text-uppercase mb-3">Lịch sử giao dịch</h6>
                <div class="table-responsive" style="max-height: 200px; overflow-y: auto;">
                  <table class="table table-sm table-hover small mb-0">
                    <thead class="table-light">
                      <tr><th>Mã</th><th>Ngày</th><th>Tiền</th><th>TT</th></tr>
                    </thead>
                    <tbody>
                      <tr v-if="viewData.history.length === 0">
                        <td colspan="4" class="text-center text-muted">Chưa có đơn hàng</td>
                      </tr>
                      <tr v-for="(item, idx) in viewData.history" :key="idx">
                        <td>{{ item.id }}</td>
                        <td>{{ item.date }}</td>
                        <td>{{ formatCurrency(item.amount) }}</td>
                        <td>
                          <span class="badge" :class="statusBadgeClass(item.status)">{{ item.statusText }}</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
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
const customers = ref([
  {
    id: 1,
    name: "Nguyễn Văn A",
    email: "vana@gmail.com",
    phone: "0912345678",
    avatar: "https://ui-avatars.com/api/?name=Nguyen+Van+A&background=0D8ABC&color=fff",
    total_orders: 5,
    total_spent: 15200000,
    status: "active",
    join_date: "20/05/2024",
    address: "123 Cầu Giấy, Hà Nội",
    history: []
  },
  {
    id: 2,
    name: "Trần Thị B",
    email: "tranthib@gmail.com",
    phone: "0987654321",
    avatar: "https://ui-avatars.com/api/?name=Tran+Thi+B&background=D81B60&color=fff",
    total_orders: 1,
    total_spent: 6100000,
    status: "active",
    join_date: "15/06/2024",
    address: "45 Lê Lợi, TP.HCM",
    history: []
  },
  {
    id: 3,
    name: "Lê Văn C",
    email: "levanc@gmail.com",
    phone: "0909090909",
    avatar: "",
    total_orders: 0,
    total_spent: 0,
    status: "blocked",
    join_date: "01/01/2025",
    address: "Đà Nẵng",
    history: []
  }
])

// --- Reactive state ---
const searchKeyword = ref('')
const selectedStatus = ref('all')
const formModalRef = ref(null)
const viewModalRef = ref(null)
let formModal = null
let viewModal = null

// Form state
const modalTitle = ref('Thêm Khách Hàng Mới')
const form = ref({
  id: null,
  name: '',
  email: '',
  phone: '',
  address: '',
  status: 'active',
  avatar: ''
})

// View modal data
const viewData = ref({
  name: '',
  email: '',
  phone: '',
  address: '',
  join_date: '',
  total_orders: 0,
  total_spent: 0,
  avatar: '',
  history: []
})

// --- Computed: lọc khách hàng ---
const filteredCustomers = computed(() => {
  let filtered = customers.value

  // Lọc theo trạng thái
  if (selectedStatus.value !== 'all') {
    filtered = filtered.filter(c => c.status === selectedStatus.value)
  }

  // Lọc theo từ khóa
  if (searchKeyword.value.trim() !== '') {
    const keyword = searchKeyword.value.toLowerCase()
    filtered = filtered.filter(c =>
      c.name.toLowerCase().includes(keyword) ||
      c.email.toLowerCase().includes(keyword) ||
      c.phone.includes(keyword)
    )
  }

  return filtered
})

// --- Helper functions ---
const formatCurrency = (value) => {
  return value.toLocaleString() + '₫'
}

const getAvatar = (customer) => {
  return customer.avatar || `https://ui-avatars.com/api/?name=${customer.name}&background=random`
}

const handleImageError = (e) => {
  e.target.src = `https://ui-avatars.com/api/?name=${e.target.alt || 'User'}&background=random`
}

const viewAvatarError = (e) => {
  e.target.src = `https://ui-avatars.com/api/?name=${viewData.value.name}&background=random`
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

// --- Modal handling ---
onMounted(() => {
  if (formModalRef.value) {
    formModal = new Modal(formModalRef.value)
  }
  if (viewModalRef.value) {
    viewModal = new Modal(viewModalRef.value)
  }
})

const showFormModal = () => formModal?.show()
const hideFormModal = () => {
  formModal?.hide()
  resetForm()
}
const showViewModal = () => viewModal?.show()
const hideViewModal = () => viewModal?.hide()

const resetForm = () => {
  form.value = {
    id: null,
    name: '',
    email: '',
    phone: '',
    address: '',
    status: 'active',
    avatar: ''
  }
}

// --- CRUD ---
const openAddModal = () => {
  resetForm()
  modalTitle.value = 'Thêm Khách Hàng Mới'
  showFormModal()
}

const editCustomer = (id) => {
  const customer = customers.value.find(c => c.id === id)
  if (customer) {
    form.value = { ...customer } // copy
    modalTitle.value = 'Cập Nhật Khách Hàng'
    showFormModal()
  }
}

const saveCustomer = () => {
  if (!form.value.name || !form.value.email || !form.value.phone) {
    alert('Vui lòng nhập đầy đủ Tên, Email và SĐT!')
    return
  }

  if (form.value.id) {
    // Cập nhật
    const index = customers.value.findIndex(c => c.id === form.value.id)
    if (index !== -1) {
      customers.value[index] = { ...customers.value[index], ...form.value }
      alert('Đã cập nhật thông tin!')
    }
  } else {
    // Thêm mới
    const newId = customers.value.length > 0 ? Math.max(...customers.value.map(c => c.id)) + 1 : 1
    const newCustomer = {
      id: newId,
      name: form.value.name,
      email: form.value.email,
      phone: form.value.phone,
      address: form.value.address,
      status: form.value.status,
      avatar: form.value.avatar,
      total_orders: 0,
      total_spent: 0,
      join_date: new Date().toLocaleDateString('vi-VN'),
      history: []
    }
    customers.value.unshift(newCustomer)
    alert('Đã thêm khách hàng mới!')
  }

  hideFormModal()
}

const deleteCustomer = (id) => {
  if (confirm('Bạn chắc chắn muốn xoá khách hàng này?')) {
    customers.value = customers.value.filter(c => c.id !== id)
  }
}

const viewCustomer = (id) => {
  const customer = customers.value.find(c => c.id === id)
  if (!customer) return

  // Gán dữ liệu cho view modal
  viewData.value = {
    ...customer,
    avatar: getAvatar(customer)
  }
  showViewModal()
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

/* Avatar */
.customer-avatar {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #fff;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
  background-color: #eee;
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

.btn-action.delete:hover {
  background: #dc3545;
  border-color: #dc3545;
}

/* Badges */
.badge-soft-success {
  background-color: #d1e7dd;
  color: #0f5132;
}

.badge-soft-danger {
  background-color: #f8d7da;
  color: #842029;
}

.badge-soft-primary {
  background-color: #cfe2ff;
  color: #084298;
}
</style>