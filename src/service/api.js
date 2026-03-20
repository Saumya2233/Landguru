import axios from "axios";
import Cookies from "universal-cookie";

const baseURL = process.env.NEXT_PUBLIC_BACKEND_BASE_URL;

const getHeaders = (token, type = "application/json") => {
  const headers = {};

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  if (type) {
    headers["Content-Type"] = type;
  }

  return headers;
};
const request = async (
  method,
  path,
  body = null,
  query = null,
  customToken = null,
  headerType = "application/json",
) => {
  const cookies = new Cookies();
  let token = cookies.get("pg_token");

  if (!token && customToken) {
    token = customToken;
  }

  const url = `${baseURL}${path}`;

  const options = {
    method,
    url,
    headers: getHeaders(token, headerType),
  };

  if (body) {
    options.data = body;
  }

  if (query) {
    options.params = query;
  }

  try {
    const res = await axios(options);
    return res.data;
  } catch (err) {
    throw err.response?.data || { message: "Something went wrong" };
  }
};

export default class API {
  // Auth
  register(data) {
    return request("POST", "auth/register", data);
  }

  login(data) {
    return request("POST", "auth/login", data);
  }

  // Reviews
  getAllReviews() {
    return request("GET", "reviews");
  }

  createReview(data) {
    return request("POST", "reviews", data, null, null, null);
  }

  updateReview(id, data) {
    return request("PUT", `reviews/${id}`, data, null, null, null);
  }

  deleteReview(id) {
    return request("DELETE", `reviews/${id}`);
  }
}
