const API_BASE_URL = 'http://localhost:5000/api';

/**
 * Custom wrapper for standard fetch to handle errors and clean responses.
 */
async function fetchFromApi(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  // Set default content-type header for POST/PUT requests
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  const config = {
    ...options,
    headers
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      // Throw error details from backend if available
      const errorMsg = data.error || `HTTP error! Status: ${response.status}`;
      throw new Error(errorMsg);
    }

    return data;
  } catch (error) {
    console.error(`API Request Error on ${endpoint}:`, error);
    throw error;
  }
}

export const api = {
  // Products API
  getProducts: (search = '', category = '') => {
    let query = '';
    const params = [];
    if (search) params.push(`search=${encodeURIComponent(search)}`);
    if (category) params.push(`category=${encodeURIComponent(category)}`);
    if (params.length > 0) query = `?${params.join('&')}`;
    return fetchFromApi(`/products${query}`);
  },
  
  getProductById: (id) => {
    return fetchFromApi(`/products/${id}`);
  },
  
  getCategories: () => {
    return fetchFromApi('/products/categories');
  },

  // Cart API
  getCart: () => {
    return fetchFromApi('/cart');
  },
  
  addToCart: (productId, quantity = 1) => {
    return fetchFromApi('/cart', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity })
    });
  },
  
  updateCartQuantity: (productId, quantity) => {
    return fetchFromApi(`/cart/${productId}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity })
    });
  },
  
  removeFromCart: (productId) => {
    return fetchFromApi(`/cart/${productId}`, {
      method: 'DELETE'
    });
  },

  // Orders API
  checkout: (shippingDetails, paymentMethod) => {
    return fetchFromApi('/checkout', {
      method: 'POST',
      body: JSON.stringify({ shippingDetails, paymentMethod })
    });
  },
  
  getOrderHistory: () => {
    return fetchFromApi('/orders');
  },
  
  getOrderById: (id) => {
    return fetchFromApi(`/orders/${id}`);
  }
};
