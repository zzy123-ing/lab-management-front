// js/mock.js
// 本地模拟数据层：后端接口就绪后，把这里的方法替换成 api.js 的真实请求，页面代码无需改动

const KEY = 'lab_mock_data_v1';

const DEFAULT_DATA = {
  labs: [
    { id: 'L001', name: '软件工程实验室', location: '实训楼 A301', capacity: 60, status: '开放', devices: '电脑60台、投影1台' },
    { id: 'L002', name: '网络技术实验室', location: '实训楼 A305', capacity: 45, status: '开放', devices: '交换机10台、路由器8台' },
    { id: 'L003', name: '人工智能实验室', location: '实训楼 B208', capacity: 40, status: '维护中', devices: 'GPU服务器2台、电脑40台' },
    { id: 'L004', name: '单片机实验室', location: '实训楼 B106', capacity: 50, status: '开放', devices: '开发板50套、示波器10台' }
  ],
  equipments: [
    { id: 'E001', name: '数字示波器', labName: '单片机实验室', total: 10, available: 6 },
    { id: 'E002', name: '网络交换机', labName: '网络技术实验室', total: 10, available: 4 },
    { id: 'E003', name: '开发板套件', labName: '单片机实验室', total: 50, available: 32 },
    { id: 'E004', name: '投影仪', labName: '软件工程实验室', total: 3, available: 1 }
  ],
  bookings: [
    { id: 'B1001', labId: 'L001', labName: '软件工程实验室', date: '2026-12-18', start: '08:00', end: '10:00', purpose: 'Java 课程实训', status: '待审核', createdAt: '2026-12-14 10:12' }
  ],
  messages: [
    { id: 'M001', title: '预约提交成功', content: '您提交的「软件工程实验室」12月18日 08:00-10:00 预约已进入审核队列。', time: '2026-12-14 10:12', read: false },
    { id: 'M002', title: '设备借用提醒', content: '借用的「数字示波器」请于 12月20日 前归还。', time: '2026-12-13 16:40', read: false },
    { id: 'M003', title: '系统通知', content: '实验室管理系统已完成本学期基础数据初始化。', time: '2026-12-10 09:00', read: true }
  ],
  labRequests: []
};

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return clone(DEFAULT_DATA);
    const saved = JSON.parse(raw);
    return Object.assign(clone(DEFAULT_DATA), saved);
  } catch (e) {
    return clone(DEFAULT_DATA);
  }
}

function save(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

function nowText() {
  const d = new Date();
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

/* ========== 实验室 ========== */
export function getLabs(keyword = '', status = '') {
  const kw = keyword.trim();
  return load().labs.filter(l => {
    const hitKw = !kw || l.name.includes(kw) || l.location.includes(kw);
    const hitSt = !status || l.status === status;
    return hitKw && hitSt;
  });
}

export function getLabById(id) {
  return load().labs.find(l => l.id === id) || null;
}

/* ========== 设备 ========== */
export function listEquipments(keyword = '') {
  const kw = keyword.trim();
  return load().equipments.filter(e => !kw || e.name.includes(kw) || e.labName.includes(kw));
}

export function borrowEquipment(id) {
  const data = load();
  const item = data.equipments.find(e => e.id === id);
  if (!item) return { ok: false, msg: '设备不存在' };
  if (item.available <= 0) return { ok: false, msg: '该设备暂无可借数量' };
  item.available -= 1;
  save(data);
  return { ok: true, msg: `「${item.name}」借用申请已提交，请到实验室领取` };
}

/* ========== 预约 ========== */
export function listBookings() {
  return load().bookings.slice().reverse();
}

export function addBooking({ labId, date, start, end, purpose }) {
  const data = load();
  const lab = data.labs.find(l => l.id === labId);
  if (!lab) return { ok: false, msg: '请选择实验室' };

  // 时间冲突检测：同一实验室、同一天、时段重叠
  const conflict = data.bookings.some(b =>
    b.labId === labId &&
    b.date === date &&
    (b.status === '待审核' || b.status === '已通过') &&
    start < b.end && end > b.start
  );
  if (conflict) return { ok: false, msg: '该时段与已有预约冲突，请更换时间' };

  data.bookings.push({
    id: 'B' + Date.now(),
    labId,
    labName: lab.name,
    date, start, end, purpose,
    status: '待审核',
    createdAt: nowText()
  });
  data.messages.unshift({
    id: 'M' + Date.now(),
    title: '预约提交成功',
    content: `您提交的「${lab.name}」${date} ${start}-${end} 预约已进入审核队列。`,
    time: nowText(),
    read: false
  });
  save(data);
  return { ok: true, msg: '预约提交成功，等待审核' };
}

export function cancelBooking(id) {
  const data = load();
  const item = data.bookings.find(b => b.id === id);
  if (!item) return { ok: false, msg: '预约记录不存在' };
  if (item.status !== '待审核' && item.status !== '已通过') {
    return { ok: false, msg: '当前状态不可取消' };
  }
  item.status = '已取消';
  save(data);
  return { ok: true, msg: '预约已取消' };
}

/* ========== 消息 ========== */
export function listMessages() {
  return load().messages;
}

export function unreadCount() {
  return load().messages.filter(m => !m.read).length;
}

export function readMessage(id) {
  const data = load();
  const item = data.messages.find(m => m.id === id);
  if (item) { item.read = true; save(data); }
}

export function readAllMessages() {
  const data = load();
  data.messages.forEach(m => { m.read = true; });
  save(data);
}

/* ========== 实验室创建申请 ========== */
export function addLabRequest({ name, location, capacity, devices, reason }) {
  const data = load();
  data.labRequests.push({
    id: 'R' + Date.now(),
    name, location, capacity, devices, reason,
    status: '审批中',
    createdAt: nowText()
  });
  save(data);
  return { ok: true, msg: '申请已提交，等待院长审批' };
}

export function listLabRequests() {
  return load().labRequests.slice().reverse();
}
