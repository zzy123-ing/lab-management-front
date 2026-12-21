/* 实验室管理系统 模拟数据层
   存储键：lab_mock_data_v1
   与 js/api.js 一一对应，页面不直接调用本文件 */

const MOCK_KEY = 'lab_mock_data_v1';
const MOCK_VERSION = 5;
const DEFAULT_TEACHER = '张赞杨';

const ROLE_LIST = [
  { value: 'teacher', label: '教师' },
  { value: 'dean', label: '院长' },
  { value: 'admin', label: '二级管理员' },
  { value: 'super_admin', label: '超级管理员' }
];

const LAB_ATTR_LIST = ['教学', '科研'];
const LAB_STATUS_LIST = ['可申请', '已占用', '维护中', '停用'];
const PLAN_TYPES = ['开放时段', '教学占用', '计划维护', '临时关闭'];
const BOOKING_STATUS_LIST = ['待审核', '已通过', '已驳回', '已撤回', '已取消', '已失效', '待使用确认', '待异常处理', '已结束'];
const BOOKING_CATEGORY_LIST = ['课程教学', '实验教学', '科研实验', '竞赛训练', '其他'];
const BOOKING_SOURCE_LIST = ['教师本人申请', '教师代学生班级申请'];
const LAB_REQUEST_STATUS_LIST = ['待审批', '已通过', '已驳回'];
const BORROW_STATUS_LIST = ['待审批', '待交付', '借用中', '逾期', '已归还', '异常待处理'];
const BORROW_CATEGORY_LIST = ['课程实验', '科研项目', '竞赛训练', '其他'];
const CONDITION_LIST = ['正常', '损坏', '维修中', '停用'];
const MESSAGE_TYPES = ['审批结果', '预约变更', '借用审批', '用后确认', '系统通知'];
const USE_CONFIRM_ITEMS = [
  { key: 'area', label: '场地及桌椅已复原' },
  { key: 'device', label: '设备及配件已归位' },
  { key: 'clean', label: '清洁及离场检查已完成' }
];

function pad2(n) {
  return String(n).padStart(2, '0');
}

function nowStr() {
  const d = new Date();
  return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) +
    ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
}

function normDT(v) {
  if (!v) return '';
  return String(v).replace('T', ' ').slice(0, 16);
}

function toMin(t) {
  const p = String(t || '00:00').split(':');
  return Number(p[0] || 0) * 60 + Number(p[1] || 0);
}

function overlap(s1, e1, s2, e2) {
  return toMin(s1) < toMin(e2) && toMin(s2) < toMin(e1);
}

function addTimeline(obj, status, role, note) {
  if (!Array.isArray(obj.timeline)) obj.timeline = [];
  obj.timeline.push({ status: status, role: role || '', note: note || '', time: nowStr() });
}

