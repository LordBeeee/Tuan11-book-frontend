import axios from "axios";

const API_URL = "http://localhost:8080/api/orders";

const getAuthHeader = () => {
  const username = localStorage.getItem("username");
  const password = localStorage.getItem("password");

  return {
    Authorization: "Basic " + btoa(username + ":" + password),
  };
};

export const checkout = (data) =>
  axios.post(`${API_URL}/checkout`, data, {
    headers: getAuthHeader(),
  });