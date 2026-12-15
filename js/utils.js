// 通用工具：时间格式化 + 中英文国际化
export function formatDate(timestamp) {
  const d = new Date(timestamp);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

// 语言：zh / en，默认中文
export function getLang() {
  return localStorage.getItem("lab_lang") || "zh";
}

export function setLang(lang) {
  localStorage.setItem("lab_lang", lang);
}

export const i18n = {
  zh: {
    logout: "退出登录",
    switchLang: "English",
    dashboard: "工作台",
    labList: "实验室列表",
    applyLab: "实验室创建申请",
    myBooking: "我的预约",
    bookingApply: "预约申请",
    equipmentList: "设备列表",
    message: "消息中心",
    approvalLab: "实验室创建审批",
    approvalEquipment: "设备借用审批",
    labManage: "实验室档案维护",
    bookingAudit: "预约审核",
    equipmentStock: "设备库存管理",
    userManage: "账号角色管理",
    welcome: "欢迎进入系统"
  },
  en: {
    logout: "Logout",
    switchLang: "中文",
    dashboard: "Dashboard",
    labList: "Lab List",
    applyLab: "Lab Apply",
    myBooking: "My Booking",
    bookingApply: "Booking Apply",
    equipmentList: "Equipment List",
    message: "Message",
    approvalLab: "Lab Approval",
    approvalEquipment: "Equipment Approval",
    labManage: "Lab Manage",
    bookingAudit: "Booking Audit",
    equipmentStock: "Equipment Stock",
    userManage: "User Role Manage",
    welcome: "Welcome"
  }
};

// 根据key取当前语言文本
export function t(key) {
  const lang = getLang();
  return (i18n[lang] && i18n[lang][key]) || key;
}