function buildSeed() {
  return {
    version: MOCK_VERSION,
    seq: { lab: 5, plan: 4, labRequest: 2002, booking: 1006, exception: 2001, equipment: 6, borrow: 2004, msg: 7 },
    labs: [
      { id: 'L001', name: '软件工程实验室', attr: '教学', location: 'A301', capacity: 40, purpose: 'Java、前端与软件工程课程实训', status: '可申请', manager: '陈老师', openTime: '工作日 08:00-17:40', createdAt: '2026-09-01 09:00' },
      { id: 'L002', name: '网络技术实验室', attr: '教学', location: 'A305', capacity: 32, purpose: '网络组网、路由交换与协议分析实验', status: '可申请', manager: '王老师', openTime: '工作日 08:00-17:40', createdAt: '2026-09-01 09:10' },
      { id: 'L003', name: '人工智能实验室', attr: '科研', location: 'B208', capacity: 24, purpose: '机器学习、计算机视觉算法研究', status: '维护中', manager: '刘老师', openTime: '预约开放', createdAt: '2026-09-02 10:00' },
      { id: 'L004', name: '单片机实验室', attr: '教学', location: 'B106', capacity: 36, purpose: '嵌入式系统与单片机课程实验', status: '可申请', manager: '赵老师', openTime: '工作日 08:00-17:40', createdAt: '2026-09-02 10:20' },
      { id: 'L005', name: '数据库实验室', attr: '教学', location: 'A402', capacity: 40, purpose: '数据库原理与SQL实训', status: '已占用', manager: '陈老师', openTime: '工作日 08:00-17:40', createdAt: '2026-09-03 08:40' }
    ],
    labPlans: [
      { id: 'LP001', labId: 'L001', labName: '软件工程实验室', type: '教学占用', date: '2026-12-22', start: '08:00', end: '11:40', note: '软件工程24-1 前端综合实训', createdAt: '2026-12-16 09:00' },
      { id: 'LP002', labId: 'L003', labName: '人工智能实验室', type: '计划维护', date: '2026-12-20', start: '09:00', end: '17:00', note: 'GPU服务器检修与系统重装', createdAt: '2026-12-15 16:00' },
      { id: 'LP003', labId: 'L005', labName: '数据库实验室', type: '教学占用', date: '2026-12-21', start: '13:30', end: '16:00', note: '数据库原理课程实验', createdAt: '2026-12-14 11:00' },
      { id: 'LP004', labId: 'L002', labName: '网络技术实验室', type: '临时关闭', date: '2026-12-23', start: '08:00', end: '17:40', note: '交换机固件升级', createdAt: '2026-12-18 15:20' }
    ],
    labRequests: [
      {
        id: 'R2001', name: '大数据分析实验室', attr: '科研', location: 'B310', capacity: 30,
        purpose: '面向科研项目的数据清洗与建模分析', applicant: '李老师', applyTime: '2026-12-16 10:20',
        status: '待审批', rejectReason: '',
        timeline: [
          { status: '待审批', role: '教师', note: '提交实验室创建申请', time: '2026-12-16 10:20' }
        ]
      },
      {
        id: 'R2002', name: '物联网创新实验室', attr: '科研', location: 'B312', capacity: 20,
        purpose: '物联网竞赛训练与作品调试', applicant: '孙老师', applyTime: '2026-12-10 14:00',
        status: '已驳回', rejectReason: '现有场地已满足同类需求，建议先使用单片机实验室开展训练',
        timeline: [
          { status: '待审批', role: '教师', note: '提交实验室创建申请', time: '2026-12-10 14:00' },
          { status: '已驳回', role: '院长', note: '现有场地已满足同类需求', time: '2026-12-11 09:30' }
        ]
      }
    ],
    bookings: [
      {
        id: 'B1001', labId: 'L001', labName: '软件工程实验室', teacher: DEFAULT_TEACHER,
        source: '教师代学生班级申请', className: '软件工程24-1',
        date: '2026-12-22', start: '08:00', end: '11:40',
        category: '课程教学', purpose: '前端综合实训现场指导', people: 38,
        contact: DEFAULT_TEACHER, phone: '13800000001', status: '待审核',
        applyTime: '2026-12-16 09:10', rejectReason: '', useConfirm: null, exceptionId: '',
        timeline: [{ status: '待审核', role: '教师', note: '提交预约申请', time: '2026-12-16 09:10' }]
      },
      {
        id: 'B1002', labId: 'L001', labName: '软件工程实验室', teacher: DEFAULT_TEACHER,
        source: '教师本人申请', className: '',
        date: '2026-12-18', start: '14:00', end: '16:00',
        category: '实验教学', purpose: 'Web前端交互实验课', people: 36,
        contact: DEFAULT_TEACHER, phone: '13800000001', status: '待异常处理',
        applyTime: '2026-12-12 10:00', rejectReason: '', exceptionId: 'EX2001',
        useConfirm: {
          area: '是', device: '是', clean: '否',
          exceptionNote: '投影仪遥控器缺失，已向管理员报备', confirmTime: '2026-12-18 16:12'
        },
        timeline: [
          { status: '待审核', role: '教师', note: '提交预约申请', time: '2026-12-12 10:00' },
          { status: '已通过', role: '院长', note: '同意使用', time: '2026-12-12 15:30' },
          { status: '待使用确认', role: '系统', note: '预约时段已结束，等待教师使用后确认', time: '2026-12-18 16:00' },
          { status: '待异常处理', role: '教师', note: '提交用后确认，存在未复原项', time: '2026-12-18 16:12' }
        ]
      },
      {
        id: 'B1003', labId: 'L002', labName: '网络技术实验室', teacher: DEFAULT_TEACHER,
        source: '教师本人申请', className: '',
        date: '2026-12-19', start: '09:00', end: '11:00',
        category: '实验教学', purpose: '路由交换配置实验', people: 30,
        contact: DEFAULT_TEACHER, phone: '13800000001', status: '待使用确认',
        applyTime: '2026-12-13 09:20', rejectReason: '', useConfirm: null, exceptionId: '',
        timeline: [
          { status: '待审核', role: '教师', note: '提交预约申请', time: '2026-12-13 09:20' },
          { status: '已通过', role: '院长', note: '同意使用', time: '2026-12-13 14:00' },
          { status: '待使用确认', role: '系统', note: '预约时段已结束，等待教师使用后确认', time: '2026-12-19 11:00' }
        ]
      },
      {
        id: 'B1004', labId: 'L004', labName: '单片机实验室', teacher: DEFAULT_TEACHER,
        source: '教师本人申请', className: '',
        date: '2026-12-24', start: '13:30', end: '16:00',
        category: '竞赛训练', purpose: '电子设计竞赛作品调试', people: 12,
        contact: DEFAULT_TEACHER, phone: '13800000001', status: '已通过',
        applyTime: '2026-12-17 10:00', rejectReason: '', useConfirm: null, exceptionId: '',
        timeline: [
          { status: '待审核', role: '教师', note: '提交预约申请', time: '2026-12-17 10:00' },
          { status: '已通过', role: '院长', note: '同意使用', time: '2026-12-17 16:20' }
        ]
      },
      {
        id: 'B1005', labId: 'L002', labName: '网络技术实验室', teacher: DEFAULT_TEACHER,
        source: '教师代学生班级申请', className: '网络工程24-1',
        date: '2026-12-20', start: '08:00', end: '10:00',
        category: '课程教学', purpose: '网络协议分析课', people: 32,
        contact: DEFAULT_TEACHER, phone: '13800000001', status: '已驳回',
        applyTime: '2026-12-14 08:30', rejectReason: '该时段已安排路由交换课程教学占用，请调整时间',
        useConfirm: null, exceptionId: '',
        timeline: [
          { status: '待审核', role: '教师', note: '提交预约申请', time: '2026-12-14 08:30' },
          { status: '已驳回', role: '院长', note: '该时段已被教学占用', time: '2026-12-14 11:00' }
        ]
      },
      {
        id: 'B1006', labId: 'L003', labName: '人工智能实验室', teacher: DEFAULT_TEACHER,
        source: '教师本人申请', className: '',
        date: '2026-12-12', start: '14:00', end: '17:00',
        category: '科研实验', purpose: '目标检测模型训练', people: 8,
        contact: DEFAULT_TEACHER, phone: '13800000001', status: '已结束',
        applyTime: '2026-12-08 09:00', rejectReason: '', exceptionId: '',
        useConfirm: {
          area: '是', device: '是', clean: '是', exceptionNote: '', confirmTime: '2026-12-12 17:05'
        },
        timeline: [
          { status: '待审核', role: '教师', note: '提交预约申请', time: '2026-12-08 09:00' },
          { status: '已通过', role: '院长', note: '同意使用', time: '2026-12-08 15:00' },
          { status: '待使用确认', role: '系统', note: '预约时段已结束，等待教师使用后确认', time: '2026-12-12 17:00' },
          { status: '已结束', role: '教师', note: '使用后确认通过，流程结束', time: '2026-12-12 17:05' }
        ]
      }
    ],
    exceptions: [
      {
        id: 'EX2001', bookingId: 'B1002', labId: 'L001', labName: '软件工程实验室',
        teacher: DEFAULT_TEACHER, desc: '投影仪遥控器缺失，已向管理员报备',
        reportTime: '2026-12-18 16:12', status: '待处理', handleResult: '', handleTime: '', handler: ''
      }
    ],
    equipments: [
      { id: 'E001', assetNo: 'SB-2024-001', name: '数字示波器', labId: 'L001', labName: '软件工程实验室', location: 'A301 器材柜1', total: 10, available: 10, condition: '正常', borrowable: true, remark: '含探头与说明书' },
      { id: 'E002', assetNo: 'SB-2024-002', name: '网络交换机', labId: 'L002', labName: '网络技术实验室', location: 'A305 机柜A', total: 8, available: 8, condition: '正常', borrowable: true, remark: '24口千兆' },
      { id: 'E003', assetNo: 'SB-2024-003', name: '开发板套件', labId: 'L004', labName: '单片机实验室', location: 'B106 器材柜2', total: 20, available: 15, condition: '正常', borrowable: true, remark: '含下载器与杜邦线' },
      { id: 'E004', assetNo: 'SB-2024-004', name: '投影仪', labId: 'L001', labName: '软件工程实验室', location: 'A301 讲台', total: 4, available: 0, condition: '正常', borrowable: true, remark: '已全部借出' },
      { id: 'E005', assetNo: 'SB-2024-005', name: 'GPU服务器', labId: 'L003', labName: '人工智能实验室', location: 'B208 机房', total: 2, available: 0, condition: '维修中', borrowable: false, remark: '维修期间不可借用' },
      { id: 'E006', assetNo: 'SB-2024-006', name: '高精度万用表', labId: 'L002', labName: '网络技术实验室', location: 'A305 器材柜3', total: 10, available: 0, condition: '损坏', borrowable: false, remark: '待厂家检测' }
    ],
    borrowRequests: [
      {
        id: 'BR2001', teacher: DEFAULT_TEACHER, labId: 'L001', labName: '软件工程实验室',
        items: [{ equipId: 'E001', name: '数字示波器', qty: 2 }],
        purpose: '信号与系统课程实验示波器借用', category: '课程实验',
        planPickTime: '2026-12-23 09:00', planReturnTime: '2026-12-26 17:00',
        applyTime: '2026-12-17 09:30', status: '待审批', rejectReason: '',
        deliverTime: '', handoverCondition: '', returnTime: '', acceptResult: '', conditionAfter: '',
        timeline: [{ status: '待审批', role: '教师', note: '提交借用申请', time: '2026-12-17 09:30' }]
      },
      {
        id: 'BR2002', teacher: DEFAULT_TEACHER, labId: 'L001', labName: '软件工程实验室',
        items: [{ equipId: 'E001', name: '数字示波器', qty: 3 }],
        purpose: '电子设计竞赛作品联合调试', category: '竞赛训练',
        planPickTime: '2026-12-22 08:30', planReturnTime: '2026-12-22 17:00',
        applyTime: '2026-12-16 15:00', status: '待交付', rejectReason: '',
        deliverTime: '', handoverCondition: '', returnTime: '', acceptResult: '', conditionAfter: '',
        timeline: [
          { status: '待审批', role: '教师', note: '提交借用申请', time: '2026-12-16 15:00' },
          { status: '待交付', role: '院长', note: '同意借用，等待管理员交付', time: '2026-12-16 17:10' }
        ]
      },
      {
        id: 'BR2003', teacher: DEFAULT_TEACHER, labId: 'L004', labName: '单片机实验室',
        items: [{ equipId: 'E003', name: '开发板套件', qty: 5 }],
        purpose: '嵌入式课程综合设计', category: '课程实验',
        planPickTime: '2026-12-01 09:00', planReturnTime: '2026-12-15 17:00',
        applyTime: '2026-11-28 10:00', status: '借用中', rejectReason: '',
        deliverTime: '2026-12-01 09:10', handoverCondition: '正常', returnTime: '', acceptResult: '', conditionAfter: '',
        timeline: [
          { status: '待审批', role: '教师', note: '提交借用申请', time: '2026-11-28 10:00' },
          { status: '待交付', role: '院长', note: '同意借用，等待管理员交付', time: '2026-11-28 16:00' },
          { status: '借用中', role: '二级管理员', note: '已完成交付，交接状况正常', time: '2026-12-01 09:10' }
        ]
      },
      {
        id: 'BR2004', teacher: DEFAULT_TEACHER, labId: 'L002', labName: '网络技术实验室',
        items: [{ equipId: 'E002', name: '网络交换机', qty: 2 }],
        purpose: '网络工程课程实验', category: '课程实验',
        planPickTime: '2026-12-05 09:00', planReturnTime: '2026-12-10 17:00',
        applyTime: '2026-12-03 09:00', status: '已归还', rejectReason: '',
        deliverTime: '2026-12-05 09:05', handoverCondition: '正常',
        returnTime: '2026-12-10 15:20', acceptResult: '合格', conditionAfter: '正常',
        timeline: [
          { status: '待审批', role: '教师', note: '提交借用申请', time: '2026-12-03 09:00' },
          { status: '待交付', role: '院长', note: '同意借用，等待管理员交付', time: '2026-12-03 14:00' },
          { status: '借用中', role: '二级管理员', note: '已完成交付，交接状况正常', time: '2026-12-05 09:05' },
          { status: '已归还', role: '二级管理员', note: '归还验收合格，设备已回库', time: '2026-12-10 15:20' }
        ]
      }
    ],
    messages: [
      { id: 'M001', type: '审批结果', toRole: 'teacher', title: '预约申请已驳回', content: '您提交的网络技术实验室 12-20 08:00-10:00 预约已驳回：该时段已安排路由交换课程教学占用，请调整时间。', time: '2026-12-14 11:00', read: false, link: '../pages/my-booking.html' },
      { id: 'M002', type: '预约变更', toRole: 'teacher', title: '预约待使用确认', content: '网络技术实验室 12-19 09:00-11:00 的预约已结束，请及时完成使用后确认。', time: '2026-12-19 11:00', read: false, link: '../pages/use-confirm.html' },
      { id: 'M003', type: '借用审批', toRole: 'teacher', title: '借用设备已逾期', content: '借用单 BR2003 的开发板套件 5 套已超过应还时间 2026-12-15 17:00，请尽快归还。', time: '2026-12-16 08:00', read: false, link: '../pages/equipment-list.html' },
      { id: 'M004', type: '用后确认', toRole: 'teacher', title: '用后确认存在异常项', content: '软件工程实验室 12-18 的使用后确认提交了“清洁及离场检查未完成”，已转管理员处理。', time: '2026-12-18 16:12', read: true, link: '../pages/booking-detail.html' },
      { id: 'M005', type: '审批结果', toRole: 'dean', title: '实验室创建申请待审批', content: '李老师提交的“大数据分析实验室”创建申请等待审批。', time: '2026-12-16 10:20', read: false, link: '../pages/lab-approval.html' },
      { id: 'M006', type: '借用审批', toRole: 'dean', title: '设备借用申请待审批', content: '张赞杨提交的数字示波器 2 台借用申请等待审批。', time: '2026-12-17 09:30', read: false, link: '../pages/equipment-approval.html' },
      { id: 'M007', type: '用后确认', toRole: 'admin', title: '用后确认异常待处理', content: '软件工程实验室 12-18 用后确认存在异常：投影仪遥控器缺失，请及时处置。', time: '2026-12-18 16:12', read: false, link: '../pages/exception-todo.html' }
    ]
  };
}

