<template>
  <div class="container mb-5">
    <div class="row">
      <!-- Sidebar thông tin -->
      <div class="col-md-3 mb-4">
        <div class="profile-sidebar sticky-top" style="top: 90px">
          <div class="avatar-box">
            <img :src="user.avatar" alt="Avatar" />
            <h5 class="fw-bold mt-2">{{ user.name }}</h5>
            <p class="text-muted small">{{ user.membership }}</p>
          </div>
          <div class="nav flex-column nav-pills">
            <button
              class="nav-link"
              :class="{ active: activeTab === 'info' }"
              @click="activeTab = 'info'"
            >
              <i class="fas fa-user"></i> Thông tin cá nhân
            </button>
            <button
              class="nav-link"
              :class="{ active: activeTab === 'orders' }"
              @click="activeTab = 'orders'"
            >
              <i class="fas fa-box-open"></i> Lịch sử đơn hàng
            </button>
            <!-- <button
              class="nav-link"
              :class="{ active: activeTab === 'booking' }"
              @click="activeTab = 'booking'"
            >
              <i class="fas fa-calendar-alt"></i> Lịch hẹn của tôi
            </button> -->
            <button class="nav-link text-danger mt-3" @click="logout">
              <i class="fas fa-sign-out-alt"></i> Đăng xuất
            </button>
          </div>
        </div>
      </div>

      <!-- Nội dung chính -->
      <div class="col-md-9">
        <div class="profile-content">
          <!-- Tab Thông tin cá nhân -->
          <div v-show="activeTab === 'info'">
            <h4 class="section-title">Hồ sơ của tôi</h4>
            <form @submit.prevent="updateProfile">
              <div class="row mb-3">
                <div class="col-md-6">
                  <label class="form-label fw-bold small">Họ và tên</label>
                  <input type="text" class="form-control" v-model="user.name" />
                </div>
                <div class="col-md-6">
                  <label class="form-label fw-bold small">Số điện thoại</label>
                  <input
                    type="text"
                    class="form-control"
                    v-model="user.phone"
                  />
                </div>
              </div>
              <div class="mb-3">
                <label class="form-label fw-bold small">Email</label>
                <input
                  type="email"
                  class="form-control"
                  v-model="user.email"
                  disabled
                />
              </div>
              <div class="mb-3">
                <label class="form-label fw-bold small"
                  >Địa chỉ giao hàng</label
                >
                <textarea
                  class="form-control"
                  rows="2"
                  v-model="user.address"
                ></textarea>
              </div>
              <button type="submit" class="btn btn-dark rounded-pill px-4">
                Cập nhật thông tin
              </button>
            </form>
          </div>

          <!-- Tab Lịch sử đơn hàng -->
          <div v-show="activeTab === 'orders'">
            <h4 class="section-title">Đơn hàng gần đây</h4>
            <div class="table-responsive">
              <table class="table table-custom table-hover align-middle">
                <thead>
                  <tr>
                    <th>Mã đơn</th>
                    <th>Ngày mua</th>
                    <th>Sản phẩm</th>
                    <th>Tổng tiền</th>
                    <th>Trạng thái</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="order in orders" :key="order.id">
                    <td>
                      <span class="text-primary fw-bold"
                        >#{{ order.code }}</span
                      >
                    </td>
                    <td>{{ order.date }}</td>
                    <td>{{ order.products }}</td>
                    <td>{{ formatPrice(order.total) }}</td>
                    <td>
                      <span
                        class="badge"
                        :class="orderStatusClass(order.status)"
                      >
                        {{ order.statusText }}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Tab Lịch hẹn (nếu cần) -->
          <div v-show="activeTab === 'booking'">
            <h4 class="section-title">Lịch hẹn sắp tới</h4>
            <div
              v-for="booking in bookings"
              :key="booking.id"
              class="card mb-3 border-0 shadow-sm bg-light"
            >
              <div
                class="card-body d-flex justify-content-between align-items-center"
              >
                <div>
                  <h6 class="fw-bold mb-1">
                    <i class="fas fa-clock" :class="booking.iconClass"></i>
                    {{ booking.time }} - Ngày {{ booking.date }}
                  </h6>
                  <p class="mb-0 text-muted">{{ booking.service }}</p>
                  <small>{{ booking.branch }}</small>
                </div>
                <span class="badge" :class="booking.badgeClass">{{
                  booking.status
                }}</span>
              </div>
            </div>
            <div class="text-center mt-4">
              <router-link
                to="/booking"
                class="btn btn-outline-dark rounded-pill"
              >
                Đặt lịch hẹn mới
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

