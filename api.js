import axios from 'axios';

const API_BASE_URL = 'http://localhost:5001/api';

// Movie API calls
export const getPopularMovies = async () => {
  const response = await axios.get(`${API_BASE_URL}/movies/popular`);
  return response.data;
};

export const searchMovies = async (query) => {
  const response = await axios.get(`${API_BASE_URL}/movies/search?query=${query}`);
  return response.data;
};

export const getMovieDetails = async (movieId) => {
  const response = await axios.get(`${API_BASE_URL}/movies/${movieId}`);
  return response.data;
};

// Review API calls
export const createReview = async (reviewData) => {
  const response = await axios.post(`${API_BASE_URL}/reviews`, reviewData);
  return response.data;
};

export const getMovieReviews = async (movieId) => {
  const response = await axios.get(`${API_BASE_URL}/reviews/movie/${movieId}`);
  return response.data;
};

export const getUserReviews = async (userId) => {
  const response = await axios.get(`${API_BASE_URL}/reviews/user/${userId}`);
  return response.data;
};

export const getAllReviews = async () => {
  const response = await axios.get(`${API_BASE_URL}/reviews`);
  return response.data;
};

export const updateReview = async (reviewId, reviewData) => {
  const response = await axios.put(`${API_BASE_URL}/reviews/${reviewId}`, reviewData);
  return response.data;
};

export const deleteReview = async (reviewId) => {
  const response = await axios.delete(`${API_BASE_URL}/reviews/${reviewId}`);
  return response.data;
};