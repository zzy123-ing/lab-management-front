// js/ui.js —— 统一交互反馈组件：toast / 加载中 / 空数据 / 按钮提交锁
let loadingNode = null;

export function showToast(msg, type = 'info') {
  const div = document.createElement('div');
  div.className = 'toast toast-' + type;
  div.setAttribute('role', 'status');
  div.setAttribute('aria-live', 'polite');
  div.innerText = msg;
  document.body.appendChild(div);
  setTimeout(() => div.remove(), 2600);
}

export const showSuccess = msg => showToast(msg, 'success');
export const showError = msg => showToast(msg, 'error');
export const showInfo = msg => showToast(msg, 'info');

// 加载中遮罩
export function showLoading(text = '加载中…') {
  if (loadingNode) return;
  loadingNode = document.createElement('div');
  loadingNode.className = 'loading-mask';
  loadingNode.setAttribute('role', 'status');
  loadingNode.setAttribute('aria-live', 'polite');
  loadingNode.innerHTML = `<div class="loading-box"><span class="loading-dot"></span>${text}</div>`;
  document.body.appendChild(loadingNode);
}

export function hideLoading() {
  if (loadingNode) {
    loadingNode.remove();
    loadingNode = null;
  }
}

// 统一空数据提示
export function emptyHtml(text = '暂无数据') {
  return `<p class="empty-tip">${text}</p>`;
}

export function setEmpty(el, text = '暂无数据') {
  if (el) el.innerHTML = emptyHtml(text);
}

// 网络异常统一提示
export function showNetworkError(err) {
  const msg = err && err.message ? err.message : '网络异常，请稍后重试';
  showError(msg);
}

// 按钮提交锁：防止重复点击造成重复提交
export function lockButton(btn, text = '处理中…') {
  if (!btn) return;
  btn.dataset.oldText = btn.innerText;
  btn.disabled = true;
  btn.innerText = text;
}

export function unlockButton(btn) {
  if (!btn) return;
  btn.disabled = false;
  if (btn.dataset.oldText) btn.innerText = btn.dataset.oldText;
}
