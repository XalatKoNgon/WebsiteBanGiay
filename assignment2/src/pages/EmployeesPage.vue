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
        <select v-model="selectedRole" class="form-select rounded-pill" style="width: 160px;">
          <option value="all">Tất cả vị trí</option>
          <option value="Quản lý">Quản lý</option>
          <option value="Nhân viên Sales">Sales</option>
          <option value="Kho vận">Kho vận</option>
        </select>
      </div>
      <button class="btn btn-dark rounded-pill px-4 fw-bold" @click="openAddModal">
        <i class="fas fa-user-plus me-2"></i> Thêm Nhân Viên
      </button>
    </div>

    <!-- Bảng nhân viên -->
    <div class="bg-white rounded-4 shadow-sm p-4">
      <div class="table-responsive">
        <table class="table table-custom align-middle mb-0">
          <thead>
            <tr>
              <th>Nhân viên</th>
              <th>Vị trí</th>
              <th>Liên hệ</th>
              <th>Ngày vào làm</th>
              <th>Lương cơ bản</th>
              <th>Trạng thái</th>
              <th class="text-end">Hành động</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="employee in filteredEmployees" :key="employee.id">
              <td>
                <div class="d-flex align-items-center">
                  <img
                    :src="getAvatar(employee)"
                    class="employee-avatar me-3"
                    @error="handleImageError"
                  />
                  <div>
                    <div class="fw-bold text-dark">{{ employee.name }}</div>
                    <div class="small text-muted">ID: NV-{{ employee.id }}</div>
                  </div>
                </div>
              </td>
              <td>
                <span class="role-badge" :class="roleClass(employee.role)">{{ employee.role }}</span>
              </td>
              <td>
                <div class="small">{{ employee.email }}</div>
                <div class="small text-muted">{{ employee.phone }}</div>
              </td>
              <td>{{ employee.start_date }}</td>
              <td class="fw-bold text-muted">{{ formatCurrency(employee.salary) }}</td>
              <td>
                <span
                  class="badge rounded-pill px-3 fw-normal"
                  :class="statusBadgeClass(employee.status)"
                >
                  {{ statusText(employee.status) }}
                </span>
              </td>
              <td class="text-end">
                <button class="btn-action" @click="editEmployee(employee.id)" title="Sửa">
                  <i class="fas fa-pen"></i>
                </button>
                <button class="btn-action delete" @click="deleteEmployee(employee.id)" title="Sa thải">
                  <i class="fas fa-trash"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal thêm/sửa nhân viên -->
    <div
      class="modal fade"
      id="employeeModal"
      tabindex="-1"
      aria-hidden="true"
      ref="modalRef"
    >
      <div class="modal-dialog modal-dialog-centered modal-lg">
        <div class="modal-content border-0 rounded-4 shadow">
          <div class="modal-header border-bottom-0 pb-0">
            <h5 class="modal-title fw-bold">{{ modalTitle }}</h5>
            <button type="button" class="btn-close" @click="hideModal" aria-label="Close"></button>
          </div>
          <div class="modal-body pt-4">
            <form @submit.prevent="saveEmployee">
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
                  <label class="form-label small fw-bold text-uppercase">Số điện thoại</label>
                  <input type="number" class="form-control bg-light border-0 py-2" v-model="form.phone" />
                </div>
                <div class="col-md-6">
                  <label class="form-label small fw-bold text-uppercase">Vị trí / Chức vụ</label>
                  <select class="form-select bg-light border-0 py-2" v-model="form.role">
                    <option value="Nhân viên Sales">Nhân viên Sales</option>
                    <option value="Quản lý">Quản lý Cửa hàng</option>
                    <option value="Kho vận">Nhân viên Kho</option>
                    <option value="Bảo vệ">Bảo vệ</option>
                  </select>
                </div>
                <div class="col-md-6">
                  <label class="form-label small fw-bold text-uppercase">Ngày vào làm</label>
                  <input type="date" class="form-control bg-light border-0 py-2" v-model="form.start_date" />
                </div>
                <div class="col-md-6">
                  <label class="form-label small fw-bold text-uppercase">Lương cơ bản (VNĐ)</label>
                  <input type="number" class="form-control bg-light border-0 py-2" v-model.number="form.salary" />
                </div>
                <div class="col-md-6">
                  <label class="form-label small fw-bold text-uppercase">Trạng thái</label>
                  <select class="form-select bg-light border-0 py-2" v-model="form.status">
                    <option value="active">Đang làm việc</option>
                    <option value="leave">Nghỉ phép</option>
                    <option value="resigned">Đã nghỉ việc</option>
                  </select>
                </div>
                <div class="col-md-6">
                  <label class="form-label small fw-bold text-uppercase">Avatar URL</label>
                  <input type="text" class="form-control bg-light border-0 py-2" v-model="form.avatar" placeholder="https://..." />
                </div>
              </div>
            </form>
          </div>
          <div class="modal-footer border-top-0">
            <button type="button" class="btn btn-light rounded-pill px-4 fw-bold" @click="hideModal">Hủy</button>
            <button type="button" class="btn btn-dark rounded-pill px-4 fw-bold" @click="saveEmployee">Lưu Hồ Sơ</button>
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
const employees = ref([
  {
    id: 1,
    name: "Phạm Bùi Tuấn Linh",
    email: "tuanlinh141108@gmail.com",
    phone: "0392472368",
    role: "Quản lý",
    start_date: "2023-01-15",
    salary: 25000000,
    status: "active",
    avatar: "https://ui-avatars.com/api/?name=Pham+Tuan+Anh&background=0D8ABC&color=fff"
  },
  {
    id: 2,
    name: "Nguyễn Thu Hà",
    email: "thuha@nike.com",
    phone: "0909876543",
    role: "Nhân viên Sales",
    start_date: "2024-05-20",
    salary: 8500000,
    status: "active",
    avatar: "https://ui-avatars.com/api/?name=Nguyen+Thu+Ha&background=D81B60&color=fff"
  },
  {
    id: 3,
    name: "Trần Văn Ba",
    email: "vanba@nike.com",
    phone: "0911223344",
    role: "Kho vận",
    start_date: "2023-11-10",
    salary: 9000000,
    status: "leave",
    avatar: "https://ui-avatars.com/api/?name=Tran+Van+Ba&background=333&color=fff"
  }
])

