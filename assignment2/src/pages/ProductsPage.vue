<template>
  <div class="container-fluid p-4">
    <!-- Thanh tìm kiếm và nút thêm -->
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div class="d-flex gap-2">
        <input
          type="text"
          v-model="searchKeyword"
          class="form-control rounded-pill"
          placeholder="Tìm tên sản phẩm..."
          style="width: 250px;"
        />
      </div>
      <button class="btn btn-dark rounded-pill px-4 fw-bold" @click="openAddModal">
        <i class="fas fa-plus me-2"></i> Thêm Sản Phẩm
      </button>
    </div>

    <!-- Bảng sản phẩm -->
    <div class="bg-white rounded-4 shadow-sm p-4">
      <div class="table-responsive">
        <table class="table table-custom align-middle mb-0">
          <thead>
            <tr>
              <th width="40%">Tên sản phẩm</th>
              <th>Danh mục</th>
              <th>Giá bán</th>
              <th>Kho</th>
              <th>Trạng thái</th>
              <th class="text-end">Hành động</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="product in filteredProducts" :key="product.id">
              <td>
                <div class="d-flex align-items-center">
                  <img
                    :src="product.image"
                    class="product-thumb-sm me-3"
                    @error="handleImageError"
                  />
                  <div>
                    <div class="fw-bold text-dark">{{ product.name }}</div>
                    <div class="small text-muted">SKU: {{ product.sku }}</div>
                  </div>
                </div>
              </td>
              <td>{{ product.category }}</td>
              <td class="fw-bold">{{ formatPrice(product.price) }}</td>
              <td>{{ product.stock }}</td>
              <td>
                <span
                  class="badge rounded-pill px-3 fw-normal"
                  :class="statusBadgeClass(product.status)"
                >
                  {{ statusText(product.status) }}
                </span>
              </td>
              <td class="text-end">
                <button class="btn-action" @click="editProduct(product.id)">
                  <i class="fas fa-pen"></i>
                </button>
                <button class="btn-action delete" @click="deleteProduct(product.id)">
                  <i class="fas fa-trash"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal thêm / sửa sản phẩm -->
    <div
      class="modal fade"
      id="productModal"
      tabindex="-1"
      aria-hidden="true"
      ref="productModalRef"
    >
      <div class="modal-dialog modal-dialog-centered modal-lg">
        <div class="modal-content border-0 rounded-4 shadow">
          <div class="modal-header border-bottom-0 pb-0">
            <h5 class="modal-title fw-bold">{{ modalTitle }}</h5>
            <button type="button" class="btn-close" @click="hideModal" aria-label="Close"></button>
          </div>
          <div class="modal-body pt-4">
            <form @submit.prevent="saveProduct">
              <div class="row g-3">
                <div class="col-md-6">
                  <label class="form-label small fw-bold text-uppercase">Tên sản phẩm</label>
                  <input
                    type="text"
                    class="form-control bg-light border-0 py-2"
                    v-model="form.name"
                    required
                  />
                </div>
                <div class="col-md-6">
                  <label class="form-label small fw-bold text-uppercase">Mã SKU</label>
                  <input
                    type="text"
                    class="form-control bg-light border-0 py-2"
                    v-model="form.sku"
                    required
                  />
                </div>
                <div class="col-md-6">
                  <label class="form-label small fw-bold text-uppercase">Giá bán (VNĐ)</label>
                  <input
                    type="number"
                    class="form-control bg-light border-0 py-2"
                    v-model="form.price"
                    required
                  />
                </div>
                <div class="col-md-6">
                  <label class="form-label small fw-bold text-uppercase">Số lượng kho</label>
                  <input
                    type="number"
                    class="form-control bg-light border-0 py-2"
                    v-model="form.stock"
                    required
                  />
                </div>
                <div class="col-md-6">
                  <label class="form-label small fw-bold text-uppercase">Danh mục</label>
                  <select class="form-select bg-light border-0 py-2" v-model="form.category">
                    <option value="Lifestyle">Lifestyle</option>
                    <option value="Running">Chạy bộ</option>
                    <option value="Jordan">Jordan</option>
                    <option value="Gym">Tập luyện</option>
                  </select>
                </div>
                <div class="col-md-6">
                  <label class="form-label small fw-bold text-uppercase">Trạng thái</label>
                  <select class="form-select bg-light border-0 py-2" v-model="form.status">
                    <option value="active">Đang bán</option>
                    <option value="low_stock">Sắp hết</option>
                    <option value="out_of_stock">Hết hàng</option>
                  </select>
                </div>
                <div class="col-12">
                  <label class="form-label small fw-bold text-uppercase">Link Ảnh (URL)</label>
                  <input
                    type="text"
                    class="form-control bg-light border-0 py-2"
                    v-model="form.image"
                    placeholder="https://..."
                  />
                </div>
              </div>
            </form>
          </div>
          <div class="modal-footer border-top-0">
            <button type="button" class="btn btn-light rounded-pill px-4 fw-bold" @click="hideModal">
              Hủy
            </button>
            <button type="button" class="btn btn-dark rounded-pill px-4 fw-bold" @click="saveProduct">
              Lưu Sản Phẩm
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { Modal } from 'bootstrap' // Import trực tiếp từ bootstrap (vì main.js đã import bundle)