// Dữ liệu người dùng (giả lập)
const user = ref({
  name: "Nguyễn Văn A",
  email: "nguyenvana@gmail.com",
  phone: "0912345678",
  address: "123 Đường Nguyễn Trãi, Quận 1, TP. Hồ Chí Minh",
  avatar:
    "https://ui-avatars.com/api/?name=Nguyen+Van+A&background=0D8ABC&color=fff&size=128",
  membership: "Thành viên Bạc",
});

// Tab hiện tại
const activeTab = ref("info");

// Dữ liệu đơn hàng mẫu
const orders = ref([
  {
    id: 1,
    code: "DH8821",
    date: "20/01/2024",
    products: "Nike Air Force 1 '07 (x1)",
    total: 2650000,
    status: "shipping",
    statusText: "Đang giao",
  },
  {
    id: 2,
    code: "DH8805",
    date: "15/12/2023",
    products: "Jordan 1 Low (x2)",
    total: 6400000,
    status: "completed",
    statusText: "Hoàn thành",
  },
]);

// Dữ liệu lịch hẹn mẫu
const bookings = ref([
  {
    id: 1,
    time: "09:00",
    date: "25/01/2024",
    service: "Vệ sinh & Spa Giày",
    branch: "Chi nhánh: Nike Đồng Khởi",
    status: "Đã xác nhận",
    badgeClass: "bg-primary",
    iconClass: "text-primary",
  },
  {
    id: 2,
    time: "14:00",
    date: "10/01/2024",
    service: "Tư vấn size & Thử giày",
    branch: "",
    status: "Đã xong",
    badgeClass: "bg-secondary",
    iconClass: "text-muted",
  },
]);

// Helper: format giá
const formatPrice = (price) => price.toLocaleString() + "₫";

// Helper: class cho trạng thái đơn hàng
const orderStatusClass = (status) => {
  switch (status) {
    case "shipping":
      return "bg-warning text-dark";
    case "completed":
      return "bg-success";
    default:
      return "bg-secondary";
  }
};

// Cập nhật thông tin
const updateProfile = () => {
  alert("Thông tin đã được cập nhật (giả lập)");
};

// Đăng xuất
const logout = () => {
  if (confirm("Bạn có chắc chắn muốn đăng xuất?")) {
    router.push("/login");
  }
};
</script>

<style scoped>
/* Giữ nguyên CSS từ file gốc */
body {
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
  background-color: #f7f7f7;
}

.profile-sidebar {
  background: white;
  padding: 30px 20px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}
.avatar-box {
  text-align: center;
  margin-bottom: 20px;
}
.avatar-box img {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #eee;
}

.nav-pills .nav-link {
  color: #555;
  font-weight: 600;
  padding: 12px 20px;
  text-align: left;
  border-radius: 8px;
  margin-bottom: 5px;
  width: 100%;
  border: none;
  background: none;
}
.nav-pills .nav-link i {
  margin-right: 10px;
  width: 20px;
  text-align: center;
}
.nav-pills .nav-link:hover {
  background-color: #f0f0f0;
  color: black;
}
.nav-pills .nav-link.active {
  background-color: black;
  color: white;
}

.profile-content {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  min-height: 500px;
}
.section-title {
  font-weight: bold;
  margin-bottom: 20px;
  border-bottom: 1px solid #eee;
  padding-bottom: 10px;
}

.table-custom th {
  background-color: #f8f9fa;
  border-top: none;
}
</style>
