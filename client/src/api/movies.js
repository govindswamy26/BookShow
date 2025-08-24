import axios from "./_api";

const getAllMovies = (page = 1, limit = 10) => {
  return axios.get(`/api/movies/all?page=${page}&limit=${limit}`);
};

const searchMovies = (title) => {
  return axios.get(`/api/movies?title=${encodeURIComponent(title)}`);
};

const getMovie = (id) => {
  return axios.get(`/api/movies/${id}`);
};

const getHomepageMovies = () => {
  return axios.get(`/api/movies/homepage`);
};

const getCast = (id) => {
  return axios.get(`/api/movies/${id}/cast`);
};
const getTailers = (id) => {
  return axios.get(`/api/movies/${id}/trailer`);
};
export {
  getAllMovies,
  searchMovies,
  getMovie,
  getHomepageMovies,
  getCast,
  getTailers,
};
