<template>
  <div class="container-fluid p-4">
    <!-- Hàng thống kê -->
    <div class="row g-4 mb-5">
      <div class="col-md-3">
        <div class="stat-card">
          <div class="text-muted small text-uppercase fw-bold mb-2">Doanh Thu Ngày</div>
          <h2 class="fw-bold mb-0">15,200,000₫</h2>
          <div class="mt-2 small text-success"><i class="fas fa-arrow-up"></i> +12% so với hôm qua</div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="stat-card">
          <div class="text-muted small text-uppercase fw-bold mb-2">Đơn Hàng Mới</div>
          <h2 class="fw-bold mb-0">24</h2>
          <div class="mt-2 small text-muted">Đang chờ xử lý: <strong>5</strong></div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="stat-card">
          <div class="text-muted small text-uppercase fw-bold mb-2">Khách Hàng</div>
          <h2 class="fw-bold mb-0">1,205</h2>
          <div class="mt-2 small text-success"><i class="fas fa-plus"></i> 12 khách mới</div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="stat-card">
          <div class="text-muted small text-uppercase fw-bold mb-2">Lịch Hẹn</div>
          <h2 class="fw-bold mb-0">8</h2>
          <div class="mt-2 small text-primary">Sắp tới: <strong>14:00</strong></div>
        </div>
      </div>
    </div>

    <!-- Hàng dưới: bảng và truy cập nhanh -->
    <div class="row g-4">
      <div class="col-lg-8">
        <div class="bg-white p-4 rounded-4 shadow-sm">
          <div class="d-flex justify-content-between align-items-center mb-4">
            <h5 class="fw-bold">Đơn Hàng Gần Đây</h5>
            <a href="#" class="text-dark fw-bold small text-decoration-none">Xem tất cả <i class="fas fa-arrow-right ms-1"></i></a>
          </div>

          <div class="table-responsive">
            <table class="table table-custom table-hover">
              <thead>
                <tr>
                  <th>Sản phẩm</th>
                  <th>Khách hàng</th>
                  <th>Tổng tiền</th>
                  <th>Trạng thái</th>
                  <th class="text-end">Hành động</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div class="d-flex align-items-center">
                      <img src="https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/b7d9211c-26e7-431a-ac24-b0540fb3c00f/AIR+FORCE+1+%2707.png" width="40" class="rounded me-2 bg-light">
                      <span class="fw-bold small">Nike AF1 '07</span>
                    </div>
                  </td>
                  <td>Nguyễn Văn A</td>
                  <td class="fw-bold">2,650,000₫</td>
                  <td><span class="badge bg-success rounded-pill px-3 py-2 fw-normal text-white">Hoàn thành</span></td>
                  <td class="text-end"><a href="#" class="btn-action"><i class="fas fa-ellipsis-h"></i></a></td>
                </tr>
                <tr>
                  <td>
                    <div class="d-flex align-items-center">
                      <img src="https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/0eb02444-2453-4da6-9f4a-950e82c89286/air-jordan-1-low-se-shoes-H7DD5v.png" width="40" class="rounded me-2 bg-light">
                      <span class="fw-bold small">Jordan 1 Low</span>
                    </div>
                  </td>
                  <td>Trần Thị B</td>
                  <td class="fw-bold">3,200,000₫</td>
                  <td><span class="badge bg-warning rounded-pill px-3 py-2 fw-normal text-dark">Chờ xác nhận</span></td>
                  <td class="text-end"><a href="#" class="btn-action"><i class="fas fa-ellipsis-h"></i></a></td>
                </tr>
                <tr>
                  <td>
                    <div class="d-flex align-items-center">
                      <img src="https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/56214371-2943-4f9e-8c35-189f76c025b6/vaporfly-3-road-racing-shoes-xsDgvM.png" width="40" class="rounded me-2 bg-light">
                      <span class="fw-bold small">Vaporfly 3</span>
                    </div>
                  </td>
                  <td>Lê Văn C</td>
                  <td class="fw-bold">6,100,000₫</td>
                  <td><span class="badge bg-dark rounded-pill px-3 py-2 fw-normal text-white">Đang giao</span></td>
                  <td class="text-end"><a href="#" class="btn-action"><i class="fas fa-ellipsis-h"></i></a></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="col-lg-4">
        <h5 class="fw-bold mb-3">Truy cập nhanh</h5>
        <div class="row g-3">
          <div class="col-6">
            <div class="stat-card d-flex flex-column align-items-center text-center p-4 h-100 justify-content-center">
              <div class="bg-light rounded-circle d-flex align-items-center justify-content-center mb-3" style="width: 60px; height: 60px;">
                <i class="fas fa-plus fa-lg"></i>
              </div>
              <h6 class="fw-bold">Thêm Sản Phẩm</h6>
            </div>
          </div>
          <div class="col-6">
            <div class="stat-card d-flex flex-column align-items-center text-center p-4 h-100 justify-content-center">
              <div class="bg-light rounded-circle d-flex align-items-center justify-content-center mb-3" style="width: 60px; height: 60px;">
                <i class="fas fa-file-invoice fa-lg"></i>
              </div>
              <h6 class="fw-bold">Tạo Hoá Đơn</h6>
            </div>
          </div>
          <div class="col-12">
            <div class="stat-card p-4">
              <h6 class="fw-bold mb-3">Nhân viên xuất sắc tháng</h6>
              <div class="d-flex align-items-center">
                <img src="https://ui-avatars.com/api/?name=Nhan+Vien&background=111&color=fff" class="rounded-circle me-3" width="50">
                <div>
                  <div class="fw-bold">Phạm Tuấn Anh</div>
                  <div class="text-muted small">Sales Manager - 150tr doanh số</div>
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
// Có thể thêm logic sau này (ví dụ: gọi API, xử lý dữ liệu)
</script>

<style scoped>
.stat-card {
  background: white;
  border: none;
  border-radius: 12px;
  padding: 25px;
  height: 100%;
  transition: 0.3s;
  box-shadow: 0 2px 10px rgba(0,0,0,0.03);
}
.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.08);
}

.table-custom th {
  font-size: 13px;
  text-transform: uppercase;
  color: #757575;
  border-bottom: 1px solid #e5e5e5;
  padding-bottom: 15px;
}
.table-custom td {
  padding: 15px 0;
  vertical-align: middle;
  font-weight: 500;
}

.btn-action {
  width: 35px;
  height: 35px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #e5e5e5;
  color: #111;
  background: white;
  text-decoration: none;
  transition: 0.2s;
}
.btn-action:hover {
  background: #000;
  color: #fff;
  border-color: #000;
}
</style>