// --- Dữ liệu mẫu ---
const products = ref([
  {
    id: 1,
    name: "Nike Air Force 1 '07",
    sku: "CW2288-111",
    category: "Lifestyle",
    price: 2650000,
    stock: 45,
    status: "active",
    image:
      "https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto/b7d9211c-26e7-431a-ac24-b0540fb3c00f/AIR+FORCE+1+%2707.png",
  },
  {
    id: 2,
    name: "Air Jordan 1 Low",
    sku: "553558-136",
    category: "Jordan",
    price: 3200000,
    stock: 5,
    status: "low_stock",
    image:
      "https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto,u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/72b076b1-fa02-4151-99f7-bab5c502ab1f/AIR+JORDAN+1+LOW.png",
  },
  {
    id: 3,
    name: "Nike Vaporfly 3",
    sku: "DV4129-100",
    category: "Running",
    price: 6100000,
    stock: 0,
    status: "out_of_stock",
    image:
      "https://cdn-images.farfetch-contents.com/21/34/25/72/21342572_51361802_600.jpg",
  },
])

// --- Reactive state ---
const searchKeyword = ref('')
const modalTitle = ref('Thêm Sản Phẩm Mới')
const form = ref({
  id: null,
  name: '',
  sku: '',
  price: null,
  stock: null,
  category: 'Lifestyle',
  status: 'active',
  image: '',
})

const productModalRef = ref(null)
let modalInstance = null

// --- Computed: lọc sản phẩm theo từ khóa ---
const filteredProducts = computed(() => {
  if (!searchKeyword.value) return products.value
  const keyword = searchKeyword.value.toLowerCase()
  return products.value.filter(p => p.name.toLowerCase().includes(keyword))
})

// --- Helper functions ---
const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price)
}

const statusBadgeClass = (status) => {
  switch (status) {
    case 'active':
      return 'badge-soft-success'
    case 'low_stock':
      return 'badge-soft-warning'
    case 'out_of_stock':
      return 'badge-soft-danger'
    default:
      return ''
  }
}

const statusText = (status) => {
  switch (status) {
    case 'active':
      return 'Đang bán'
    case 'low_stock':
      return 'Sắp hết'
    case 'out_of_stock':
      return 'Hết hàng'
    default:
      return ''
  }
}

const handleImageError = (e) => {
  e.target.src = 'https://placehold.co/50'
}

// --- Modal handling ---
onMounted(() => {
  if (productModalRef.value) {
    modalInstance = new Modal(productModalRef.value)
  }
})

const showModal = () => {
  modalInstance?.show()
}

const hideModal = () => {
  modalInstance?.hide()
  resetForm()
}

const resetForm = () => {
  form.value = {
    id: null,
    name: '',
    sku: '',
    price: null,
    stock: null,
    category: 'Lifestyle',
    status: 'active',
    image: '',
  }
}

// --- CRUD operations ---
const openAddModal = () => {
  resetForm()
  modalTitle.value = 'Thêm Sản Phẩm Mới'
  showModal()
}

const editProduct = (id) => {
  const product = products.value.find(p => p.id === id)
  if (product) {
    form.value = { ...product }
    modalTitle.value = 'Cập Nhật Sản Phẩm'
    showModal()
  }
}

const saveProduct = () => {
  if (!form.value.name || !form.value.price) {
    alert('Vui lòng nhập tên và giá sản phẩm!')
    return
  }

  if (form.value.id) {
    // Cập nhật
    const index = products.value.findIndex(p => p.id === form.value.id)
    if (index !== -1) {
      products.value[index] = { ...form.value }
      alert('Đã cập nhật sản phẩm!')
    }
  } else {
    // Thêm mới
    const newId = products.value.length > 0 ? Math.max(...products.value.map(p => p.id)) + 1 : 1
    const newProduct = { ...form.value, id: newId }
    products.value.push(newProduct)
    alert('Đã thêm sản phẩm mới!')
  }
  hideModal()
}

const deleteProduct = (id) => {
  if (confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
    products.value = products.value.filter(p => p.id !== id)
  }
}
</script>

<style scoped>
.product-thumb-sm {
  width: 50px;
  height: 50px;
  object-fit: cover;
  border-radius: 8px;
  background-color: #f8f9fa;
}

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

/* Badge Status Styles */
.badge-soft-success {
  background-color: #d1e7dd;
  color: #0f5132;
}

.badge-soft-warning {
  background-color: #fff3cd;
  color: #664d03;
}

.badge-soft-danger {
  background-color: #f8d7da;
  color: #842029;
}
</style>