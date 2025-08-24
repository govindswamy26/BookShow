import axios from "./_api.js";

export const getUserWishlist = async (userId) => {
  return await axios.get(`/api/users/${userId}/wishlist`);
};

export const addToWishlist = async (movieId) => {
  return await axios.post("/api/users/wishlist", { movieId });
};

export const removeFromWishlist = async (movieId) => {
  return await axios.delete(`/api/users/wishlist/${movieId}`);
};
