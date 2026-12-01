const BASE_URL = "http://127.0.0.1:8080/api";

async function request(url, method = "GET", data = null) {
  const opt = { method, headers: { "Content-Type": "application/json" } };
  if (data && (method === "POST" || method === "PUT")) {
    opt.body = JSON.stringify(data);
  }
  const res = await fetch(BASE_URL + url, opt);
  return res.json();
}

export const api = {
  login: (info) => request("/user/login", "POST", info),
  getLabList: () => request("/lab/list"),
  submitBooking: (form) => request("/booking/add", "POST", form),
  getMyBooking: () => request("/booking/my"),
  reviewBooking: (id, pass) => request("/booking/review", "POST", { id, pass }),
  getEquipmentList: () => request("/equipment/list"),
  borrowEquipment: (info) => request("/equipment/borrow", "POST", info)
};
