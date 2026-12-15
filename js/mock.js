// js/mock.js v3 —— 本地模拟数据层（任务三教师端 + 任务四管理端）
const KEY = 'lab_mock_data_v1';

const DEFAULT_DATA = {
  labs: [
    { id: 'L001', name: '软件工程实验室', type: '教学实验室', location: '实训楼 A301', capacity: 60, status: '开放', devices: '电脑60台、投影1台', purpose: '软件开发类课程实训', openHours: '周一至周五 08:00-20:00' },
    { id: 'L002', name: '网络技术实验室', type: '教学实验室', location: '实训楼 A305', capacity: 45, status: '开放', devices: '交换机10台、路由器8台', purpose: '网络组建与安全实训', openHours: '周一至周五 08:00-18:00' },
    { id: 'L003', name: '人工智能实验室', type: '科研实验室', location: '实训楼 B208', capacity: 40, status: '维护中', devices: 'GPU服务器2台、电脑40台', purpose: '算法模型训练与科研项目', openHours: '周一至周五 09:00-17:00' },
    { id: 'L004', name: '单片机实验室', type: '教学实验室', location: '实训楼 B106', capacity: 50, status: '开放', devices: '开发板50套、示波器10台', purpose: '嵌入式与单片机课程实训', openHours: '周一至周五 08:00-20:00' }
  ],
  equipments: [
    { id: 'E001', name: '数字示波器', labName: '单片机实验室', total: 10, available: 6 },
    { id: 'E002', name: '网络交换机', labName: '网络技术实验室', total: 10, available: 4 },
    { id: 'E003', name: '开发板套件', labName: '单片机实验室', total: 50, available: 32 },
    { id: 'E004', name: '投影仪', labName: '软件工程实验室', total: 3, available: 1 }
  ],
  bookings: [
    {
      id: 'B1001', labId: 'L001', labName: '软件工程实验室', date: '2026-12-18', start: '08:00', end: '10:00',
      purposeType: '教学使用', purpose: 'Java 课程实训', applicant: '张老师', participants: 40,
      contact: '13800000000', className: '软件工程24-1班', status: '待审核', createdAt: '2026-12-14 10:12',
      timeline: [{ status: '待审核', time: '2026-12-14 10:12', note: '教师提交预约申请' }],
      useConfirm: null
    },
    {
      id: 'B1003', labId: 'L001', labName: '软件工程实验室', date: '2026-12-15', start: '08:00', end: '10:00',
      purposeType: '教学使用', purpose: 'Web 前端实训', applicant: '张老师', participants: 38,
      contact: '13800000000', className: '软件工程24-1班', status: '待使用确认', createdAt: '2026-12-13 09:00',
      timeline: [
        { status: '待审核', time: '2026-12-13 09:00', note: '教师提交预约申请' },
        { status: '已通过', time: '2026-12-13 10:20', note: '二级管理员审核通过' },
        { status: '待使用确认', time: '2026-12-15 10:00', note: '使用结束，等待教师完成用后确认' }
      ],
      useConfirm: null
    },
    {
      id: 'B1002', labId: 'L002', labName: '网络技术实验室', date: '2026-12-14', start: '14:00', end: '16:00',
      purposeType: '教学使用', purpose: '网络组建实训', applicant: '张老师', participants: 42,
      contact: '13800000000', className: '网络工程24-1班', status: '待异常处理', createdAt: '2026-12-12 16:00',
      timeline: [
        { status: '待审核', time: '2026-12-12 16:00', note: '教师提交预约申请' },
        { status: '已通过', time: '2026-12-13 09:10', note: '二级管理员审核通过' },
        { status: '待异常处理', time: '2026-12-14 16:20', note: '用后确认上报异常：投影仪无法开机，座椅缺 2 把' }
      ],
      useConfirm: { area: '是', device: '否', clean: '是', abnormalDesc: '投影仪无法开机，座椅缺 2 把', time: '2026-12-14 16:20' }
    }
  ],
  messages: [
    { id: 'M001', title: '预约提交成功', content: '「软件工程实验室」12月18日 08:00-10:00 预约已进入审核队列。', time: '2026-12-14 10:12', read: false },
    { id: 'M002', title: '待使用确认', content: '「软件工程实验室」12月15日的使用已结束，请完成用后确认。', time: '2026-12-15 10:00', read: false },
    { id: 'M003', title: '系统通知', content: '实验室管理系统已完成本学期基础数据初始化。', time: '2026-12-10 09:00', read: true }
  ],
  labRequests: [
    {
      id: 'R2001', name: '大数据分析实验室', type: '科研实验室', location: '实训楼 C402', capacity: 45,
      purpose: '大数据方向课程实训与科研数据处理', devices: '服务器2台、电脑45台',
      applicant: '张老师', createdAt: '2026-12-12 14:20', status: '审批中', rejectReason: '',
      timeline: [{ status: '审批中', time: '2026-12-12 14:20', note: '教师提交创建申请' }]
    }
  ],
  borrowRequests: [
    { id: 'BR2001', equipmentId: 'E001', equipmentName: '数字示波器', labName: '单片机实验室', count: 1, applicant: '张老师', purpose: '单片机课程实训', time: '2026-12-14 09:30', status: '待审批' }
  ],
  labPlans: [
    { id: 'P001', labId: 'L001', type: '教学占用', weekday: '周一', start: '08:00', end: '10:00', note: '软件工程24-1班 Java 实训' },
    { id: 'P002', labId: 'L003', type: '计划维护', weekday: '周三', start: '14:00', end: '16:00', note: 'GPU 服务器例行检修' }
  ],
  exceptions: [
    {
      id: 'EX2001', bookingId: 'B1002', labName: '网络技术实验室', date: '2026-12-14',
      desc: '投影仪无法开机，座椅缺 2 把', reporter: '张老师', time: '2026-12-14 16:20',
      status: '待处理', handleResult: '', handler: '', handleTime: ''
    }
  ],
  users: [
    { id: 'U001', name: '张老师', account: 'teacher01', role: 'teacher', status: '正常' },
    { id: 'U002', name: '李院长', account: 'dean01', role: 'dean', status: '正常' },
    { id: 'U003', name: '王管理员', account: 'admin01', role: 'admin', status: '正常' },
    { id: 'U004', name: '超级管理员', account: 'super01', role: 'super_admin', status: '正常' }
  ]
};

