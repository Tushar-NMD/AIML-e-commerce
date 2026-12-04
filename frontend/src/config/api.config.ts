// API Configuration
export const API_BASE_URL = 'http://localhost:5000/api';

// API Endpoints
export const API_ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    GET_ME: '/auth/me',
    UPDATE_PASSWORD: '/auth/update-password',
  },
  
  // User endpoints
  USERS: {
    GET_PROFILE: '/users/profile',
    UPDATE_PROFILE: '/users/profile',
    GET_ADDRESSES: '/users/addresses',
    ADD_ADDRESS: '/users/addresses',
    UPDATE_ADDRESS: (id: string) => `/users/addresses/${id}`,
    DELETE_ADDRESS: (id: string) => `/users/addresses/${id}`,
    SET_DEFAULT_ADDRESS: (id: string) => `/users/addresses/${id}/default`,
  },
  
  // Product endpoints
  PRODUCTS: {
    GET_ALL: '/products',
    GET_BY_ID: (id: string) => `/products/${id}`,
    GET_FEATURED: '/products/featured',
    GET_RELATED: (id: string) => `/products/${id}/related`,
  },
  
  // Category endpoints
  CATEGORIES: {
    GET_ALL: '/categories',
    GET_BY_ID: (id: string) => `/categories/${id}`,
    GET_BY_SLUG: (slug: string) => `/categories/slug/${slug}`,
    GET_TREE: '/categories/tree',
  },
  
  // Cart endpoints
  CART: {
    GET: '/cart',
    ADD: '/cart',
    UPDATE: (itemId: string) => `/cart/${itemId}`,
    REMOVE: (itemId: string) => `/cart/${itemId}`,
    CLEAR: '/cart',
    MERGE: '/cart/merge',
    VALIDATE: '/cart/validate',
  },
  
  // Order endpoints
  ORDERS: {
    CREATE: '/orders',
    GET_MY_ORDERS: '/orders/my-orders',
    GET_BY_ID: (id: string) => `/orders/${id}`,
    CANCEL: (id: string) => `/orders/${id}/cancel`,
  },
  
  // Review endpoints
  REVIEWS: {
    GET_PRODUCT_REVIEWS: (productId: string) => `/reviews/product/${productId}`,
    CREATE: '/reviews',
    UPDATE: (id: string) => `/reviews/${id}`,
    DELETE: (id: string) => `/reviews/${id}`,
    GET_MY_REVIEWS: '/reviews/my-reviews',
    CAN_REVIEW: (productId: string) => `/reviews/can-review/${productId}`,
  },
  
  // Payment endpoints
  PAYMENTS: {
    CREATE_ORDER: '/payments/create-order',
    VERIFY: '/payments/verify',
    GET_DETAILS: (id: string) => `/payments/${id}`,
  },
};
