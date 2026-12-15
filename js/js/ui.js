// 统一提示组件：toast（不只用颜色，同时带文字，符合无障碍要求）
export function showToast(msg, type = "info") {
  const div = document.createElement("div");
  div.className = "toast toast-" + type;
  div.setAttribute("role", "status");
  div.innerText = msg;
  document.body.appendChild(div);
  setTimeout(() => div.remove(), 2500);
}

export function showSuccess(msg) {
  showToast(msg, "success");
}

export function showError(msg) {
  showToast(msg, "error");
}
