import { ref } from "vue";

const cart = ref([]);

export function useCart() {
  const addToCart = (product, quantity = 1) => {
    const existing = cart.value.find((item) => item.id === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.value.push({ ...product, quantity });
    }
  };

  const removeFromCart = (productId) => {
    cart.value = cart.value.filter((item) => item.id !== productId);
  };

  const updateQuantity = (productId, newQuantity) => {
    const item = cart.value.find((item) => item.id === productId);
    if (item) {
      if (newQuantity <= 0) {
        removeFromCart(productId);
      } else {
        item.quantity = newQuantity;
      }
    }
  };

  const clearCart = () => {
    cart.value = [];
  };

  const totalItems = () => {
    return cart.value.reduce((sum, item) => sum + item.quantity, 0);
  };

  const totalPrice = () => {
    return cart.value.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
  };

  return {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
  };
}