// --- Reactive state ---
const searchKeyword = ref('')
const selectedRole = ref('all')
const modalRef = ref(null)
let modalInstance = null

// Form state
const modalTitle = ref('Thêm Nhân Viên Mới')
const form = ref({
  id: null,
  name: '',
  email: '',
  phone: '',
  role: 'Nhân viên Sales',
  start_date: '',
  salary: null,
  status: 'active',
  avatar: ''
})

// --- Computed: lọc nhân viên ---
const filteredEmployees = computed(() => {
  let filtered = employees.value

  // Lọc theo vai trò
  if (selectedRole.value !== 'all') {
    filtered = filtered.filter(e => e.role === selectedRole.value)
  }

  // Lọc theo từ khóa
  if (searchKeyword.value.trim() !== '') {
    const keyword = searchKeyword.value.toLowerCase()
    filtered = filtered.filter(e =>
      e.name.toLowerCase().includes(keyword) ||
      e.email.toLowerCase().includes(keyword) ||
      (e.phone && e.phone.includes(keyword))
    )
  }

  return filtered
})

// --- Helper functions ---
const formatCurrency = (value) => {
  if (!value) return '0₫'
  return value.toLocaleString() + '₫'
}

const getAvatar = (employee) => {
  return employee.avatar || `https://ui-avatars.com/api/?name=${employee.name}&background=random`
}

const handleImageError = (e) => {
  e.target.src = `https://ui-avatars.com/api/?name=${e.target.alt || 'Employee'}&background=random`
}

