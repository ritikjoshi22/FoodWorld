const API_BASE_URL = "http://localhost:8080/api";

// Helper function to get auth token
const getAuthToken = () => {
  return localStorage.getItem("token");
};

// Helper function to get headers
const getHeaders = (includeAuth = false) => {
  const headers = {
    "Content-Type": "application/json",
  };

  if (includeAuth) {
    const token = getAuthToken();
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
  }

  return headers;
};

// Helper function to handle API responses
const handleResponse = async (response) => {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "An error occurred");
  }

  return data;
};

// Auth API
export const authAPI = {
  register: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(userData),
    });
    return handleResponse(response);
  },

  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(credentials),
    });
    return handleResponse(response);
  },

  getCurrentUser: async () => {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },
};

// Restaurant API
export const restaurantAPI = {
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/restaurants`);
    return handleResponse(response);
  },

  getById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/restaurants/${id}`);
    return handleResponse(response);
  },

  create: async (restaurantData) => {
    const response = await fetch(`${API_BASE_URL}/admin/restaurants`, {
      method: "POST",
      headers: getHeaders(true),
      body: JSON.stringify(restaurantData),
    });
    return handleResponse(response);
  },

  update: async (id, restaurantData) => {
    const response = await fetch(`${API_BASE_URL}/admin/restaurants/${id}`, {
      method: "PUT",
      headers: getHeaders(true),
      body: JSON.stringify(restaurantData),
    });
    return handleResponse(response);
  },

  delete: async (id) => {
    const response = await fetch(`${API_BASE_URL}/admin/restaurants/${id}`, {
      method: "DELETE",
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },
};

// Menu Item API
export const menuItemAPI = {
  getByRestaurant: async (restaurantId) => {
    const response = await fetch(
      `${API_BASE_URL}/restaurants/${restaurantId}/menu-items`
    );
    return handleResponse(response);
  },

  getById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/menu-items/${id}`);
    return handleResponse(response);
  },

  create: async (restaurantId, menuItemData) => {
    const response = await fetch(
      `${API_BASE_URL}/admin/restaurants/${restaurantId}/menu-items`,
      {
        method: "POST",
        headers: getHeaders(true),
        body: JSON.stringify(menuItemData),
      }
    );
    return handleResponse(response);
  },

  update: async (restaurantId, menuItemId, menuItemData) => {
    const response = await fetch(
      `${API_BASE_URL}/admin/restaurants/${restaurantId}/menu-items/${menuItemId}`,
      {
        method: "PUT",
        headers: getHeaders(true),
        body: JSON.stringify(menuItemData),
      }
    );
    return handleResponse(response);
  },

  delete: async (restaurantId, menuItemId) => {
    const response = await fetch(
      `${API_BASE_URL}/admin/restaurants/${restaurantId}/menu-items/${menuItemId}`,
      {
        method: "DELETE",
        headers: getHeaders(true),
      }
    );
    return handleResponse(response);
  },
};

// Cart API
export const cartAPI = {
  get: async () => {
    const response = await fetch(`${API_BASE_URL}/cart`, {
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  addItem: async (menuItemId, quantity) => {
    const response = await fetch(`${API_BASE_URL}/cart/items`, {
      method: "POST",
      headers: getHeaders(true),
      body: JSON.stringify({ menuItemId, quantity }),
    });
    return handleResponse(response);
  },

  updateItem: async (cartItemId, quantity) => {
    const response = await fetch(
      `${API_BASE_URL}/cart/items/${cartItemId}?quantity=${quantity}`,
      {
        method: "PUT",
        headers: getHeaders(true),
      }
    );
    return handleResponse(response);
  },

  removeItem: async (cartItemId) => {
    const response = await fetch(`${API_BASE_URL}/cart/items/${cartItemId}`, {
      method: "DELETE",
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  clear: async () => {
    const response = await fetch(`${API_BASE_URL}/cart`, {
      method: "DELETE",
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },
};

// Order API
export const orderAPI = {
  placeOrder: async (orderData) => {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      method: "POST",
      headers: getHeaders(true),
      body: JSON.stringify(orderData),
    });
    return handleResponse(response);
  },

  getUserOrders: async () => {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  getOrderById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/orders/${id}`, {
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  getAllOrders: async () => {
    const response = await fetch(`${API_BASE_URL}/orders/admin/all`, {
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  getOrdersByStatus: async (status) => {
    const response = await fetch(
      `${API_BASE_URL}/orders/admin/status?status=${status}`,
      {
        headers: getHeaders(true),
      }
    );
    return handleResponse(response);
  },

  updateOrderStatus: async (id, status) => {
    const response = await fetch(
      `${API_BASE_URL}/orders/${id}/status?status=${status}`,
      {
        method: "PUT",
        headers: getHeaders(true),
      }
    );
    return handleResponse(response);
  },
};

// Review API
export const reviewAPI = {
  create: async (reviewData) => {
    const response = await fetch(`${API_BASE_URL}/reviews`, {
      method: "POST",
      headers: getHeaders(true),
      body: JSON.stringify(reviewData),
    });
    return handleResponse(response);
  },

  update: async (id, reviewData) => {
    const response = await fetch(`${API_BASE_URL}/reviews/${id}`, {
      method: "PUT",
      headers: getHeaders(true),
      body: JSON.stringify(reviewData),
    });
    return handleResponse(response);
  },

  delete: async (id) => {
    const response = await fetch(`${API_BASE_URL}/reviews/${id}`, {
      method: "DELETE",
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  getByRestaurant: async (restaurantId) => {
    const response = await fetch(
      `${API_BASE_URL}/reviews/restaurant/${restaurantId}`
    );
    return handleResponse(response);
  },

  getByMenuItem: async (menuItemId) => {
    const response = await fetch(
      `${API_BASE_URL}/reviews/menu-item/${menuItemId}`
    );
    return handleResponse(response);
  },

  getUserReviews: async () => {
    const response = await fetch(`${API_BASE_URL}/reviews/my-reviews`, {
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  getById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/reviews/${id}`);
    return handleResponse(response);
  },
};