function normalize(data) {
  const d = data || {};
  ['labs', 'labPlans', 'labRequests', 'bookings', 'exceptions', 'equipments', 'borrowRequests', 'messages'].forEach(function (k) {
    if (!Array.isArray(d[k])) d[k] = [];
  });
  if (!d.seq) d.seq = { lab: 5, plan: 4, labRequest: 2002, booking: 1006, exception: 2001, equipment: 6, borrow: 2004, msg: 7 };

  d.labs.forEach(function (l) {
    if (!l.status) l.status = '可申请';
    if (l.capacity === undefined) l.capacity = 0;
    if (!l.manager) l.manager = '';
    if (!l.openTime) l.openTime = '预约开放';
  });

  d.bookings.forEach(function (b) {
    if (!Array.isArray(b.timeline)) {
      b.timeline = [{ status: b.status || '待审核', role: '', note: '历史记录', time: b.applyTime || nowStr() }];
    }
    if (b.rejectReason === undefined) b.rejectReason = '';
    if (b.useConfirm === undefined) b.useConfirm = null;
    if (!b.exceptionId) b.exceptionId = '';
    if (!b.source) b.source = '教师本人申请';
    if (b.className === undefined) b.className = '';
  });

  d.labRequests.forEach(function (r) {
    if (!Array.isArray(r.timeline)) {
      r.timeline = [{ status: r.status || '待审批', role: '', note: '历史记录', time: r.applyTime || nowStr() }];
    }
    if (r.rejectReason === undefined) r.rejectReason = '';
  });

  d.equipments.forEach(function (e) {
    if (e.total === undefined) e.total = e.available || 0;
    if (e.available === undefined) e.available = 0;
    if (!e.condition) e.condition = '正常';
    if (!e.assetNo) e.assetNo = 'SB-' + e.id;
    if (!e.location) e.location = '';
    if (e.borrowable === undefined) e.borrowable = true;
    if (!e.labName) {
      const lab = d.labs.find(function (l) { return l.id === e.labId; });
      e.labName = lab ? lab.name : '';
    }
  });

  d.borrowRequests.forEach(function (b) {
    if (!Array.isArray(b.items)) b.items = [];
    if (!Array.isArray(b.timeline)) {
      b.timeline = [{ status: b.status || '待审批', role: '', note: '历史记录', time: b.applyTime || nowStr() }];
    }
    ['rejectReason', 'deliverTime', 'handoverCondition', 'returnTime', 'acceptResult', 'conditionAfter'].forEach(function (k) {
      if (b[k] === undefined) b[k] = '';
    });
    if (!b.labName) {
      const lab = d.labs.find(function (l) { return l.id === b.labId; });
      b.labName = lab ? lab.name : '';
    }
  });

  d.messages.forEach(function (m) {
    if (!m.type) m.type = '系统通知';
    if (!m.toRole) m.toRole = 'all';
    if (m.read === undefined) m.read = false;
    if (!m.link) m.link = '';
  });

  d.version = MOCK_VERSION;
  return d;
}

