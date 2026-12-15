// 登录状态管理：token、角色本地存储与校验
const STORAGE_KEY_TOKEN = "lab_token";
const STORAGE_KEY_ROLE = "lab_user_role";

// 保存登录信息
export function saveLogin(token, role) {
  localStorage.setItem(STORAGE_KEY_TOKEN, token);
  localStorage.setItem(STORAGE_KEY_ROLE, role);
}

// 获取token
export function getToken() {
  return localStorage.getItem(STORAGE_KEY_TOKEN);
}

// 获取用户角色：teacher / dean / admin / super_admin
export function getRole() {
  return localStorage.getItem(STORAGE_KEY_ROLE);
}

// 退出登录：清空本地存储并回到登录页
export function logout() {
  localStorage.removeItem(STORAGE_KEY_TOKEN);
  localStorage.removeItem(STORAGE_KEY_ROLE);
  location.href = "./login.html";
}

// 登录拦截：未登录直接跳转登录页，返回是否已登录
export function checkLogin() {
  const token = getToken();
  if (!token) {
    location.href = "./login.html";
    return false;
  }
  return true;
}
