import axios from "axios";

const API_URL = "http://localhost:8080/api/books";

const getAuthHeader = () => {
  const username = localStorage.getItem("username");
  const password = localStorage.getItem("password");

  if (!username || !password) {
    return {};
  }

  return {
    Authorization: "Basic " + btoa(username + ":" + password),
  };
};

export const getAllBooks = () =>
  axios.get(API_URL, {
    headers: getAuthHeader(),
  });

export const getBookById = (id) =>
  axios.get(`${API_URL}/${id}`, {
    headers: getAuthHeader(),
  });

export const createBook = (data) =>
  axios.post(API_URL, data, {
    headers: getAuthHeader(),
  });

export const updateBook = (id, data) =>
  axios.put(`${API_URL}/${id}`, data, {
    headers: getAuthHeader(),
  });

export const deleteBook = (id) =>
  axios.delete(`${API_URL}/${id}`, {
    headers: getAuthHeader(),
  });

export const searchBooks = (keyword) =>
  axios.get(`${API_URL}/search?keyword=${keyword}`, {
    headers: getAuthHeader(),
  });