function loadData() {
  let raw = null;
  try {
    raw = JSON.parse(localStorage.getItem(MOCK_KEY) || 'null');
  } catch (e) {
    raw = null;
  }
  let data;
  if (!raw || !Array.isArray(raw.labs) || !raw.labs.length) {
    data = normalize(buildSeed());
  } else {
    data = normalize(raw);
  }
  saveData(data);
  return data;
}

function saveData(data) {
  localStorage.setItem(MOCK_KEY, JSON.stringify(data));
}

function resetMock() {
  localStorage.removeItem(MOCK_KEY);
  return loadData();
}

function nextId(data, key, prefix) {
  data.seq[key] = (data.seq[key] || 0) + 1;
  return prefix + data.seq[key];
}

function getRoleLabel(role) {
  const item = ROLE_LIST.find(function (r) { return r.value === role; });
  return item ? item.label : role || '';
}

function getLabOptions() {
  return loadData().labs.map(function (l) {
    return { value: l.id, label: l.name + '（' + l.location + '）' };
  });
}

function getLabs(filter) {
  const f = filter || {};
  let list = loadData().labs.slice();
  if (f.keyword) {
    const kw = String(f.keyword).trim();
    if (kw) list = list.filter(function (l) { return l.name.indexOf(kw) > -1 || l.location.indexOf(kw) > -1; });
  }
  if (f.attr) list = list.filter(function (l) { return l.attr === f.attr; });
  if (f.location) list = list.filter(function (l) { return l.location.indexOf(f.location) > -1; });
  if (f.minCapacity) list = list.filter(function (l) { return Number(l.capacity) >= Number(f.minCapacity); });
  if (f.status) list = list.filter(function (l) { return l.status === f.status; });
  return list;
}

function getLabById(id) {
  return loadData().labs.find(function (l) { return l.id === id; }) || null;
}

function addLab(payload) {
  const data = loadData();
  if (!payload.name) throw new Error('实验室名称不能为空');
  if (!payload.attr) throw new Error('请选择实验室属性');
  if (!payload.location) throw new Error('请填写实验室位置');
  if (!payload.capacity || Number(payload.capacity) <= 0) throw new Error('容量必须大于0');
  const exist = data.labs.some(function (l) { return l.location === payload.location && l.name === payload.name; });
  if (exist) throw new Error('同名实验室在同一位置已存在');
  const lab = {
    id: nextId(data, 'lab', 'L'),
    name: payload.name,
    attr: payload.attr,
    location: payload.location,
    capacity: Number(payload.capacity),
    purpose: payload.purpose || '',
    status: payload.status || '可申请',
    manager: payload.manager || '',
    openTime: payload.openTime || '预约开放',
    createdAt: nowStr()
  };
  data.labs.push(lab);
  saveData(data);
  return lab;
}

function updateLabInfo(id, patch) {
  const data = loadData();
  const lab = data.labs.find(function (l) { return l.id === id; });
  if (!lab) throw new Error('实验室不存在');
  if (patch.capacity !== undefined && Number(patch.capacity) <= 0) throw new Error('容量必须大于0');
  ['name', 'attr', 'location', 'capacity', 'purpose', 'manager', 'openTime'].forEach(function (k) {
    if (patch[k] !== undefined) lab[k] = k === 'capacity' ? Number(patch[k]) : patch[k];
  });
  saveData(data);
  return lab;
}

function setLabStatus(id, status) {
  const data = loadData();
  const lab = data.labs.find(function (l) { return l.id === id; });
  if (!lab) throw new Error('实验室不存在');
  if (LAB_STATUS_LIST.indexOf(status) < 0) throw new Error('状态不合法');
  lab.status = status;
  saveData(data);
  return lab;
}

function getLabPlans(labId) {
  const list = loadData().labPlans.slice();
  if (labId) return list.filter(function (p) { return p.labId === labId; });
  return list;
}

function addLabPlan(payload) {
  const data = loadData();
  const lab = data.labs.find(function (l) { return l.id === payload.labId; });
  if (!lab) throw new Error('请选择实验室');
  if (PLAN_TYPES.indexOf(payload.type) < 0) throw new Error('登记类型不合法');
  if (!payload.date) throw new Error('请选择日期');
  if (!payload.start || !payload.end) throw new Error('请填写起止时间');
  if (toMin(payload.end) <= toMin(payload.start)) throw new Error('结束时间必须晚于开始时间');
  const plan = {
    id: nextId(data, 'plan', 'LP'),
    labId: lab.id,
    labName: lab.name,
    type: payload.type,
    date: payload.date,
    start: payload.start,
    end: payload.end,
    note: payload.note || '',
    createdAt: nowStr()
  };
  data.labPlans.push(plan);
  if (payload.type === '临时关闭') lab.status = '停用';
  if (payload.type === '计划维护') lab.status = '维护中';
  saveData(data);
  return plan;
}

