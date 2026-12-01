const BASE_URL = "http://127.0.0.1:8080/api";
function request(url, opt = {}) {
  return fetch(`${BASE_URL}${url}`, {
    headers: {
      "Content-Type": "application/json",
      token: localStorage.getItem("token")
    },
    ...opt
  })
}
