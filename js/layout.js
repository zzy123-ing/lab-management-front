// js/layout.js —— 业务页公共布局（顶栏 + 侧边栏 + 登录拦截）
import { checkLogin, getRole, logout } from './auth.js'
import { t, getLang, setLang } from './utils.js'
import { showSuccess } from './ui.js'

const MENUS = {
  teacher: [
    ['dashboard', 'dashboard.html'],
    ['labList', 'labs.html'],
    ['applyLab', 'apply-lab.html'],
    ['myBooking', 'my-booking.html'],
    ['bookingApply', 'booking-apply.html'],
    ['useConfirm', 'use-confirm.html'],
    ['equipmentList', 'equipment-list.html'],
    ['message', 'message.html']
  ],
  dean: [
    ['dashboard', 'dashboard.html'],
    ['approvalLab', 'lab-approval.html'],
    ['approvalEquipment', 'equipment-approval.html'],
    ['message', 'message.html']
  ],
  admin: [
    ['dashboard', 'dashboard.html'],
    ['labManage', 'lab-manage.html'],
    ['bookingAudit', 'booking-audit.html'],
    ['exceptionTodo', 'exception-todo.html'],
    ['equipmentStock', 'equipment-stock.html'],
    ['borrowHandover', 'borrow-handover.html'],
    ['message', 'message.html']
  ],
  super_admin: [
    ['dashboard', 'dashboard.html'],
    ['userManage', 'user-role-manage.html']
  ]
}

const ROLE_NAME = {
  teacher: '教师',
  dean: '院长',
  admin: '二级管理员',
  super_admin: '超级管理员'
}

function href(file) {
  const inPages = location.pathname.indexOf('/pages/') !== -1
  if (!inPages) return './pages/' + file
  return file === 'dashboard.html' ? '../dashboard.html' : './' + file
}

export function mountLayout(activeFile) {
  if (!checkLogin()) return null

  const role = getRole()
  const app = document.getElementById('app')
  if (!app) return null

  app.innerHTML = `
    <div class="layout-wrap">
      <aside class="layout-sidebar" id="sidebar" aria-label="侧边导航"></aside>
      <div class="layout-body">
        <header class="layout-header">
          <div class="layout-header-title">实验室管理系统</div>
          <div class="layout-header-right">
            <span class="who" id="whoText"></span>
            <button id="langBtn" type="button"></button>
            <button id="logoutBtn" type="button"></button>
          </div>
        </header>
        <main class="layout-main" id="main"></main>
      </div>
    </div>`

  const sidebar = document.getElementById('sidebar')
  const langBtn = document.getElementById('langBtn')
  const logoutBtn = document.getElementById('logoutBtn')
  const whoText = document.getElementById('whoText')

  function render() {
    const list = MENUS[role] || MENUS.teacher
    sidebar.innerHTML = list.map(item => {
      const isActive = item[1] === activeFile
      const cls = isActive ? ' class="active" aria-current="page"' : ''
      return `<a href="${href(item[1])}"${cls}>${t(item[0])}</a>`
    }).join('')

    langBtn.innerText = getLang() === 'zh' ? 'English' : '中文'
    logoutBtn.innerText = t('logout')
    whoText.innerText = '当前角色：' + (ROLE_NAME[role] || '未知')
  }

  langBtn.addEventListener('click', () => {
    setLang(getLang() === 'zh' ? 'en' : 'zh')
    render()
    showSuccess(getLang() === 'zh' ? '已切换为中文' : 'Switched to English')
    document.dispatchEvent(new CustomEvent('langchange'))
  })

  logoutBtn.addEventListener('click', () => logout())

  render()
  return document.getElementById('main')
}