function removeLabPlan(id) {
  const data = loadData();
  const idx = data.labPlans.findIndex(function (p) { return p.id === id; });
  if (idx < 0) throw new Error('登记记录不存在');
  data.labPlans.splice(idx, 1);
  saveData(data);
  return true;
}

function getLabRequests(status) {
  let list = loadData().labRequests.slice();
  if (status) list = list.filter(function (r) { return r.status === status; });
  return list;
}

function getLabRequestById(id) {
  return loadData().labRequests.find(function (r) { return r.id === id; }) || null;
}

function addLabRequest(payload) {
  const data = loadData();
  if (!payload.name) throw new Error('实验室名称不能为空');
  if (!payload.attr) throw new Error('请选择实验室属性');
  if (!payload.location) throw new Error('请填写实验室位置');
  if (!payload.capacity || Number(payload.capacity) <= 0) throw new Error('容量必须大于0');
  const req = {
    id: nextId(data, 'labRequest', 'R'),
    name: payload.name,
    attr: payload.attr,
    location: payload.location,
    capacity: Number(payload.capacity),
    purpose: payload.purpose || '',
    applicant: payload.applicant || DEFAULT_TEACHER,
    applyTime: nowStr(),
    status: '待审批',
    rejectReason: '',
    timeline: []
  };
  addTimeline(req, '待审批', '教师', '提交实验室创建申请');
  data.labRequests.push(req);
  pushMessage({ toRole: 'dean', type: '审批结果', title: '实验室创建申请待审批', content: req.applicant + '提交的“' + req.name + '”创建申请等待审批。', link: '../pages/lab-approval.html' });
  saveData(data);
  return req;
}

function auditLabRequest(id, pass, reason) {
  const data = loadData();
  const req = data.labRequests.find(function (r) { return r.id === id; });
  if (!req) throw new Error('申请不存在');
  if (req.status !== '待审批') throw new Error('该申请已处理，请刷新后重试');
  if (!pass && !reason) throw new Error('驳回必须填写驳回原因');
  req.status = pass ? '已通过' : '已驳回';
  req.rejectReason = pass ? '' : reason;
  addTimeline(req, req.status, '院长', pass ? '审批通过' : '驳回：' + reason);
  pushMessage({ toRole: 'teacher', type: '审批结果', title: '创建申请' + req.status, content: '您提交的“' + req.name + '”创建申请' + req.status + (pass ? '。' : '：' + reason), link: '../pages/apply-lab.html' });
  saveData(data);
  return req;
}

function getBookings(filter) {
  const f = filter || {};
  let list = loadData().bookings.slice();
  if (f.teacher) list = list.filter(function (b) { return b.teacher === f.teacher; });
  if (f.status) list = list.filter(function (b) { return b.status === f.status; });
  if (f.labId) list = list.filter(function (b) { return b.labId === f.labId; });
  if (f.keyword) {
    const kw = String(f.keyword).trim();
    if (kw) list = list.filter(function (b) { return b.labName.indexOf(kw) > -1 || b.id.indexOf(kw) > -1 || b.purpose.indexOf(kw) > -1; });
  }
  return list.sort(function (a, b) { return a.date + a.start < b.date + b.start ? 1 : -1; });
}

function getBookingById(id) {
  return loadData().bookings.find(function (b) { return b.id === id; }) || null;
}

function findConflict(labId, date, start, end, excludeId) {
  const list = loadData().bookings.filter(function (b) {
    return b.labId === labId && b.date === date && b.id !== excludeId &&
      ['待审核', '已通过', '待使用确认'].indexOf(b.status) > -1;
  });
  return list.find(function (b) { return overlap(start, end, b.start, b.end); }) || null;
}

function validateBookingFields(payload) {
  if (!payload.labId) throw new Error('请选择实验室');
  if (!payload.date) throw new Error('请选择预约日期');
  if (!payload.start || !payload.end) throw new Error('请填写起止时间');
  if (toMin(payload.end) <= toMin(payload.start)) throw new Error('结束时间必须晚于开始时间');
  if (!payload.category) throw new Error('请选择用途类别');
  if (!payload.purpose) throw new Error('请填写用途说明');
  if (!payload.people || Number(payload.people) <= 0) throw new Error('参与人数必须大于0');
  if (!payload.contact) throw new Error('请填写联系人');
  if (!payload.phone || !/^1[3-9]\d{9}$/.test(String(payload.phone))) throw new Error('请填写正确的手机号');
  if (payload.source === '教师代学生班级申请' && !payload.className) throw new Error('班级代申请时班级为必填项');
}

function submitBooking(payload) {
  const data = loadData();
  validateBookingFields(payload);
  const lab = data.labs.find(function (l) { return l.id === payload.labId; });
  if (!lab) throw new Error('实验室不存在');
  if (lab.status === '停用') throw new Error('该实验室已停用，暂不可预约');
  const dup = data.bookings.some(function (b) {
    return b.teacher === (payload.teacher || DEFAULT_TEACHER) && b.labId === payload.labId &&
      b.date === payload.date && b.start === payload.start && b.end === payload.end &&
      ['待审核', '已通过', '待使用确认'].indexOf(b.status) > -1;
  });
  if (dup) throw new Error('相同时间段的预约已存在，请勿重复提交');
  const conflict = findConflict(payload.labId, payload.date, payload.start, payload.end, '');
  if (conflict) throw new Error('该时段已被占用（' + conflict.id + '），请更换时间');
  const booking = {
    id: nextId(data, 'booking', 'B'),
    labId: lab.id,
    labName: lab.name,
    teacher: payload.teacher || DEFAULT_TEACHER,
    source: payload.source || '教师本人申请',
    className: payload.className || '',
    date: payload.date,
    start: payload.start,
    end: payload.end,
    category: payload.category,
    purpose: payload.purpose,
    people: Number(payload.people),
    contact: payload.contact,
    phone: payload.phone,
    status: '待审核',
    applyTime: nowStr(),
    rejectReason: '',
    useConfirm: null,
    exceptionId: '',
    timeline: []
  };
  addTimeline(booking, '待审核', '教师', '提交预约申请');
  data.bookings.unshift(booking);
  pushMessage({ toRole: 'dean', type: '预约变更', title: '预约申请待审核', content: booking.teacher + '提交的' + booking.labName + ' ' + booking.date + ' ' + booking.start + '-' + booking.end + ' 预约等待审核。', link: '../pages/booking-audit.html' });
  saveData(data);
  return booking;
}

function withdrawBooking(id) {
  const data = loadData();
  const b = data.bookings.find(function (x) { return x.id === id; });
  if (!b) throw new Error('预约不存在');
  if (b.status !== '待审核') throw new Error('仅待审核状态可撤回');
  b.status = '已撤回';
  addTimeline(b, '已撤回', '教师', '教师撤回预约申请');
  saveData(data);
  return b;
}