export const ROLE_TEXT = {
  teacher: '教师',
  dean: '院长',
  admin: '二级管理员',
  super_admin: '超级管理员'
};

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function normalize(data) {
  data.labPlans = data.labPlans || [];
  data.exceptions = data.exceptions || [];
  data.labRequests = data.labRequests || [];
  data.bookings.forEach(b => {
    if (!Array.isArray(b.timeline)) {
      b.timeline = [{ status: b.status, time: b.createdAt || '', note: '历史记录' }];
    }
    if (b.useConfirm === undefined) b.useConfirm = null;
  });
  data.labRequests.forEach(r => {
    if (!Array.isArray(r.timeline)) {
      r.timeline = [{ status: r.status, time: r.createdAt || '', note: '历史记录' }];
    }
    if (!r.rejectReason) r.rejectReason = '';
  });
  return data;
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return normalize(clone(DEFAULT_DATA));
    return normalize(Object.assign(clone(DEFAULT_DATA), JSON.parse(raw)));
  } catch (e) {
    return normalize(clone(DEFAULT_DATA));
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

function nextId(list, prefix, start) {
  let max = start - 1;
  list.forEach(item => {
    const num = Number(String(item.id).replace(prefix, ''));
    if (!isNaN(num) && num > max) max = num;
  });
  return prefix + String(max + 1).padStart(3, '0');
}

function pushTimeline(target, status, note) {
  target.timeline = target.timeline || [];
  target.timeline.push({ status, time: nowText(), note });
}

function pushMessage(data, title, content) {
  data.messages.unshift({
    id: 'M' + Date.now() + Math.floor(Math.random() * 1000),
    title, content, time: nowText(), read: false
  });
}

/* ================= 实验室 ================= */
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

export function addLab({ name, location, capacity, devices, type, purpose, openHours }) {
  const data = load();
  data.labs.push({
    id: nextId(data.labs, 'L', 1),
    name, location,
    capacity: Number(capacity),
    devices: devices || '待配置',
    type: type || '教学实验室',
    purpose: purpose || '待补充',
    openHours: openHours || '待配置',
    status: '开放'
  });
  save(data);
  return { ok: true, msg: '实验室档案已新增' };
}

export function updateLabInfo(labId, patch) {
  const data = load();
  const lab = data.labs.find(l => l.id === labId);
  if (!lab) return { ok: false, msg: '实验室不存在' };
  Object.assign(lab, patch, { capacity: Number(patch.capacity || lab.capacity) });
  save(data);
  return { ok: true, msg: '档案信息已保存' };
}

export function setLabStatus(id, status) {
  const data = load();
  const item = data.labs.find(l => l.id === id);
  if (!item) return { ok: false, msg: '实验室不存在' };
  item.status = status;
  save(data);
  return { ok: true, msg: `状态已改为「${status}」` };
}

/* ========= 开放时段 / 教学占用 / 计划维护 / 临时关闭 ========= */
export function listLabPlans(labId = '') {
  const rows = load().labPlans;
  return (labId ? rows.filter(p => p.labId === labId) : rows.slice()).reverse();
}

export function addLabPlan({ labId, type, weekday, start, end, note }) {
  const data = load();
  const lab = data.labs.find(l => l.id === labId);
  if (!lab) return { ok: false, msg: '请选择实验室' };
  if (end <= start) return { ok: false, msg: '结束时间必须晚于开始时间' };
  data.labPlans.push({
    id: nextId(data.labPlans, 'P', 1),
    labId, type, weekday, start, end, note: note || '—'
  });
  save(data);
  return { ok: true, msg: '时段已登记' };
}

export function removeLabPlan(id) {
  const data = load();
  const index = data.labPlans.findIndex(p => p.id === id);
  if (index < 0) return { ok: false, msg: '记录不存在' };
  data.labPlans.splice(index, 1);
  save(data);
  return { ok: true, msg: '已删除该时段记录' };
}

/* ================= 预约 ================= */
export function getBookingById(id) {
  return load().bookings.find(b => b.id === id) || null;
}

export function listBookings() {
  return load().bookings.slice().reverse();
}

export function listBookingsForAudit() {
  const rows = load().bookings.slice();
  return rows.sort((a, b) => (a.status === '待审核' ? 0 : 1) - (b.status === '待审核' ? 0 : 1));
}

export function listPendingUseConfirm() {
  return load().bookings.filter(b => b.status === '待使用确认' || b.status === '已通过');
}

export function addBooking({ labId, date, start, end, purpose, purposeType, participants, contact, className }) {
  const data = load();
  const lab = data.labs.find(l => l.id === labId);
  if (!lab) return { ok: false, msg: '请选择实验室' };

  const conflict = data.bookings.some(b =>
    b.labId === labId && b.date === date &&
    (b.status === '待审核' || b.status === '已通过' || b.status === '待使用确认') &&
    start < b.end && end > b.start
  );
  if (conflict) return { ok: false, msg: '该时段与已有预约冲突，请更换时间' };

  data.bookings.push({
    id: 'B' + Date.now(),
    labId, labName: lab.name, date, start, end,
    purpose: purpose || '课程实训',
    purposeType: purposeType || '教学使用',
    participants: participants || 0,
    contact: contact || '—',
    className: className || '',
    applicant: '张老师',
    status: '待审核',
    createdAt: nowText(),
    timeline: [{ status: '待审核', time: nowText(), note: '教师提交预约申请' }],
    useConfirm: null
  });
  pushMessage(data, '预约提交成功', `「${lab.name}」${date} ${start}-${end} 预约已进入审核队列。`);
  save(data);
  return { ok: true, msg: '预约提交成功，等待审核' };
}

// 待审核 → 撤回
export function withdrawBooking(id) {
  const data = load();
  const b = data.bookings.find(x => x.id === id);
  if (!b) return { ok: false, msg: '预约不存在' };
  if (b.status !== '待审核') return { ok: false, msg: '只有待审核的预约可以撤回' };
  b.status = '已撤回';
  pushTimeline(b, '已撤回', '教师主动撤回申请');
  save(data);
  return { ok: true, msg: '预约已撤回' };
}

// 待审核 / 已通过 → 取消
export function cancelBooking(id) {
  const data = load();
  const b = data.bookings.find(x => x.id === id);
  if (!b) return { ok: false, msg: '预约不存在' };
  if (b.status !== '待审核' && b.status !== '已通过') {
    return { ok: false, msg: '当前状态不可取消' };
  }
  b.status = '已取消';
  pushTimeline(b, '已取消', '教师取消预约');
  save(data);
  return { ok: true, msg: '预约已取消' };
}

export function auditBooking(id, pass, reason = '') {
  const data = load();
  const b = data.bookings.find(x => x.id === id);
  if (!b) return { ok: false, msg: '预约不存在' };
  if (b.status !== '待审核') return { ok: false, msg: '该预约已处理' };
  if (!pass && !reason.trim()) return { ok: false, msg: '驳回必须填写原因' };

  b.status = pass ? '已通过' : '已驳回';
  b.rejectReason = pass ? '' : reason.trim();
  pushTimeline(b, b.status, pass ? '二级管理员审核通过' : '二级管理员驳回：' + reason.trim());
  pushMessage(data, pass ? '预约审核通过' : '预约审核驳回',
    `「${b.labName}」${b.date} ${b.start}-${b.end} 的预约${pass ? '已通过' : '被驳回：' + reason.trim()}`);
  save(data);
  return { ok: true, msg: pass ? '已通过' : '已驳回' };
}

/* ========= 使用后确认 ========= */
export function submitUseConfirm(bookingId, answers, abnormalDesc = '') {
  const data = load();
  const b = data.bookings.find(x => x.id === bookingId);
  if (!b) return { ok: false, msg: '预约不存在' };
  if (b.status !== '待使用确认' && b.status !== '已通过') {
    return { ok: false, msg: '当前状态不能提交用后确认' };
  }

  const keys = ['area', 'device', 'clean'];
  const missing = keys.filter(k => !answers[k]);
  if (missing.length) return { ok: false, msg: '请完成全部检查项，漏选不能提交' };

  const bad = keys.filter(k => answers[k] === '否');
  if (bad.length && !String(abnormalDesc).trim()) {
    return { ok: false, msg: '存在异常项，必须填写异常说明' };
  }

  b.useConfirm = {
    area: answers.area,
    device: answers.device,
    clean: answers.clean,
    abnormalDesc: String(abnormalDesc).trim(),
    time: nowText()
  };

  if (bad.length) {
    b.status = '待异常处理';
    data.exceptions.push({
      id: nextId(data.exceptions, 'EX', 2001),
      bookingId: b.id,
      labName: b.labName,
      date: b.date,
      desc: String(abnormalDesc).trim(),
      reporter: b.applicant || '张老师',
      time: nowText(),
      status: '待处理',
      handleResult: '', handler: '', handleTime: ''
    });
    pushTimeline(b, '待异常处理', '用后确认上报异常：' + String(abnormalDesc).trim());
    pushMessage(data, '用后确认已提交（含异常）', `「${b.labName}」的异常已转管理员待办。`);
  } else {
    b.status = '已结束';
    pushTimeline(b, '已结束', '用后确认全部正常，流程结束');
    pushMessage(data, '用后确认已提交', `「${b.labName}」用后确认完成，流程结束。`);
  }

  save(data);
  return { ok: true, msg: bad.length ? '已提交，异常已转管理员待办' : '用后确认已提交，流程结束' };
}

/* ========= 异常待办 ========= */
export function listExceptions() {
  const rows = load().exceptions.slice().reverse();
  return rows.sort((a, b) => (a.status === '待处理' ? 0 : 1) - (b.status === '待处理' ? 0 : 1));
}

export function getExceptionById(id) {
  return load().exceptions.find(e => e.id === id) || null;
}

export function handleException(id, result, handler = '王管理员') {
  const data = load();
  const ex = data.exceptions.find(e => e.id === id);
  if (!ex) return { ok: false, msg: '异常记录不存在' };
  if (ex.status !== '待处理') return { ok: false, msg: '该异常已处理' };
  if (!String(result).trim()) return { ok: false, msg: '请填写处置结果' };

  ex.status = '已结案';
  ex.handleResult = String(result).trim();
  ex.handler = handler;
  ex.handleTime = nowText();

  const b = data.bookings.find(x => x.id === ex.bookingId);
  if (b) {
    b.status = '已结束';
    pushTimeline(b, '已结束', '管理员处置完成：' + ex.handleResult);
  }
  pushMessage(data, '异常已结案', `「${ex.labName}」异常已由${handler}处理完毕。`);
  save(data);
  return { ok: true, msg: '已结案' };
}

/* ================= 设备 ================= */
export function listEquipments(keyword = '') {
  const kw = keyword.trim();
  return load().equipments.filter(e => !kw || e.name.includes(kw) || e.labName.includes(kw));
}

export function addEquipment({ name, labName, total }) {
  const data = load();
  data.equipments.push({
    id: nextId(data.equipments, 'E', 1),
    name, labName,
    total: Number(total),
    available: Number(total)
  });
  save(data);
  return { ok: true, msg: '设备已入库' };
}

export function addEquipmentStock(id, count) {
  const data = load();
  const item = data.equipments.find(e => e.id === id);
  if (!item) return { ok: false, msg: '设备不存在' };
  const n = Number(count);
  if (!n || n <= 0) return { ok: false, msg: '补充数量必须大于 0' };
  item.total += n;
  item.available += n;
  save(data);
  return { ok: true, msg: `已补充 ${n} 台` };
}

export function borrowEquipment(equipmentId) {
  const data = load();
  const eq = data.equipments.find(e => e.id === equipmentId);
  if (!eq) return { ok: false, msg: '设备不存在' };
  if (eq.available <= 0) return { ok: false, msg: '该设备暂无可借数量' };

  data.borrowRequests.push({
    id: nextId(data.borrowRequests, 'BR', 2001),
    equipmentId: eq.id,
    equipmentName: eq.name,
    labName: eq.labName,
    count: 1,
    applicant: '张老师',
    purpose: '课程实训',
    time: nowText(),
    status: '待审批'
  });
  save(data);
  return { ok: true, msg: `「${eq.name}」借用申请已提交，等待院长审批` };
}

export function listBorrowRequests() {
  return load().borrowRequests.slice().reverse();
}

export function auditBorrowRequest(id, pass) {
  const data = load();
  const item = data.borrowRequests.find(b => b.id === id);
  if (!item) return { ok: false, msg: '申请不存在' };
  if (item.status !== '待审批') return { ok: false, msg: '该申请已处理' };

  if (pass) {
    const eq = data.equipments.find(e => e.id === item.equipmentId);
    if (!eq) return { ok: false, msg: '设备不存在' };
    if (eq.available < item.count) return { ok: false, msg: '库存不足，无法通过' };
    eq.available -= item.count;
    item.status = '已通过';
    pushMessage(data, '设备借用已通过', `「${item.equipmentName}」借用申请已通过。`);
  } else {
    item.status = '已驳回';
    pushMessage(data, '设备借用被驳回', `「${item.equipmentName}」借用申请未通过审核。`);
  }
  save(data);
  return { ok: true, msg: pass ? '已通过，库存已扣减' : '已驳回' };
}

/* ================= 消息 ================= */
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

/* ================= 实验室创建申请 ================= */
export function addLabRequest({ name, location, capacity, devices, reason }) {
  const data = load();
  data.labRequests.push({
    id: nextId(data.labRequests, 'R', 2001),
    name, location,
    capacity: Number(capacity),
    devices,
    purpose: reason,
    type: '教学实验室',
    applicant: '张老师',
    createdAt: nowText(),
    status: '审批中',
    rejectReason: '',
    timeline: [{ status: '审批中', time: nowText(), note: '教师提交创建申请' }]
  });
  save(data);
  return { ok: true, msg: '申请已提交，等待院长审批' };
}

export function listLabRequests() {
  return load().labRequests.slice().reverse();
}

export function getLabRequestById(id) {
  return load().labRequests.find(r => r.id === id) || null;
}

export function auditLabRequest(id, pass, reason = '') {
  const data = load();
  const item = data.labRequests.find(r => r.id === id);
  if (!item) return { ok: false, msg: '申请不存在' };
  if (item.status !== '审批中') return { ok: false, msg: '该申请已处理' };
  if (!pass && !String(reason).trim()) return { ok: false, msg: '驳回必须填写驳回原因' };

  if (pass) {
    const newId = nextId(data.labs, 'L', 1);
    data.labs.push({
      id: newId,
      name: item.name,
      type: item.type || '教学实验室',
      location: item.location,
      capacity: item.capacity,
      devices: item.devices || '待配置',
      purpose: item.purpose || '待补充',
      openHours: '待配置',
      status: '开放'
    });
    item.status = '已通过';
    pushTimeline(item, '已通过', `院长审批通过，已生成档案 ${newId}`);
    pushMessage(data, '实验室创建申请已通过', `「${item.name}」已通过审批，档案编号 ${newId}。`);
  } else {
    item.status = '已驳回';
    item.rejectReason = String(reason).trim();
    pushTimeline(item, '已驳回', '院长驳回：' + item.rejectReason);
    pushMessage(data, '实验室创建申请被驳回', `「${item.name}」未通过审批：${item.rejectReason}`);
  }

  save(data);
  return { ok: true, msg: pass ? '已通过，并生成实验室档案' : '已驳回' };
}

/* ================= 账号角色 ================= */
export function listUsers(keyword = '') {
  const kw = keyword.trim();
  return load().users.filter(u => !kw || u.name.includes(kw) || u.account.includes(kw));
}

export function setUserRole(id, role) {
  const data = load();
  const item = data.users.find(u => u.id === id);
  if (!item) return { ok: false, msg: '账号不存在' };
  item.role = role;
  save(data);
  return { ok: true, msg: `角色已改为「${ROLE_TEXT[role] || role}」` };
}

export function setUserStatus(id, status) {
  const data = load();
  const item = data.users.find(u => u.id === id);
  if (!item) return { ok: false, msg: '账号不存在' };
  item.status = status;
  save(data);
  return { ok: true, msg: `账号状态已改为「${status}」` };
}

/* 测试用：清空模拟数据 */
export function resetMock() {
  localStorage.removeItem(KEY);
}
