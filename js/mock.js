// js/mock.js v4 —— 本地模拟数据层（任务三/四/五）
const KEY = 'lab_mock_data_v1';

const DEFAULT_DATA = {
  labs: [
    { id: 'L001', name: '软件工程实验室', type: '教学实验室', location: '实训楼 A301', capacity: 60, status: '开放', devices: '电脑60台、投影1台', purpose: '软件开发类课程实训', openHours: '周一至周五 08:00-20:00' },
    { id: 'L002', name: '网络技术实验室', type: '教学实验室', location: '实训楼 A305', capacity: 45, status: '开放', devices: '交换机10台、路由器8台', purpose: '网络组建与安全实训', openHours: '周一至周五 08:00-18:00' },
    { id: 'L003', name: '人工智能实验室', type: '科研实验室', location: '实训楼 B208', capacity: 40, status: '维护中', devices: 'GPU服务器2台、电脑40台', purpose: '算法模型训练与科研项目', openHours: '周一至周五 09:00-17:00' },
    { id: 'L004', name: '单片机实验室', type: '教学实验室', location: '实训楼 B106', capacity: 50, status: '开放', devices: '开发板50套、示波器10台', purpose: '嵌入式与单片机课程实训', openHours: '周一至周五 08:00-20:00' }
  ],

  equipments: [
    { id: 'E001', assetNo: 'SB-2024-001', name: '数字示波器', labId: 'L004', labName: '单片机实验室', location: 'B106-柜1', total: 10, available: 8, condition: '正常' },
    { id: 'E002', assetNo: 'SB-2024-002', name: '网络交换机', labId: 'L002', labName: '网络技术实验室', location: 'A305-机架2', total: 10, available: 6, condition: '正常' },
    { id: 'E003', assetNo: 'SB-2024-003', name: '开发板套件', labId: 'L004', labName: '单片机实验室', location: 'B106-柜3', total: 50, available: 30, condition: '正常' },
    { id: 'E004', assetNo: 'SB-2024-004', name: '投影仪', labId: 'L001', labName: '软件工程实验室', location: 'A301-讲台', total: 3, available: 1, condition: '正常' },
    { id: 'E005', assetNo: 'SB-2024-005', name: 'GPU 服务器', labId: 'L003', labName: '人工智能实验室', location: 'B208-机房', total: 2, available: 0, condition: '维修中' },
    { id: 'E006', assetNo: 'SB-2024-006', name: '高精度万用表', labId: 'L004', labName: '单片机实验室', location: 'B106-柜2', total: 6, available: 6, condition: '损坏' }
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
    {
      id: 'BR2001', equipmentId: 'E001', equipmentName: '数字示波器', assetNo: 'SB-2024-001',
      labName: '单片机实验室', count: 1, applicant: '张老师', purpose: '单片机课程实训',
      planTakeTime: '2026-12-16 09:00', planReturnTime: '2026-12-20 17:00',
      submitTime: '2026-12-14 09:30', status: '待审批', rejectReason: '',
      deliverTime: '', deliverCheck: '', actualReturnTime: '', acceptResult: '',
      timeline: [{ status: '待审批', time: '2026-12-14 09:30', note: '教师提交借用申请' }]
    },
    {
      id: 'BR2002', equipmentId: 'E002', equipmentName: '网络交换机', assetNo: 'SB-2024-002',
      labName: '网络技术实验室', count: 2, applicant: '张老师', purpose: '网络组建实训',
      planTakeTime: '2026-12-16 14:00', planReturnTime: '2026-12-19 17:00',
      submitTime: '2026-12-13 15:00', status: '待交付', rejectReason: '',
      deliverTime: '', deliverCheck: '', actualReturnTime: '', acceptResult: '',
      timeline: [
        { status: '待审批', time: '2026-12-13 15:00', note: '教师提交借用申请' },
        { status: '待交付', time: '2026-12-14 08:40', note: '院长审批通过，等待管理员交付' }
      ]
    },
    {
      id: 'BR2003', equipmentId: 'E003', equipmentName: '开发板套件', assetNo: 'SB-2024-003',
      labName: '单片机实验室', count: 5, applicant: '张老师', purpose: '嵌入式课程实训',
      planTakeTime: '2026-12-10 09:00', planReturnTime: '2026-12-12 17:00',
      submitTime: '2026-12-09 10:00', status: '借用中', rejectReason: '',
      deliverTime: '2026-12-10 09:10', deliverCheck: '包装完好，配件齐全', actualReturnTime: '', acceptResult: '',
      timeline: [
        { status: '待审批', time: '2026-12-09 10:00', note: '教师提交借用申请' },
        { status: '待交付', time: '2026-12-09 16:00', note: '院长审批通过' },
        { status: '借用中', time: '2026-12-10 09:10', note: '管理员完成交付' }
      ]
    },
    {
      id: 'BR2004', equipmentId: 'E004', equipmentName: '投影仪', assetNo: 'SB-2024-004',
      labName: '软件工程实验室', count: 1, applicant: '张老师', purpose: '课程答辩',
      planTakeTime: '2026-12-12 08:00', planReturnTime: '2026-12-14 17:00',
      submitTime: '2026-12-11 09:00', status: '已归还', rejectReason: '',
      deliverTime: '2026-12-12 08:05', deliverCheck: '外观完好', actualReturnTime: '2026-12-14 16:00', acceptResult: '合格',
      timeline: [
        { status: '待审批', time: '2026-12-11 09:00', note: '教师提交借用申请' },
        { status: '待交付', time: '2026-12-11 14:00', note: '院长审批通过' },
        { status: '借用中', time: '2026-12-12 08:05', note: '管理员完成交付' },
        { status: '已归还', time: '2026-12-14 16:00', note: '归还验收合格，库存已回补' }
      ]
    }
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

export const CONDITION_LIST = ['正常', '损坏', '维修中', '停用'];

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function normalize(data) {
  data.labPlans = data.labPlans || [];
  data.exceptions = data.exceptions || [];
  data.labRequests = data.labRequests || [];
  data.borrowRequests = data.borrowRequests || [];
  data.equipments.forEach((e, i) => {
    if (!e.assetNo) e.assetNo = 'SB-2024-' + String(i + 1).padStart(3, '0');
    if (!e.location) e.location = '待登记';
    if (!e.condition) e.condition = '正常';
  });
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

/* ================= 设备 ================= */
// 可借状态由状况和可借数量推导，不硬编码
export function getEquipState(e) {
  if (e.condition !== '正常') return e.condition;
  return e.available > 0 ? '可借' : '不可借';
}

export function listEquipments(keyword = '', labName = '', state = '') {
  const kw = keyword.trim();
  return load().equipments.filter(e => {
    const hitKw = !kw || e.name.includes(kw) || e.assetNo.includes(kw) || e.location.includes(kw);
    const hitLab = !labName || e.labName === labName;
    const hitState = !state || getEquipState(e) === state;
    return hitKw && hitLab && hitState;
  });
}

export function getEquipmentById(id) {
  return load().equipments.find(e => e.id === id) || null;
}

export function addEquipment({ assetNo, name, labName, location, total, condition }) {
  const data = load();
  const n = Number(total);
  if (!n || n <= 0) return { ok: false, msg: '入库数量必须大于 0' };
  const dup = data.equipments.some(e => e.assetNo === assetNo);
  if (dup) return { ok: false, msg: '该资产标识已存在' };
  const normal = (condition || '正常') === '正常';
  data.equipments.push({
    id: nextId(data.equipments, 'E', 1),
    assetNo, name, labName,
    location: location || '待登记',
    total: n,
    available: normal ? n : 0,
    condition: condition || '正常'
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
  if (item.condition === '正常') item.available += n;
  save(data);
  return { ok: true, msg: `已补充 ${n} 台` };
}

export function setEquipmentCondition(id, condition) {
  const data = load();
  const item = data.equipments.find(e => e.id === id);
  if (!item) return { ok: false, msg: '设备不存在' };
  item.condition = condition;
  if (condition !== '正常') {
    item.available = 0;
  } else if (item.available === 0) {
    item.available = Math.max(0, item.total - borrowedCount(data, item.id));
  }
  save(data);
  return { ok: true, msg: `设备状况已改为「${condition}」` };
}

function borrowedCount(data, equipmentId) {
  return data.borrowRequests
    .filter(b => b.equipmentId === equipmentId && (b.status === '借用中' || b.status === '待交付' || b.status === '异常待处理'))
    .reduce((sum, b) => sum + Number(b.count || 0), 0);
}

/* ========= 借用申请 ========= */
export function getBorrowState(b) {
  if (b.status === '借用中' && nowText() > b.planReturnTime) return '逾期';
  return b.status;
}

export function listBorrowRequests(status = '') {
  const rows = load().borrowRequests.slice().reverse();
  const filtered = status ? rows.filter(b => getBorrowState(b) === status) : rows;
  const weight = s => (s === '待审批' || s === '待交付' ? 0 : 1);
  return filtered.sort((a, b) => weight(getBorrowState(a)) - weight(getBorrowState(b)));
}

export function getBorrowRequestById(id) {
  return load().borrowRequests.find(b => b.id === id) || null;
}

export function submitBorrowRequest({ equipmentId, count, purpose, planTakeTime, planReturnTime }) {
  const data = load();
  const eq = data.equipments.find(e => e.id === equipmentId);
  if (!eq) return { ok: false, msg: '设备不存在' };
  if (eq.condition !== '正常') return { ok: false, msg: `设备当前状况为「${eq.condition}」，不可借用` };

  const n = Number(count);
  if (!n || n <= 0) return { ok: false, msg: '借用数量必须大于 0' };
  if (n > eq.available) return { ok: false, msg: `借用数量超过可借数量（当前可借 ${eq.available}）` };
  if (!String(purpose).trim()) return { ok: false, msg: '请填写借用用途' };
  if (!planTakeTime || !planReturnTime) return { ok: false, msg: '请填写预计领用时间和应还时间' };
  if (planReturnTime <= planTakeTime) return { ok: false, msg: '应还时间必须晚于预计领用时间' };

  const dup = data.borrowRequests.some(b =>
    b.equipmentId === equipmentId && b.planTakeTime === planTakeTime &&
    (b.status === '待审批' || b.status === '待交付')
  );
  if (dup) return { ok: false, msg: '该设备同一领用时间的申请已提交，请勿重复提交' };

  data.borrowRequests.push({
    id: nextId(data.borrowRequests, 'BR', 2001),
    equipmentId: eq.id,
    equipmentName: eq.name,
    assetNo: eq.assetNo,
    labName: eq.labName,
    count: n,
    applicant: '张老师',
    purpose: String(purpose).trim(),
    planTakeTime,
    planReturnTime,
    submitTime: nowText(),
    status: '待审批',
    rejectReason: '',
    deliverTime: '', deliverCheck: '', actualReturnTime: '', acceptResult: '',
    timeline: [{ status: '待审批', time: nowText(), note: '教师提交借用申请' }]
  });
  pushMessage(data, '设备借用申请已提交', `「${eq.name}」×${n} 已提交，等待院长审批。`);
  save(data);
  return { ok: true, msg: '借用申请已提交，等待院长审批' };
}

export function auditBorrowRequest(id, pass, reason = '') {
  const data = load();
  const item = data.borrowRequests.find(b => b.id === id);
  if (!item) return { ok: false, msg: '申请不存在' };
  if (item.status !== '待审批') return { ok: false, msg: '该申请已处理' };
  if (!pass && !String(reason).trim()) return { ok: false, msg: '驳回必须填写原因' };

  if (pass) {
    const eq = data.equipments.find(e => e.id === item.equipmentId);
    if (!eq) return { ok: false, msg: '设备不存在' };
    if (eq.condition !== '正常') return { ok: false, msg: `设备当前状况为「${eq.condition}」，无法通过` };
    if (eq.available < item.count) return { ok: false, msg: `可借数量不足（当前可借 ${eq.available}）` };

    eq.available -= item.count;
    item.status = '待交付';
    pushTimeline(item, '待交付', '院长审批通过，等待管理员交付');
    pushMessage(data, '设备借用已通过', `「${item.equipmentName}」×${item.count} 已通过审批，请按约定时间领取。`);
  } else {
    item.status = '已驳回';
    item.rejectReason = String(reason).trim();
    pushTimeline(item, '已驳回', '院长驳回：' + item.rejectReason);
    pushMessage(data, '设备借用被驳回', `「${item.equipmentName}」借用申请被驳回：${item.rejectReason}`);
  }

  save(data);
  return { ok: true, msg: pass ? '已通过，库存已扣减' : '已驳回' };
}

export function deliverBorrow(id, check) {
  const data = load();
  const item = data.borrowRequests.find(b => b.id === id);
  if (!item) return { ok: false, msg: '申请不存在' };
  if (item.status !== '待交付') return { ok: false, msg: '该申请不在待交付状态' };
  if (!String(check).trim()) return { ok: false, msg: '请填写交接状况' };

  item.status = '借用中';
  item.deliverTime = nowText();
  item.deliverCheck = String(check).trim();
  pushTimeline(item, '借用中', '管理员完成交付：' + item.deliverCheck);
  save(data);
  return { ok: true, msg: '交付登记完成，状态转为借用中' };
}

export function acceptReturn(id, result, note = '', newCondition = '') {
  const data = load();
  const item = data.borrowRequests.find(b => b.id === id);
  if (!item) return { ok: false, msg: '申请不存在' };

  const state = getBorrowState(item);
  if (state !== '借用中' && state !== '逾期') {
    return { ok: false, msg: '该申请不在借用中或逾期状态' };
  }

  const eq = data.equipments.find(e => e.id === item.equipmentId);
  item.actualReturnTime = nowText();

  if (result === '合格') {
    item.status = '已归还';
    item.acceptResult = '合格' + (note ? '：' + note : '');
    if (eq) {
      eq.available = Math.min(eq.total, eq.available + Number(item.count));
    }
    pushTimeline(item, '已归还', '归还验收合格，库存已回补');
  } else {
    item.status = '异常待处理';
    item.acceptResult = '不合格' + (note ? '：' + note : '');
    if (eq && newCondition) {
      eq.condition = newCondition;
      eq.available = Math.max(0, eq.available - 0);
    }
    pushTimeline(item, '异常待处理', '归还验收不合格，已转异常待处理');
  }

  save(data);
  return { ok: true, msg: result === '合格' ? '验收完成，设备已归还' : '已转异常待处理' };
}

export function finishBorrowException(id, note) {
  const data = load();
  const item = data.borrowRequests.find(b => b.id === id);
  if (!item) return { ok: false, msg: '申请不存在' };
  if (item.status !== '异常待处理') return { ok: false, msg: '该申请不在异常待处理状态' };
  if (!String(note).trim()) return { ok: false, msg: '请填写处理结果' };

  item.status = '已归还';
  item.acceptResult = (item.acceptResult || '不合格') + '；处理结果：' + String(note).trim();
  pushTimeline(item, '已归还', '异常处理完成：' + String(note).trim());
  save(data);
  return { ok: true, msg: '异常已处理，借用流程结束' };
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

/* ================= 异常待办（实验室使用） ================= */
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

export function resetMock() {
  localStorage.removeItem(KEY);
}