function cancelBooking(id, reason) {
  const data = loadData();
  const b = data.bookings.find(function (x) { return x.id === id; });
  if (!b) throw new Error('预约不存在');
  if (b.status !== '已通过') throw new Error('仅已通过状态可取消');
  b.status = '已取消';
  b.rejectReason = reason || '';
  addTimeline(b, '已取消', '教师', reason ? '教师取消预约：' + reason : '教师取消预约');
  pushMessage({ toRole: 'dean', type: '预约变更', title: '预约已取消', content: b.id + ' ' + b.labName + ' ' + b.date + ' 的预约已被教师取消。', link: '../pages/booking-audit.html' });
  saveData(data);
  return b;
}

function changeBookingTime(id, date, start, end) {
  const data = loadData();
  const b = data.bookings.find(function (x) { return x.id === id; });
  if (!b) throw new Error('预约不存在');
  if (['待审核', '已通过'].indexOf(b.status) < 0) throw new Error('当前状态不可改期');
  if (!date || !start || !end) throw new Error('请填写新的日期与起止时间');
  if (toMin(end) <= toMin(start)) throw new Error('结束时间必须晚于开始时间');
  const conflict = findConflict(b.labId, date, start, end, b.id);
  if (conflict) throw new Error('该时段已被占用（' + conflict.id + '），请更换时间');
  const old = b.date + ' ' + b.start + '-' + b.end;
  b.date = date;
  b.start = start;
  b.end = end;
  b.status = '待审核';
  addTimeline(b, '待审核', '教师', '申请改期：' + old + ' → ' + date + ' ' + start + '-' + end);
  saveData(data);
  return b;
}

function auditBooking(id, pass, reason) {
  const data = loadData();
  const b = data.bookings.find(function (x) { return x.id === id; });
  if (!b) throw new Error('预约不存在');
  if (b.status !== '待审核') throw new Error('该预约已处理，请刷新后重试');
  if (!pass && !reason) throw new Error('驳回必须填写驳回原因');
  b.status = pass ? '已通过' : '已驳回';
  b.rejectReason = pass ? '' : reason;
  addTimeline(b, b.status, '院长', pass ? '审批通过' : '驳回：' + reason);
  pushMessage({ toRole: 'teacher', type: '审批结果', title: '预约' + b.status, content: b.id + ' ' + b.labName + ' ' + b.date + ' 的预约' + b.status + (pass ? '。' : '：' + reason), link: '../pages/my-booking.html' });
  saveData(data);
  return b;
}

function submitUseConfirm(id, answers) {
  const data = loadData();
  const b = data.bookings.find(function (x) { return x.id === id; });
  if (!b) throw new Error('预约不存在');
  if (['待使用确认', '已通过'].indexOf(b.status) < 0) throw new Error('当前状态不可提交使用后确认');
  const a = answers || {};
  const missing = USE_CONFIRM_ITEMS.filter(function (item) { return a[item.key] !== '是' && a[item.key] !== '否'; });
  if (missing.length) throw new Error('请完成全部检查项：' + missing.map(function (m) { return m.label; }).join('、'));
  const hasNo = USE_CONFIRM_ITEMS.some(function (item) { return a[item.key] === '否'; });
  if (hasNo && !a.exceptionNote) throw new Error('存在未复原项，必须填写异常说明');

  b.useConfirm = {
    area: a.area, device: a.device, clean: a.clean,
    exceptionNote: a.exceptionNote || '', confirmTime: nowStr()
  };

  if (hasNo) {
    b.status = '待异常处理';
    const ex = {
      id: nextId(data, 'exception', 'EX'),
      bookingId: b.id,
      labId: b.labId,
      labName: b.labName,
      teacher: b.teacher,
      desc: a.exceptionNote,
      reportTime: nowStr(),
      status: '待处理',
      handleResult: '',
      handleTime: '',
      handler: ''
    };
    data.exceptions.unshift(ex);
    b.exceptionId = ex.id;
    addTimeline(b, '待异常处理', '教师', '提交用后确认，存在未复原项，已生成异常单 ' + ex.id);
    pushMessage({ toRole: 'admin', type: '用后确认', title: '用后确认异常待处理', content: b.labName + ' ' + b.date + ' 用后确认存在异常：' + a.exceptionNote, link: '../pages/exception-todo.html' });
  } else {
    b.status = '已结束';
    addTimeline(b, '已结束', '教师', '使用后确认通过，流程结束');
  }
  saveData(data);
  return b;
}

function getExceptions(status) {
  let list = loadData().exceptions.slice();
  if (status) list = list.filter(function (e) { return e.status === status; });
  return list;
}

function getExceptionById(id) {
  return loadData().exceptions.find(function (e) { return e.id === id; }) || null;
}

function finishException(id, result) {
  const data = loadData();
  const ex = data.exceptions.find(function (e) { return e.id === id; });
  if (!ex) throw new Error('异常单不存在');
  if (ex.status === '已处理') throw new Error('该异常单已结案');
  if (!result) throw new Error('请填写处置结果');
  ex.status = '已处理';
  ex.handleResult = result;
  ex.handleTime = nowStr();
  ex.handler = '二级管理员';
  const b = data.bookings.find(function (x) { return x.id === ex.bookingId; });
  if (b) {
    b.status = '已结束';
    addTimeline(b, '已结束', '二级管理员', '异常处置完成：' + result);
    pushMessage({ toRole: 'teacher', type: '用后确认', title: '异常已处置', content: '您的预约 ' + b.id + ' 的异常单 ' + ex.id + ' 已结案：' + result, link: '../pages/booking-detail.html' });
  }
  saveData(data);
  return ex;
}

function getEquipState(e) {
  if (!e) return '';
  if (e.condition && e.condition !== '正常') return e.condition;
  if (e.borrowable === false) return '停用';
  if (Number(e.available) <= 0) return '已借完';
  return '可借';
}

function isBorrowable(e) {
  return !!e && e.condition === '正常' && e.borrowable !== false && Number(e.available) > 0;
}

function getEquipments(filter) {
  const f = filter || {};
  let list = loadData().equipments.slice();
  if (f.labId) list = list.filter(function (e) { return e.labId === f.labId; });
  if (f.keyword) {
    const kw = String(f.keyword).trim();
    if (kw) list = list.filter(function (e) { return e.name.indexOf(kw) > -1 || e.assetNo.indexOf(kw) > -1; });
  }
  if (f.state) {
    if (f.state === '可借') list = list.filter(function (e) { return isBorrowable(e); });
    else if (f.state === '不可借') list = list.filter(function (e) { return !isBorrowable(e); });
    else list = list.filter(function (e) { return getEquipState(e) === f.state; });
  }
  return list;
}

function getEquipmentById(id) {
  return loadData().equipments.find(function (e) { return e.id === id; }) || null;
}

function getEquipmentOptions(labId) {
  return getEquipments({ labId: labId }).filter(function (e) { return isBorrowable(e); }).map(function (e) {
    return { value: e.id, label: e.name + '（可借 ' + e.available + '）' };
  });
}