const roleClass = (role) => {
  switch (role) {
    case 'Quản lý': return 'role-manager'
    case 'Nhân viên Sales': return 'role-sales'
    case 'Kho vận': return 'role-warehouse'
    default: return 'bg-light text-dark'
  }
}

const statusBadgeClass = (status) => {
  switch (status) {
    case 'active': return 'badge-soft-success'
    case 'leave': return 'badge-soft-warning'
    case 'resigned': return 'badge-soft-secondary'
    default: return ''
  }
}

const statusText = (status) => {
  switch (status) {
    case 'active': return 'Đang làm việc'
    case 'leave': return 'Nghỉ phép'
    case 'resigned': return 'Đã nghỉ việc'
    default: return ''
  }
}

// --- Modal handling ---
onMounted(() => {
  if (modalRef.value) {
    modalInstance = new Modal(modalRef.value)
  }
})

const showModal = () => modalInstance?.show()
const hideModal = () => {
  modalInstance?.hide()
  resetForm()
}

const resetForm = () => {
  form.value = {
    id: null,
    name: '',
    email: '',
    phone: '',
    role: 'Nhân viên Sales',
    start_date: new Date().toISOString().split('T')[0], // mặc định hôm nay
    salary: null,
    status: 'active',
    avatar: ''
  }
}

// --- CRUD ---
const openAddModal = () => {
  resetForm()
  modalTitle.value = 'Thêm Nhân Viên Mới'
  showModal()
}

const editEmployee = (id) => {
  const employee = employees.value.find(e => e.id === id)
  if (employee) {
    form.value = { ...employee } // copy
    modalTitle.value = 'Cập Nhật Hồ Sơ'
    showModal()
  }
}

const saveEmployee = () => {
  if (!form.value.name || !form.value.email) {
    alert('Vui lòng nhập Tên và Email!')
    return
  }

  // Tạo avatar nếu không có
  let avatar = form.value.avatar
  if (!avatar) {
    avatar = `https://ui-avatars.com/api/?name=${form.value.name}&background=random`
  }

  if (form.value.id) {
    // Cập nhật
    const index = employees.value.findIndex(e => e.id === form.value.id)
    if (index !== -1) {
      employees.value[index] = { ...form.value, avatar }
      alert('Đã cập nhật hồ sơ!')
    }
  } else {
    // Thêm mới
    const newId = employees.value.length > 0 ? Math.max(...employees.value.map(e => e.id)) + 1 : 1
    const newEmployee = {
      id: newId,
      name: form.value.name,
      email: form.value.email,
      phone: form.value.phone,
      role: form.value.role,
      start_date: form.value.start_date || new Date().toISOString().split('T')[0],
      salary: form.value.salary || 0,
      status: form.value.status,
      avatar
    }
    employees.value.unshift(newEmployee)
    alert('Đã thêm nhân viên mới!')
  }

  hideModal()
}

const deleteEmployee = (id) => {
  if (confirm('Bạn có chắc chắn muốn xóa nhân viên này khỏi hệ thống?')) {
    employees.value = employees.value.filter(e => e.id !== id)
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

/* Avatar */
.employee-avatar {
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

/* Badges Status */
.badge-soft-success {
  background-color: #d1e7dd;
  color: #0f5132;
}
.badge-soft-warning {
  background-color: #fff3cd;
  color: #664d03;
}
.badge-soft-secondary {
  background-color: #e2e3e5;
  color: #41464b;
}

/* Role Badges */
.role-badge {
  font-size: 11px;
  padding: 4px 8px;
  border-radius: 6px;
  font-weight: 600;
}
.role-manager {
  background-color: #e0cffc;
  color: #59359a;
}
.role-sales {
  background-color: #d1e7dd;
  color: #0f5132;
}
.role-warehouse {
  background-color: #cfe2ff;
  color: #084298;
}
</style>