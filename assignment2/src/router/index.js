import { createRouter, createWebHistory } from "vue-router";

// Admin pages
import DashboardPage from "@/pages/DashboardPage.vue";
import ProductsPage from "@/pages/ProductsPage.vue";
import OrdersPage from "@/pages/OrdersPage.vue";
import PosPage from "@/pages/PosPage.vue";
import CustomersPage from "@/pages/CustomersPage.vue";
import EmployeesPage from "@/pages/EmployeesPage.vue";

// Admin layouts
import DefaultLayout from "@/layouts/HeaderLayout.vue"; // Layout có sidebar
import BlankLayout from "@/layouts/BlankLayout.vue"; // Layout trống cho POS

// Client
import ClientLayout from "@/layouts/ClientLayout.vue";
import HomePage from "@/pages/client/HomePage.vue";
import ClientProductsPage from "@/pages/client/ProductsPage.vue";
import ProductDetailPage from "@/pages/client/ProductDetailPage.vue";
import CartPage from "@/pages/client/CartPage.vue";
import CheckoutPage from "@/pages/client/CheckoutPage.vue";
import AccountPage from "@/pages/client/AccountPage.vue";

const routes = [
  // --- ADMIN ROUTES (dùng DefaultLayout hoặc BlankLayout) ---
  {
    path: "/dashboard",
    component: DefaultLayout,
    children: [{ path: "", name: "dashboard", component: DashboardPage }],
  },
  {
    path: "/products",
    component: DefaultLayout,
    children: [{ path: "", name: "products", component: ProductsPage }],
  },
  {
    path: "/orders",
    component: DefaultLayout,
    children: [{ path: "", name: "orders", component: OrdersPage }],
  },
  {
    path: "/customers",
    component: DefaultLayout,
    children: [{ path: "", name: "customers", component: CustomersPage }],
  },
  {
    path: "/employees",
    component: DefaultLayout,
    children: [{ path: "", name: "employees", component: EmployeesPage }],
  },
  {
    path: "/pos",
    component: BlankLayout,
    children: [{ path: "", name: "pos", component: PosPage }],
  },

  // Redirect /admin -> /dashboard
  { path: "/admin", redirect: "/dashboard" },
  // --- CLIENT ROUTES (dùng ClientLayout) ---
  {
    path: "/",
    component: ClientLayout,
    children: [
      { path: "", name: "home", component: HomePage },
      {
        path: "san-pham",
        name: "client-products",
        component: ClientProductsPage,
      },
      {
        path: "product/:id",
        name: "product-detail",
        component: ProductDetailPage,
      },
      { path: "cart", name: "cart", component: CartPage },
      { path: "checkout", name: "checkout", component: CheckoutPage },
      { path: "account", name: "account", component: AccountPage },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