function addEquipment(payload) {
  const data = loadData();
  if (!payload.assetNo) throw new Error('请填写资产标识');
  if (!payload.name) throw new Error('请填写设备名称');
  if (!payload.labId) throw new Error('请选择所属实验室');
  if (!payload.total || Number(payload.total) <= 0) throw new Error('设备数量必须大于0');
  const dup = data.equipments.some(function (e) { return e.assetNo === payload.assetNo; });
  if (dup) throw new Error('资产标识已存在，不可重复登记');
  const lab = data.labs.find(function (l) { return l.id === payload.labId; });
  const eq = {
    id: nextId(data, 'equipment', 'E'),
    assetNo: payload.assetNo,
    name: payload.name,
    labId: payload.labId,
    labName: lab ? lab.name : '',
    location: payload.location || (lab ? lab.location : ''),
    total: Number(payload.total),
    available: payload.condition && payload.condition !== '正常' ? 0 : Number(payload.total),
    condition: payload.condition || '正常',
    borrowable: payload.borrowable === undefined ? true : !!payload.borrowable,
    remark: payload.remark || ''
  };
  data.equipments.push(eq);
  saveData(data);
  return eq;
}

function borrowedQty(equipId) {
  return loadData().borrowRequests.filter(function (b) {
    return ['待交付', '借用中'].indexOf(b.status) > -1;
  }).reduce(function (sum, b) {
    return sum + b.items.filter(function (it) { return it.equipId === equipId; })
      .reduce(function (s, it) { return s + Number(it.qty || 0); }, 0);
  }, 0);
}

function setEquipmentCondition(id, condition) {
  const data = loadData();
  const eq = data.equipments.find(function (e) { return e.id === id; });
  if (!eq) throw new Error('设备不存在');
  if (CONDITION_LIST.indexOf(condition) < 0) throw new Error('设备状况不合法');
  eq.condition = condition;
  if (condition === '正常') {
    eq.available = Math.max(0, Number(eq.total) - borrowedQty(id));
  } else {
    eq.available = 0;
  }
  saveData(data);
  return eq;
}

function getBorrowState(b) {
  if (!b) return '';
  if (b.status === '借用中' && b.planReturnTime && normDT(b.planReturnTime) < nowStr()) return '逾期';
  return b.status;
}

function getBorrowRequests(filter) {
  const f = filter || {};
  let list = loadData().borrowRequests.slice();
  if (f.teacher) list = list.filter(function (b) { return b.teacher === f.teacher; });
  if (f.status) list = list.filter(function (b) { return getBorrowState(b) === f.status || b.status === f.status; });
  return list;
}

function getBorrowRequestById(id) {
  return loadData().borrowRequests.find(function (b) { return b.id === id; }) || null;
}

function submitBorrowRequest(payload) {
  const data = loadData();
  const items = (payload.items || []).filter(function (it) { return it.equipId && Number(it.qty) > 0; });
  if (!items.length) throw new Error('请至少选择一件设备并填写数量');
  if (!payload.purpose) throw new Error('请填写借用用途');
  if (!payload.planPickTime) throw new Error('请选择预计领用时间');
  if (!payload.planReturnTime) throw new Error('请选择应还时间');
  if (normDT(payload.planReturnTime) <= normDT(payload.planPickTime)) throw new Error('应还时间必须晚于领用时间');

  let labId = '';
  const normalized = items.map(function (it) {
    const eq = data.equipments.find(function (e) { return e.id === it.equipId; });
    if (!eq) throw new Error('设备不存在');
    if (!labId) labId = eq.labId;
    if (eq.labId !== labId) throw new Error('一次借用只能选择同一实验室内的设备');
    if (!isBorrowable(eq)) throw new Error(eq.name + ' 当前不可借用（' + getEquipState(eq) + '）');
    if (Number(it.qty) > Number(eq.available)) throw new Error(eq.name + ' 可借数量不足，当前可借 ' + eq.available);
    return { equipId: eq.id, name: eq.name, qty: Number(it.qty) };
  });

  const lab = data.labs.find(function (l) { return l.id === labId; });
  const br = {
    id: nextId(data, 'borrow', 'BR'),
    teacher: payload.teacher || DEFAULT_TEACHER,
    labId: labId,
    labName: lab ? lab.name : '',
    items: normalized,
    purpose: payload.purpose,
    category: payload.category || '课程实验',
    planPickTime: normDT(payload.planPickTime),
    planReturnTime: normDT(payload.planReturnTime),
    applyTime: nowStr(),
    status: '待审批',
    rejectReason: '',
    deliverTime: '',
    handoverCondition: '',
    returnTime: '',
    acceptResult: '',
    conditionAfter: '',
    timeline: []
  };
  addTimeline(br, '待审批', '教师', '提交借用申请');
  data.borrowRequests.unshift(br);
  pushMessage({ toRole: 'dean', type: '借用审批', title: '设备借用申请待审批', content: br.teacher + '提交的' + br.items.map(function (i) { return i.name + ' ' + i.qty + ' 件'; }).join('、') + '借用申请等待审批。', link: '../pages/equipment-approval.html' });
  saveData(data);
  return br;
}

function auditBorrowRequest(id, pass, reason) {
  const data = loadData();
  const br = data.borrowRequests.find(function (b) { return b.id === id; });
  if (!br) throw new Error('借用单不存在');
  if (br.status !== '待审批') throw new Error('该借用单已处理，请刷新后重试');
  if (!pass && !reason) throw new Error('驳回必须填写驳回原因');
  br.status = pass ? '待交付' : '已驳回';
  br.rejectReason = pass ? '' : reason;
  addTimeline(br, br.status, '院长', pass ? '审批通过，等待管理员交付' : '驳回：' + reason);
  pushMessage({ toRole: 'teacher', type: '借用审批', title: '借用申请' + (pass ? '已通过' : '已驳回'), content: br.id + ' ' + br.items.map(function (i) { return i.name; }).join('、') + (pass ? ' 审批通过，请等待管理员交付。' : ' 已驳回：' + reason), link: '../pages/equipment-list.html' });
  if (pass) {
    pushMessage({ toRole: 'admin', type: '借用审批', title: '设备借用待交付', content: br.id + ' 已审批通过，请登记实际交付时间。', link: '../pages/borrow-handover.html' });
  }
  saveData(data);
  return br;
}

