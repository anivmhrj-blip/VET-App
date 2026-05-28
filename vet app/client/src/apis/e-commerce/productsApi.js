import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL;

// Helper function to get auth token
const getAuthToken = () => {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  return userInfo?.token;
};

// Function to get categories
export const getCategories = async () => {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/category/get-category`,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (err) {
    console.error("Error fetching categories:", err);
    throw err;
  }
};

// Function to add category
export const addCategory = async (category_name) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/category/add-category`,
      { category_name },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getAuthToken()}`,
        },
      }
    );
    return response.data;
  } catch (err) {
    console.error("Error adding category:", err);
    throw err;
  }
};

export const updateCategory = async (id, category_name) => {
  try {
    const response = await axios.put(
      `${API_BASE_URL}/category/update-category/${id}`,
      { category_name },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getAuthToken()}`,
        },
      }
    );
    return response.data;
  } catch (err) {
    console.error("Error updating category:", err);
    throw err;
  }
};

// Function to delete category
export const deleteCategory = async (id) => {
  try {
    const response = await axios.delete(
      `${API_BASE_URL}/category/delete-category/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getAuthToken()}`,
        },
      }
    );
    return response.data;
  } catch (err) {
    console.error("Error deleting category:", err);
    throw err;
  }
};

// Function to get products
export const getProducts = async () => {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/product/get-products`,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (err) {
    console.error("Error fetching products:", err);
    throw err;
  }
};

export const getProductDetail = async (id) => {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/product/get-product/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (err) {
    console.error("Error fetching product details:", err);
    throw err;
  }
};

// Function to add product
export const addProduct = async (formData) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/product/add-product`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${getAuthToken()}`,
        },
      }
    );
    return response.data;
  } catch (err) {
    console.error("Error adding product:", err);
    throw err;
  }
};

export const updateProduct = async (id, formData) => {
  try {
    const response = await axios.put(
      `${API_BASE_URL}/product/update-product/${id}`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${getAuthToken()}`,
        },
      }
    );
    return response.data;
  } catch (err) {
    console.error("Error updating product:", err);
    throw err;
  }
};

// Function to delete product
export const deleteProduct = async (id) => {
  try {
    const response = await axios.delete(
      `${API_BASE_URL}/product/delete-product/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getAuthToken()}`,
        },
      }
    );
    return response.data;
  } catch (err) {
    console.error("Error deleting product:", err);
    throw err;
  }
};