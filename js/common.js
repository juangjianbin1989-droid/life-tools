// 生活小工具 - 共享小助手（原创手写）
// 提供 localStorage 读写、HTML 转义、金额格式化、轻提示等通用函数。

// 简写选择器
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/** 从 localStorage 读 JSON，读不到或解析失败返回 fallback */
function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

/** 把对象存进 localStorage */
function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

/** 生成唯一 id：时间戳 + 随机串 */
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

/** 转义用户输入，防止 HTML 注入 */
function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

/** 金额格式化：¥1,234.56 */
function fmtMoney(n) {
  return '¥' + Number(n || 0).toLocaleString('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/** 今天日期，格式 YYYY-MM-DD（本地时区） */
function todayStr(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** 本月，格式 YYYY-MM */
function thisMonthStr(d = new Date()) {
  return todayStr(d).slice(0, 7);
}

/** 把 YYYY-MM-DD 解析为本地日期（避免时区偏差） */
function parseDate(str) {
  const [y, m, d] = str.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/** 两个 YYYY-MM-DD 日期相差天数（b - a） */
function diffDays(a, b) {
  const ms = parseDate(b) - parseDate(a);
  return Math.round(ms / 86400000);
}

/** 底部轻提示，2 秒后自动消失 */
function toast(msg) {
  let t = $('#toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2000);
}