function deliverBorrow(id, payload) {
  const data = loadData();
  const br = data.borrowRequests.find(function (b) { return b.id === id; });
  if (!br) throw new Error('借用单不存在');
  if (br.status !== '待交付') throw new Error('仅待交付状态可登记交付');
  const p = payload || {};
  if (!p.deliverTime) throw new Error('请填写实际交付时间');
  if (!p.condition) throw new Error('请选择交接状况');
  const changed = [];
  br.items.forEach(function (it) {
    const eq = data.equipments.find(function (e) { return e.id === it.equipId; });
    if (!eq) return;
    if (Number(eq.available) < Number(it.qty)) {
      throw new Error(eq.name + ' 库存不足，无法交付（可借 ' + eq.available + '）');
    }
    eq.available = Number(eq.available) - Number(it.qty);
    if (Number(eq.available) === 0) changed.push(eq.name);
  });
  br.status = '借用中';
  br.deliverTime = normDT(p.deliverTime);
  br.handoverCondition = p.condition;
  addTimeline(br, '借用中', '二级管理员', '完成交付，交接状况：' + p.condition);
  pushMessage({ toRole: 'teacher', type: '借用审批', title: '设备已交付', content: br.id + ' 已由管理员交付，请按期归还（应还 ' + br.planReturnTime + '）。', link: '../pages/equipment-list.html' });
  saveData(data);
  return br;
}

function acceptReturn(id, payload) {
  const data = loadData();
  const br = data.borrowRequests.find(function (b) { return b.id === id; });
  if (!br) throw new Error('借用单不存在');
  const state = getBorrowState(br);
  if (['借用中', '逾期'].indexOf(state) < 0) throw new Error('仅借用中或逾期状态可归还验收');
  const p = payload || {};
  if (!p.returnTime) throw new Error('请填写实际归还时间');
  if (!p.accept) throw new Error('请选择验收结果');
  if (!p.conditionAfter) throw new Error('请选择归还后设备状况');
  br.returnTime = normDT(p.returnTime);
  br.acceptResult = p.accept;
  br.conditionAfter = p.conditionAfter;

  if (p.accept === '合格') {
    br.status = '已归还';
    br.items.forEach(function (it) {
      const eq = data.equipments.find(function (e) { return e.id === it.equipId; });
      if (!eq) return;
      if (p.conditionAfter !== '正常') {
        eq.condition = p.conditionAfter;
        eq.available = 0;
      } else {
        eq.condition = '正常';
        eq.available = Math.min(Number(eq.total), Number(eq.available) + Number(it.qty));
      }
    });
    addTimeline(br, '已归还', '二级管理员', '归还验收合格，设备已回库');
    pushMessage({ toRole: 'teacher', type: '借用审批', title: '归还验收合格', content: br.id + ' 的归还验收已完成，验收结果：合格。', link: '../pages/equipment-list.html' });
  } else {
    br.status = '异常待处理';
    br.items.forEach(function (it) {
      const eq = data.equipments.find(function (e) { return e.id === it.equipId; });
      if (!eq) return;
      eq.condition = p.conditionAfter === '正常' ? '损坏' : p.conditionAfter;
      eq.available = 0;
    });
    addTimeline(br, '异常待处理', '二级管理员', '归还验收不合格，设备状况：' + p.conditionAfter);
    pushMessage({ toRole: 'admin', type: '借用审批', title: '归还验收异常待处理', content: br.id + ' 归还验收不合格，请处置后结案。', link: '../pages/borrow-handover.html' });
    pushMessage({ toRole: 'teacher', type: '借用审批', title: '归还验收不合格', content: br.id + ' 归还验收不合格，设备状况：' + p.conditionAfter + '，等待管理员处置。', link: '../pages/equipment-list.html' });
  }
  saveData(data);
  return br;
}

function finishBorrowException(id, payload) {
  const data = loadData();
  const br = data.borrowRequests.find(function (b) { return b.id === id; });
  if (!br) throw new Error('借用单不存在');
  if (br.status !== '异常待处理') throw new Error('仅异常待处理状态可结案');
  const p = payload || {};
  if (!p.result) throw new Error('请填写处置结果');
  if (p.condition) {
    br.items.forEach(function (it) {
      const eq = data.equipments.find(function (e) { return e.id === it.equipId; });
      if (!eq) return;
      eq.condition = p.condition;
      if (p.condition === '正常') eq.available = Math.min(Number(eq.total), Number(eq.available) + Number(it.qty));
      else eq.available = 0;
    });
  }
  br.status = '已归还';
  br.conditionAfter = p.condition || br.conditionAfter;
  addTimeline(br, '已归还', '二级管理员', '异常已处置结案：' + p.result);
  saveData(data);
  return br;
}

function getMessages() {
  return loadData().messages.slice();
}

function listMessagesByRole(role, type) {
  let list = loadData().messages.filter(function (m) {
    return m.toRole === role || m.toRole === 'all';
  });
  if (type) list = list.filter(function (m) { return m.type === type; });
  return list.sort(function (a, b) { return a.time < b.time ? 1 : -1; });
}

function unreadCountByRole(role) {
  return listMessagesByRole(role).filter(function (m) { return !m.read; }).length;
}

function markMessageRead(id) {
  const data = loadData();
  const m = data.messages.find(function (x) { return x.id === id; });
  if (!m) return false;
  m.read = true;
  saveData(data);
  return true;
}

function readAllMessagesByRole(role) {
  const data = loadData();
  data.messages.forEach(function (m) {
    if (m.toRole === role || m.toRole === 'all') m.read = true;
  });
  saveData(data);
  return true;
}

function inferType(text) {
  const t = String(text || '');
  if (/借用|归还|领用|交付|验收|设备/.test(t)) return '借用审批';
  if (/用后|复原|异常说明|检查项/.test(t)) return '用后确认';
  if (/审批|驳回|通过|创建申请/.test(t)) return '审批结果';
  if (/预约|改期|取消|时段|占用/.test(t)) return '预约变更';
  return '系统通知';
}

function pushMessage(payload) {
  const data = loadData();
  const p = payload || {};
  const msg = {
    id: nextId(data, 'msg', 'M'),
    type: MESSAGE_TYPES.indexOf(p.type) > -1 ? p.type : inferType(p.title + ' ' + p.content),
    toRole: p.toRole || 'all',
    title: p.title || '系统通知',
    content: p.content || '',
    time: nowStr(),
    read: false,
    link: p.link || ''
  };
  data.messages.unshift(msg);
  saveData(data);
  return msg;
}

function getStats() {
  const data = loadData();
  return {
    labCount: data.labs.length,
    labPending: data.labRequests.filter(function (r) { return r.status === '待审批'; }).length,
    bookingPending: data.bookings.filter(function (b) { return b.status === '待审核'; }).length,
    bookingWaitConfirm: data.bookings.filter(function (b) { return b.status === '待使用确认'; }).length,
    exceptionPending: data.exceptions.filter(function (e) { return e.status === '待处理'; }).length,
    borrowPending: data.borrowRequests.filter(function (b) { return b.status === '待审批'; }).length,
    borrowWaitDeliver: data.borrowRequests.filter(function (b) { return b.status === '待交付'; }).length,
    borrowOverdue: data.borrowRequests.filter(function (b) { return getBorrowState(b) === '逾期'; }).length,
    equipmentCount: data.equipments.length
  };
}

loadData();
