'use strict';

/* ============================================================
   Questions & levels
   ============================================================ */

const QUESTIONS = [
  {
    cat:'日常', tag:'DAILY',
    q:'周末最理想的打开方式是？',
    options:['窝在家里，追剧点外卖','出门探店，逛吃一整天','去户外，散步吹风晒太阳','说走就走，来一场短途旅行'],
    talk:'下次约会，试着把两个人的「理想周末」各过一半。'
  },
  {
    cat:'情绪', tag:'MOOD',
    q:'TA 心情不好时，你更想怎么陪？',
    options:['安静待在旁边，需要时再开口','带 TA 去吃顿好吃的','讲点傻笑话，把 TA 逗笑','认真听 TA 吐槽，一起骂'],
    talk:'告诉 TA：你难过的时候，最希望我怎么陪你？'
  },
  {
    cat:'磨合', tag:'CONFLICT',
    q:'吵完架，你通常是？',
    options:['先低头，不想冷战','等 TA 先来找我','给个台阶，顺势和好','先冷静，过一会儿再谈'],
    talk:'约定一个「暂停暗号」，吵架时谁先说出它，谁就拥有一次拥抱。'
  },
  {
    cat:'浪漫', tag:'ROMANCE',
    q:'哪种小惊喜最戳你？',
    options:['手写的小纸条或信','突然出现的小礼物','偷偷计划好的约会','日常里的拥抱和夸奖'],
    talk:'这周给 TA 准备一个不贵但用心的小惊喜，看看会发生什么。'
  },
  {
    cat:'仪式感', tag:'RITUAL',
    q:'对纪念日，你的态度是？',
    options:['必须认真过，仪式感拉满','简单吃顿饭就很好','容易忘，但想起会补','不太在意形式，平时好就行'],
    talk:'聊聊彼此心里「仪式感」的满分样子，也许和你想的不一样。'
  },
  {
    cat:'边界', tag:'BOUNDARY',
    q:'TA 的手机响个不停，你会？',
    options:['完全不看，给足空间','好奇，但忍住不问','直接问是谁在找你','顺手拿起来看一眼'],
    talk:'把「哪些事希望对方主动说」聊清楚，比猜来猜去更省心。'
  },
  {
    cat:'旅行', tag:'TRAVEL',
    q:'一起出门旅行，你更想当？',
    options:['做攻略、订酒店的那个人','跟着走，负责开心','随机应变，走到哪算哪','负责拍照，记录一切'],
    talk:'下次旅行，一人负责一天，去体验对方的节奏。'
  },
  {
    cat:'生活', tag:'LIFE',
    q:'你理想中的家务分工是？',
    options:['严格五五分，清单说话','谁擅长什么就做什么','谁有空谁做，不计较','能交给机器或保洁就交出去'],
    talk:'列一张家务清单，各自认领最不讨厌的两项。'
  },
  {
    cat:'金钱', tag:'MONEY',
    q:'如果突然中了一百万，你第一反应是？',
    options:['先存起来，安全感最重要','立刻订机票，去旅行','把想买很久的东西全买了','告诉 TA，一起规划'],
    talk:'聊聊钱对你们各自意味着什么——安全感、自由，还是体验？'
  },
  {
    cat:'爱情', tag:'LOVE',
    q:'你觉得一段关系里最重要的是？',
    options:['信任，不猜来猜去','陪伴，一直在身边','新鲜感，永远有火花','共同成长，彼此成就'],
    talk:'问问 TA：最近一次觉得「被爱」，是什么时候？'
  },
  {
    cat:'安全感', tag:'SECURITY',
    q:'如果 TA 要和异性朋友单独吃饭，你会？',
    options:['完全 OK，谁还没个朋友','有点在意，但不会说','直接表达，让 TA 知道','希望 TA 提前跟我说一声'],
    talk:'约定一个让彼此都舒服的「异性朋友边界」，不用猜。'
  },
  {
    cat:'未来', tag:'FUTURE',
    q:'十年后，你脑海里的「我们」是？',
    options:['有房有猫，日子热气腾腾','二人世界，继续到处旅行','平平淡淡，柴米油盐','一起做成一件很酷的事'],
    talk:'各自画一画十年后的生活，然后交换看。'
  }
];

const LEVELS = [
  { title:'灵魂同频', chip:'PERFECT MATCH', desc:'十二道题，十二次同频。你们对生活的想象几乎重叠，连笑点都长在一起。记得偶尔制造一点不同，让心动有新的入口。' },
  { title:'心有灵犀', chip:'MATCH LEVEL 02', desc:'你们在大多数事情上都能对上频道。剩下的一两题不是不合，是留给彼此的新话题——原来你还会这样想。' },
  { title:'默契生长中', chip:'MATCH LEVEL 03', desc:'大方向一致，小细节各有主张。你们已经找到了舒服的相处节奏，接下来要做的，是把不同慢慢变成惊喜。' },
  { title:'互补型恋人', chip:'MATCH LEVEL 04', desc:'你们的答案一半重叠、一半交错。差异不是扣分项，它让你们的世界比一个人的更大。多问一句「为什么」，就多一点理解。' },
  { title:'反差萌搭档', chip:'MATCH LEVEL 05', desc:'你们像是两个不同星球的访客，却偏偏被彼此吸引。别急着改造对方，先去听听那些不一样答案背后的故事。' }
];

const QUESTION_COUNT = QUESTIONS.length;
const LETTERS = ['A','B','C','D'];
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const SESSION_KEY = 'tp_online_session_v1';
const NAME_KEY = 'tp_online_name_v1';

/* ============================================================
   DOM
   ============================================================ */

const $ = (selector) => document.querySelector(selector);

const screens = {
  home:$('#screen-home'),
  lobby:$('#screen-lobby'),
  quiz:$('#screen-quiz'),
  waiting:$('#screen-waiting'),
  result:$('#screen-result')
};

const el = {
  connBadge:$('#connBadge'),
  connText:$('#connText'),
  exitBtn:$('#exitBtn'),
  brandBtn:$('#brandBtn'),
  homeTitle:$('#homeTitle'),
  nameInput:$('#nameInput'),
  createBtn:$('#createBtn'),
  createPane:$('#createPane'),
  invitePane:$('#invitePane'),
  inviteCode:$('#inviteCode'),
  joinInviteBtn:$('#joinInviteBtn'),
  createInsteadBtn:$('#createInsteadBtn'),
  codeInput:$('#codeInput'),
  joinBtn:$('#joinBtn'),
  lobbyCode:$('#lobbyCode'),
  lobbyStatus:$('#lobbyStatus'),
  lobbyTitle:$('#lobbyTitle'),
  lobbyLead:$('#lobbyLead'),
  roomCode:$('#roomCode'),
  shareLink:$('#shareLink'),
  copyLinkBtn:$('#copyLinkBtn'),
  slotA:$('#slotA'),
  slotAAvatar:$('#slotAAvatar'),
  slotAName:$('#slotAName'),
  slotAStatus:$('#slotAStatus'),
  slotABadge:$('#slotABadge'),
  slotB:$('#slotB'),
  slotBAvatar:$('#slotBAvatar'),
  slotBName:$('#slotBName'),
  slotBStatus:$('#slotBStatus'),
  slotBBadge:$('#slotBBadge'),
  startBtn:$('#startBtn'),
  lobbyNote:$('#lobbyNote'),
  qCounter:$('#qCounter'),
  qCat:$('#qCat'),
  quizRoom:$('#quizRoom'),
  progressBar:$('#progressBar'),
  miniDots:$('#miniDots'),
  playerAvatar:$('#playerAvatar'),
  playerName:$('#playerName'),
  partnerPill:$('#partnerPill'),
  partnerMiniAvatar:$('#partnerMiniAvatar'),
  partnerProgress:$('#partnerProgress'),
  qGhost:$('#qGhost'),
  qLabelNum:$('#qLabelNum'),
  qTag:$('#qTag'),
  qText:$('#qText'),
  options:$('#options'),
  quizCard:$('#quizCard'),
  waitingTitle:$('#waitingTitle'),
  waitingLead:$('#waitingLead'),
  waitProgressText:$('#waitProgressText'),
  waitBar:$('#waitBar'),
  waitLock:$('#waitLock'),
  copyWaitBtn:$('#copyWaitBtn'),
  resultCode:$('#resultCode'),
  scoreRing:$('#scoreRing'),
  scoreNum:$('#scoreNum'),
  levelChip:$('#levelChip'),
  resultRoom:$('#resultRoom'),
  levelTitle:$('#levelTitle'),
  levelDesc:$('#levelDesc'),
  matchCount:$('#matchCount'),
  matchHearts:$('#matchHearts'),
  saveBtn:$('#saveBtn'),
  copyBtn:$('#copyBtn'),
  rematchBtn:$('#rematchBtn'),
  bestLabel:$('#bestLabel'),
  bestQ:$('#bestQ'),
  bestAnswer:$('#bestAnswer'),
  bestTip:$('#bestTip'),
  talkLabel:$('#talkLabel'),
  talkQ:$('#talkQ'),
  talkAnswer:$('#talkAnswer'),
  talkTip:$('#talkTip'),
  reviewToggle:$('#reviewToggle'),
  reviewList:$('#reviewList'),
  leaveDialog:$('#leaveDialog'),
  stayBtn:$('#stayBtn'),
  leaveConfirmBtn:$('#leaveConfirmBtn'),
  toast:$('#toast'),
  liveStatus:$('#liveStatus'),
  shareCanvas:$('#shareCanvas'),
  netBanner:$('#netBanner')
};

/* ============================================================
   App state
   ============================================================ */

const app = {
  ws:null,
  connected:false,
  reconnectTimer:null,
  reconnectAttempts:0,
  session:null,
  room:null,
  role:null,
  code:null,
  screen:'home',
  index:0,
  answers:new Array(QUESTION_COUNT).fill(null),
  locked:false,
  pending:null,
  advancing:false,
  answerTimer:null,
  advanceTimer:null,
  busyTimer:null,
  inviteCode:null,
  busy:false,
  renderedResultKey:null
};
const publicConfig = { publicUrl:null, lanUrls:[] };
let scoreRaf = 0;

/* ============================================================
   Small helpers
   ============================================================ */

function emptyAnswers(){
  return new Array(QUESTION_COUNT).fill(null);
}

function esc(value){
  return String(value).replace(/[&<>"']/g, (c) => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }[c]));
}

function initial(name){
  const chars = Array.from(String(name || '').trim());
  return chars[0] || '·';
}

function pad(n){
  return String(n).padStart(2, '0');
}

let toastTimer = null;
function showToast(message){
  el.toast.textContent = message;
  el.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.toast.classList.remove('show'), 2800);
}

function setLive(text){
  el.liveStatus.textContent = text;
}

function setTheme(role){
  document.body.dataset.turn = role === 'b' ? 'b' : 'a';
}

function showScreen(name){
  Object.entries(screens).forEach(([key, node]) => {
    const active = key === name;
    node.hidden = !active;
    node.classList.toggle('is-active', active);
  });
  app.screen = name;
  document.body.dataset.screen = name;
  el.exitBtn.hidden = name === 'home';
  el.exitBtn.textContent = name === 'result' ? '回首页' : '离开房间';
  if (name === 'home') {
    setTheme('a');
    document.title = '同频事务所 · 情侣默契测试 Online';
  }
  window.scrollTo({ top:0, left:0, behavior:'auto' });
}

function setConnection(state){
  const labels = { connecting:'连接中', online:'在线', offline:'重连中' };
  app.connected = state === 'online';
  el.connBadge.dataset.state = state;
  el.connText.textContent = labels[state] || '连接中';
  el.connBadge.setAttribute('aria-label', '连接状态：' + (labels[state] || '连接中'));
  el.netBanner.classList.toggle('show', state !== 'online' && Boolean(app.session || app.room));
  updateHomeControls();
  updateLobbyStart();
}

function setBusy(busy){
  app.busy = busy;
  updateHomeControls();
  updateLobbyStart();
  updateRematchButton();
}

function updateHomeControls(){
  const online = app.connected;
  const codeReady = el.codeInput.value.replace(/\D/g, '').length === 4;
  el.createBtn.disabled = !online || app.busy;
  el.joinBtn.disabled = !online || app.busy || !codeReady;
  el.joinInviteBtn.disabled = !online || app.busy;
}

function updateLobbyStart(){
  if (!el.startBtn) return;
  const room = app.room;
  if (!room || room.status !== 'lobby') {
    el.startBtn.disabled = true;
    return;
  }
  const a = room.players.a;
  const b = room.players.b;
  const ready = Boolean(a && b && a.connected && b.connected);
  el.startBtn.disabled = !ready || app.busy;
  if (app.busy) el.startBtn.textContent = '正在开始…';
  else if (!b) el.startBtn.textContent = '等待 TA 加入…';
  else if (!ready) el.startBtn.textContent = '等待 TA 回来…';
  else el.startBtn.textContent = '开始答题 →';

  if (el.lobbyNote){
    el.lobbyNote.textContent = ready
      ? '点击开始后，你们会同时进入答题；答完一起揭晓。'
      : (!b ? '把上面的链接发给 TA，等 TA 进来。' : '等 TA 重新连接后就可以开始。');
  }
}

function updateRematchButton(){
  if (!el.rematchBtn) return;
  const room = app.room;
  const otherRole = app.role === 'a' ? 'b' : 'a';
  const other = room && room.players ? room.players[otherRole] : null;
  const ready = Boolean(room && room.status === 'result' && other && other.connected && !app.busy);
  el.rematchBtn.disabled = !ready;
  el.rematchBtn.textContent = app.busy
    ? '正在重开…'
    : (ready ? '再来一局 ↻' : '等 TA 回来再开一局');
}

/* ============================================================
   URL / storage / copy
   ============================================================ */

function getRoomParam(){
  try {
    const pathMatch = window.location.pathname.match(/^\/room\/(\d{4})\/?$/);
    if (pathMatch) return pathMatch[1];
    const value = new URL(window.location.href).searchParams.get('room') || '';
    const digits = value.replace(/\D/g, '').slice(0, 4);
    return digits.length === 4 ? digits : '';
  } catch (err) {
    return '';
  }
}

function setUrlRoom(code){
  try {
    const url = new URL(window.location.href);
    url.pathname = code ? ('/room/' + code) : '/';
    url.search = '';
    url.hash = '';
    window.history.replaceState({}, '', url.toString());
  } catch (err) {
    /* ignore */
  }
}

function buildShareLink(){
  try {
    let base = window.location.origin;
    if (publicConfig.publicUrl){
      base = publicConfig.publicUrl;
    } else if ((window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') && publicConfig.lanUrls.length){
      base = publicConfig.lanUrls[0];
    }

    const url = new URL(base);
    const basePath = url.pathname.replace(/\/+$/, '');
    url.pathname = (basePath && basePath !== '/' ? basePath : '') + '/room/' + (app.code || '');
    url.search = '';
    url.hash = '';
    return url.toString();
  } catch (err) {
    return app.code ? ('/room/' + app.code) : '/';
  }
}

async function loadPublicConfig(){
  try {
    const response = await fetch('/api/config', { headers: { Accept:'application/json' } });
    if (!response.ok) return;
    const data = await response.json();
    publicConfig.publicUrl = data && data.publicUrl ? String(data.publicUrl).replace(/\/+$/, '') : null;
    publicConfig.lanUrls = data && Array.isArray(data.lanUrls) ? data.lanUrls.map(String) : [];
    if (app.room) updateRoomChrome(app.room);
  } catch (err) {
    /* static-only hosting: keep location.origin */
  }
}

function saveSession(){
  if (!app.session) return;
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(app.session));
  } catch (err) {
    /* ignore private mode */
  }
}

function loadSession(){
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw);
    if (!value || !/^\d{4}$/.test(String(value.code)) || !value.token) return null;
    return {
      code:String(value.code),
      token:String(value.token),
      role:value.role === 'b' ? 'b' : 'a',
      name:String(value.name || '')
    };
  } catch (err) {
    return null;
  }
}

function clearSession(){
  try { localStorage.removeItem(SESSION_KEY); } catch (err) { /* ignore */ }
}

function saveName(name){
  try { localStorage.setItem(NAME_KEY, name); } catch (err) { /* ignore */ }
}

function loadName(){
  try { return localStorage.getItem(NAME_KEY) || ''; } catch (err) { return ''; }
}

function fallbackCopy(text){
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.top = '0';
  ta.style.left = '-9999px';
  document.body.appendChild(ta);
  ta.select();
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch (err) {
    copied = false;
  }
  ta.remove();
  return copied;
}

function copyText(text){
  return new Promise((resolve) => {
    let settled = false;
    const finish = (ok) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(ok);
    };
    const timer = setTimeout(() => finish(fallbackCopy(text)), 900);

    if (navigator.clipboard && navigator.clipboard.writeText){
      try {
        navigator.clipboard.writeText(text).then(() => finish(true)).catch(() => finish(fallbackCopy(text)));
      } catch (err) {
        finish(fallbackCopy(text));
      }
    } else {
      finish(fallbackCopy(text));
    }
  });
}

function copyInviteLink(){
  if (!app.code){
    showToast('房间码还没准备好');
    return;
  }
  copyText(buildShareLink()).then((ok) => {
    showToast(ok ? '邀请链接已复制' : '复制失败，请手动复制链接');
  });
}

/* ============================================================
   WebSocket
   ============================================================ */

function wsUrl(){
  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  return protocol + '//' + window.location.host + '/ws';
}

function connect(){
  if (app.ws && (app.ws.readyState === WebSocket.CONNECTING || app.ws.readyState === WebSocket.OPEN)) {
    return;
  }
  setConnection('connecting');

  let ws;
  try {
    ws = new WebSocket(wsUrl());
  } catch (err) {
    setConnection('offline');
    scheduleReconnect();
    return;
  }
  app.ws = ws;

  ws.addEventListener('open', () => {
    if (app.ws !== ws) return;
    app.reconnectAttempts = 0;
    if (app.reconnectTimer){
      clearTimeout(app.reconnectTimer);
      app.reconnectTimer = null;
    }
    setConnection('online');
    if (app.session){
      sendWS({
        type:'rejoin',
        code:app.session.code,
        token:app.session.token
      });
    }
  });

  ws.addEventListener('message', (event) => {
    if (app.ws !== ws) return;
    let msg;
    try {
      msg = JSON.parse(event.data);
    } catch (err) {
      return;
    }
    handleMessage(msg);
  });

  ws.addEventListener('close', () => {
    if (app.ws !== ws) return;
    app.ws = null;
    clearTimeout(app.answerTimer);
    app.pending = null;
    app.locked = false;
    app.advancing = false;
    setConnection('offline');
    if (app.screen === 'quiz' && app.room) renderQuiz();
    scheduleReconnect();
  });

  ws.addEventListener('error', () => {
    // close will handle reconnect
  });
}

function scheduleReconnect(){
  if (app.reconnectTimer) return;
  const delay = Math.min(1000 * Math.pow(1.6, app.reconnectAttempts), 8000);
  app.reconnectAttempts += 1;
  app.reconnectTimer = setTimeout(() => {
    app.reconnectTimer = null;
    connect();
  }, delay);
}

function sendWS(message){
  if (!app.ws || app.ws.readyState !== WebSocket.OPEN){
    showToast('网络还没连上，稍等一下再试');
    return false;
  }
  try {
    app.ws.send(JSON.stringify(message));
    return true;
  } catch (err){
    showToast('发送失败，请重试');
    return false;
  }
}

function armBusyTimeout(message){
  clearTimeout(app.busyTimer);
  app.busyTimer = setTimeout(() => {
    if (!app.busy) return;
    app.busy = false;
    updateHomeControls();
    updateLobbyStart();
    updateRematchButton();
    showToast(message);
  }, 7000);
}

function handleMessage(msg){
  switch (msg.type){
    case 'created':
    case 'joined':
      handleSessionCreated(msg);
      break;
    case 'rejoined':
      handleRejoined(msg);
      break;
    case 'state':
      handleState(msg.room);
      break;
    case 'ack':
      handleAck(msg);
      break;
    case 'error':
      handleServerError(msg);
      break;
    case 'room_closed':
      handleRoomClosed(msg);
      break;
    case 'left':
      break;
    default:
      break;
  }
}

function handleSessionCreated(msg){
  app.session = {
    code:String(msg.code),
    token:String(msg.token),
    role:msg.role === 'b' ? 'b' : 'a',
    name:String(msg.name || '')
  };
  app.code = app.session.code;
  app.role = app.session.role;
  app.busy = false;
  clearTimeout(app.busyTimer);
  saveSession();
  saveName(app.session.name);
  setUrlRoom(app.code);
  updateHomeControls();
}

function handleRejoined(msg){
  if (!app.session) return;
  app.session.role = msg.role === 'b' ? 'b' : 'a';
  app.session.name = String(msg.name || app.session.name || '');
  app.role = app.session.role;
  app.code = String(msg.code || app.session.code);
  app.busy = false;
  clearTimeout(app.busyTimer);
  saveSession();
  updateHomeControls();
}

function handleState(room){
  if (!room || !room.code) return;
  clearTimeout(app.busyTimer);
  app.busy = false;

  app.room = room;
  app.role = room.you === 'b' ? 'b' : 'a';
  app.code = String(room.code);
  app.answers = Array.isArray(room.yourAnswers) ? room.yourAnswers.slice() : emptyAnswers();
  if (app.session){
    app.session.code = app.code;
    app.session.role = app.role;
    saveSession();
  }
  setTheme(app.role);
  setUrlRoom(app.code);
  updateRoomChrome(room);

  if (room.status === 'lobby'){
    const entering = app.screen !== 'lobby';
    app.index = 0;
    app.locked = false;
    app.advancing = false;
    app.pending = null;
    clearTimeout(app.answerTimer);
    clearTimeout(app.advanceTimer);
    if (scoreRaf) cancelAnimationFrame(scoreRaf);
    scoreRaf = 0;
    app.renderedResultKey = null;
    document.querySelectorAll('.confetti-heart').forEach((node) => node.remove());
    if (app.screen === 'result') showToast('新的一局开始了');
    renderLobby(room);
    showScreen('lobby');
    if (entering) setTimeout(() => el.lobbyTitle.focus({ preventScroll:true }), 80);
    return;
  }

  if (room.status === 'playing'){
    updatePartnerUI(room);
    if (app.screen === 'quiz'){
      if (!app.advancing && !app.pending){
        ensureQuizProgress();
      } else {
        renderDots();
      }
      return;
    }
    if (app.screen === 'waiting'){
      renderWaiting(room);
      return;
    }

    const next = app.answers.findIndex((value) => value === null);
    if (next === -1){
      showWaiting(room);
      return;
    }
    app.index = next;
    app.locked = false;
    app.advancing = false;
    app.pending = null;
    showScreen('quiz');
    renderQuiz();
    return;
  }

  if (room.status === 'result'){
    const key = resultKey(room);
    if (app.screen !== 'result' || app.renderedResultKey !== key){
      showScreen('result');
      renderResult(room);
    } else {
      updateRematchButton();
    }
  }
}

function handleAck(msg){
  clearTimeout(app.answerTimer);
  const index = Number(msg.index);
  if (!Number.isInteger(index) || index < 0 || index >= QUESTION_COUNT) return;
  app.answers[index] = Number(msg.choice);

  if (app.pending && app.pending.index === index){
    app.pending = null;
    app.advancing = true;
    app.locked = true;
    clearTimeout(app.advanceTimer);
    app.advanceTimer = setTimeout(() => advanceFrom(index), 320);
    renderDots();
    return;
  }

  if (app.screen === 'quiz' && !app.advancing && !app.pending){
    ensureQuizProgress();
  }
}

function handleServerError(msg){
  clearTimeout(app.busyTimer);
  app.busy = false;
  const message = msg.message || '出了点小问题，请重试';

  if ((msg.code === 'ROOM_NOT_FOUND' || msg.code === 'INVALID_TOKEN') && app.session){
    const code = app.session.code;
    clearSession();
    app.session = null;
    resetToHome(code);
    showToast(message);
    return;
  }

  if (app.pending){
    app.pending = null;
    app.locked = false;
    if (app.screen === 'quiz') renderQuiz();
  }

  updateHomeControls();
  updateLobbyStart();
  updateRematchButton();

  if (msg.code === 'INVALID_NAME' || msg.code === 'INVALID_CODE') el.nameInput.focus();
  showToast(message);
}

function handleRoomClosed(msg){
  clearSession();
  app.session = null;
  resetToHome(null);
  showToast(msg.message || '房间已结束');
}

/* ============================================================
   Home
   ============================================================ */

function getName(){
  const name = el.nameInput.value.trim().slice(0, 8);
  if (!name){
    showToast('先写下你的昵称吧');
    el.nameInput.focus();
    return null;
  }
  return name;
}

function createRoom(){
  if (app.busy) return;
  const name = getName();
  if (!name) return;
  if (!app.connected){
    showToast('网络还没连上，稍等一下');
    return;
  }
  app.busy = true;
  updateHomeControls();
  if (!sendWS({ type:'create', name })){
    setBusy(false);
    return;
  }
  armBusyTimeout('创建房间超时，请重试');
}

function joinRoom(code){
  if (app.busy) return;
  const roomCode = String(code || '').replace(/\D/g, '').slice(0, 4);
  if (roomCode.length !== 4){
    showToast('请输入 4 位房间码');
    el.codeInput.focus();
    return;
  }
  const name = getName();
  if (!name) return;
  if (!app.connected){
    showToast('网络还没连上，稍等一下');
    return;
  }
  app.busy = true;
  updateHomeControls();
  if (!sendWS({ type:'join', code:roomCode, name })){
    setBusy(false);
    return;
  }
  armBusyTimeout('加入房间超时，请重试');
}

function applyInvite(code){
  const roomCode = String(code || '').replace(/\D/g, '').slice(0, 4);
  if (roomCode.length !== 4){
    showCreatePane();
    return;
  }
  app.inviteCode = roomCode;
  el.inviteCode.textContent = roomCode;
  el.codeInput.value = roomCode;
  el.createPane.hidden = true;
  el.invitePane.hidden = false;
  setUrlRoom(roomCode);
  updateHomeControls();
}

function showCreatePane(){
  app.inviteCode = null;
  el.createPane.hidden = false;
  el.invitePane.hidden = true;
  el.codeInput.value = '';
  setUrlRoom(null);
  updateHomeControls();
}

/* ============================================================
   Lobby
   ============================================================ */

function updateRoomChrome(room){
  const code = room && room.code ? room.code : '';
  if (el.lobbyCode) el.lobbyCode.textContent = code || '0000';
  if (el.roomCode) el.roomCode.textContent = code || '0000';
  if (el.quizRoom) el.quizRoom.textContent = code || '0000';
  if (el.resultCode) el.resultCode.textContent = code || '0000';
  if (el.resultRoom) el.resultRoom.textContent = code ? ('房间 ' + code) : '房间';
  if (el.shareLink) el.shareLink.value = code ? buildShareLink() : '';
  if (code) document.title = '房间 ' + code + ' · 同频事务所';
}

function paintSlot(role, player, isYou){
  const isA = role === 'a';
  const slot = isA ? el.slotA : el.slotB;
  const avatar = isA ? el.slotAAvatar : el.slotBAvatar;
  const name = isA ? el.slotAName : el.slotBName;
  const status = isA ? el.slotAStatus : el.slotBStatus;
  const badge = isA ? el.slotABadge : el.slotBBadge;

  slot.className = 'player-slot' + (isYou ? ' is-you' : '');

  if (!player){
    slot.classList.add('is-empty');
    avatar.className = 'avatar slot-avatar-empty';
    avatar.textContent = '?';
    name.textContent = '等待加入';
    status.textContent = '把链接发给 TA';
    badge.textContent = 'WAITING';
    return;
  }

  if (!player.connected) slot.classList.add('is-offline');
  avatar.className = 'avatar ' + (isA ? 'avatar-a' : 'avatar-b');
  avatar.textContent = initial(player.name);
  name.textContent = player.name + (isYou ? '（你）' : '');
  status.textContent = player.connected
    ? (isA ? '已就位' : '已加入')
    : '等待重连…';
  badge.textContent = !player.connected ? 'OFFLINE' : (isA ? 'HOST' : 'GUEST');
}

function renderLobby(room){
  updateRoomChrome(room);
  paintSlot('a', room.players.a, app.role === 'a');
  paintSlot('b', room.players.b, app.role === 'b');

  const a = room.players.a;
  const b = room.players.b;
  const both = Boolean(a && b && a.connected && b.connected);
  const partner = app.role === 'a' ? b : a;

  if (el.lobbyStatus) el.lobbyStatus.textContent = both ? 'READY FOR TWO' : 'WAITING FOR TWO';

  if (both){
    el.lobbyTitle.innerHTML = '两个人都到齐了，<br>准备开始。';
    el.lobbyLead.textContent = '任意一方点击开始，你们会同时进入答题，然后各自用自己的节奏完成。';
  } else if (partner && !partner.connected){
    el.lobbyTitle.innerHTML = 'TA 暂时离开了，<br>等 TA 回来。';
    el.lobbyLead.textContent = '房间会保留 30 分钟，TA 重新连接后就可以继续。';
  } else if (app.role === 'a'){
    el.lobbyTitle.innerHTML = '房间开好了，<br>等 TA 进来。';
    el.lobbyLead.textContent = '把邀请链接发给 TA。两个人都到齐，就可以开始。';
  } else {
    el.lobbyTitle.innerHTML = '已经加入房间，<br>等房主一起开始。';
    el.lobbyLead.textContent = '房主已经在房间里了，你们可以一起开始。';
  }

  updateLobbyStart();
  setLive('房间 ' + room.code + '，' + (both ? '双方已到齐。' : '等待对方加入。'));
}

/* ============================================================
   Quiz
   ============================================================ */

function otherRole(){
  return app.role === 'a' ? 'b' : 'a';
}

function updatePartnerUI(room){
  const role = otherRole();
  const partner = room && room.players ? room.players[role] : null;
  const name = partner && partner.name ? partner.name : 'TA';
  el.partnerMiniAvatar.textContent = initial(name);
  el.partnerMiniAvatar.className = 'avatar ' + (role === 'a' ? 'avatar-a' : 'avatar-b');
  el.partnerPill.classList.toggle('is-offline', !partner || !partner.connected);

  if (!partner){
    el.partnerProgress.textContent = '等待 TA 加入';
  } else if (!partner.connected){
    el.partnerProgress.textContent = 'TA 离线了';
  } else if (partner.progress >= QUESTION_COUNT){
    el.partnerProgress.textContent = 'TA 已答完';
  } else {
    el.partnerProgress.textContent = 'TA 已答 ' + partner.progress + ' / ' + QUESTION_COUNT;
  }
}

function renderDots(){
  el.miniDots.innerHTML = QUESTIONS.map((_, i) => {
    const done = app.answers[i] !== null;
    const current = i === app.index;
    return '<span class="' + (done ? 'done ' : '') + (current ? 'current' : '') + '"></span>';
  }).join('');
}

function renderQuiz(){
  const room = app.room;
  if (!room) return;
  const q = QUESTIONS[app.index];
  if (!q) return;
  const answer = app.answers[app.index];
  const pendingChoice = app.pending && app.pending.index === app.index ? app.pending.choice : null;

  el.qCounter.textContent = pad(app.index + 1);
  el.qLabelNum.textContent = pad(app.index + 1);
  el.qGhost.textContent = pad(app.index + 1);
  el.qCat.textContent = q.cat;
  el.qTag.textContent = q.tag;
  el.qText.textContent = q.q;
  el.progressBar.style.width = (((app.index + 1) / QUESTION_COUNT) * 100) + '%';

  const me = room.players[app.role];
  if (me){
    el.playerAvatar.textContent = initial(me.name);
    el.playerAvatar.className = 'avatar ' + (app.role === 'a' ? 'avatar-a' : 'avatar-b');
    el.playerName.textContent = me.name;
  }
  updatePartnerUI(room);
  updateRoomChrome(room);
  renderDots();

  el.options.innerHTML = q.options.map((option, i) => {
    const selected = answer !== null ? answer === i : pendingChoice === i;
    const disabled = app.locked || answer !== null;
    return '<button class="option' + (selected ? ' is-selected' : '') + '" type="button"'
      + ' data-index="' + i + '" aria-pressed="' + selected + '"'
      + (disabled ? ' disabled' : '') + '>'
      + '<span class="letter">' + LETTERS[i] + '</span>'
      + '<span class="text">' + esc(option) + '</span>'
      + '<span class="mark" aria-hidden="true">✓</span>'
      + '</button>';
  }).join('');

  el.quizCard.classList.remove('is-entering');
  void el.quizCard.offsetWidth;
  el.quizCard.classList.add('is-entering');

  setLive('第 ' + (app.index + 1) + ' 题，共 ' + QUESTION_COUNT + ' 题。' + q.q);
  setTimeout(() => el.qText.focus({ preventScroll:true }), 80);
}

function selectOption(index){
  if (app.screen !== 'quiz' || app.locked) return;
  if (index < 0 || index >= QUESTIONS[app.index].options.length) return;
  if (app.answers[app.index] !== null) return;

  app.locked = true;
  app.pending = { index:app.index, choice:index };
  const buttons = el.options.querySelectorAll('.option');
  buttons.forEach((button, i) => {
    button.classList.toggle('is-selected', i === index);
    button.setAttribute('aria-pressed', String(i === index));
    button.disabled = true;
  });

  if (navigator.vibrate){
    try { navigator.vibrate(10); } catch (err){ /* ignore */ }
  }

  if (!sendWS({ type:'answer', index:app.index, choice:index })){
    app.pending = null;
    app.locked = false;
    renderQuiz();
    return;
  }

  clearTimeout(app.answerTimer);
  app.answerTimer = setTimeout(() => {
    if (!app.pending) return;
    app.pending = null;
    app.locked = false;
    showToast('网络有点慢，请再试一次');
    if (app.screen === 'quiz') renderQuiz();
  }, 6000);
}

function advanceFrom(index){
  app.advancing = false;
  if (app.screen !== 'quiz') return;
  if (app.index !== index) return;
  if (index < QUESTION_COUNT - 1){
    app.index = index + 1;
    app.locked = false;
    renderQuiz();
  } else {
    app.locked = false;
    showWaiting(app.room);
  }
}

function ensureQuizProgress(){
  if (app.screen !== 'quiz' || app.advancing || app.pending) return;
  if (app.answers[app.index] === null) return;
  const next = app.answers.findIndex((value) => value === null);
  if (next === -1){
    showWaiting(app.room);
    return;
  }
  app.index = next;
  app.locked = false;
  renderQuiz();
}

/* ============================================================
   Waiting
   ============================================================ */

function showWaiting(room){
  app.advancing = false;
  app.locked = false;
  app.pending = null;
  clearTimeout(app.answerTimer);
  showScreen('waiting');
  renderWaiting(room || app.room);
  setTimeout(() => el.waitingTitle.focus({ preventScroll:true }), 80);
}

function renderWaiting(room){
  if (!room) return;
  updateRoomChrome(room);
  const role = otherRole();
  const partner = room.players[role];
  const progress = partner ? Math.min(QUESTION_COUNT, partner.progress || 0) : 0;

  el.waitProgressText.textContent = progress + ' / ' + QUESTION_COUNT;
  el.waitBar.style.width = ((progress / QUESTION_COUNT) * 100) + '%';

  if (!partner){
    el.waitingLead.textContent = 'TA 还没有进入房间。把房间链接发给 TA 吧。';
    el.waitLock.textContent = '⏳ 等待 TA 加入';
  } else if (!partner.connected){
    el.waitingLead.textContent = 'TA 暂时离开了。等 TA 重新连接，结果会自动出现。';
    el.waitLock.textContent = '⏳ 等待 TA 重连';
  } else if (progress >= QUESTION_COUNT){
    el.waitingLead.textContent = 'TA 也答完了，正在揭晓你们的默契…';
    el.waitLock.textContent = '✨ 马上揭晓';
  } else {
    el.waitingLead.textContent = 'TA 正在答题。等 TA 也答完，结果会自动出现。';
    el.waitLock.textContent = '🔒 等 TA 一起揭晓';
  }
  setLive('你的 12 题已答完。TA 已答 ' + progress + ' 题。');
}

/* ============================================================
   Result
   ============================================================ */

function resultKey(room){
  const r = room && room.result;
  if (!r) return '';
  return room.code + '|' + r.count + '|' + r.answers.a.join('') + '|' + r.answers.b.join('');
}

function answerLine(name, choice, question, avatarClass){
  return '<div class="h-ans-line">'
    + '<span class="mini-avatar ' + avatarClass + '" aria-hidden="true">' + esc(initial(name)) + '</span>'
    + '<span><b>' + esc(name) + '</b> 选了「' + esc(question.options[choice]) + '」</span>'
    + '</div>';
}

function renderResult(room){
  const r = room && room.result;
  if (!r) return;
  const a = room.players.a ? room.players.a.name : 'A';
  const b = room.players.b ? room.players.b.name : 'B';

  app.renderedResultKey = resultKey(room);
  updateRoomChrome(room);
  el.resultRoom.textContent = a + ' × ' + b;

  let levelIndex = 4;
  if (r.count === QUESTION_COUNT) levelIndex = 0;
  else if (r.count >= 10) levelIndex = 1;
  else if (r.count >= 8) levelIndex = 2;
  else if (r.count >= 6) levelIndex = 3;
  const level = LEVELS[levelIndex];

  el.levelChip.textContent = level.chip;
  el.levelTitle.textContent = level.title;
  el.levelDesc.textContent = level.desc;
  el.matchCount.textContent = r.count;
  el.scoreRing.setAttribute('aria-label', '默契指数 ' + r.percent + '%，12 题中 ' + r.count + ' 题一致');
  el.matchHearts.innerHTML = r.matches.map((match) => (
    '<span class="' + (match ? 'filled' : '') + '" title="' + (match ? '同频' : '不同') + '">♥</span>'
  )).join('');

  const firstMatch = r.matches.findIndex(Boolean);
  const firstDiff = r.matches.findIndex((match) => !match);

  if (firstMatch >= 0){
    const q = QUESTIONS[firstMatch];
    el.bestLabel.innerHTML = '<span class="h-dot"></span>最默契的一题';
    el.bestQ.textContent = q.q;
    el.bestAnswer.innerHTML =
      '<div class="h-ans-line"><span class="mini-avatar a" aria-hidden="true">' + esc(initial(a)) + '</span>'
      + '<span><b>' + esc(a) + '</b> 和 <b>' + esc(b) + '</b> 都选了</span></div>'
      + '<div class="h-ans-line"><span class="mini-avatar both" aria-hidden="true">♥</span>'
      + '<span>「' + esc(q.options[r.answers.a[firstMatch]]) + '」</span></div>';
    el.bestTip.textContent = '这种不用商量的默契，记得偶尔也要说出口。';
  } else {
    el.bestLabel.innerHTML = '<span class="h-dot"></span>最意外的同频';
    el.bestQ.textContent = '一道都没对上，也是一种天赋';
    el.bestAnswer.innerHTML = '<div class="h-ans-line"><span class="mini-avatar both" aria-hidden="true">♡</span>'
      + '<span>你们像两条平行线，但偏偏选择了彼此。</span></div>';
    el.bestTip.textContent = '去听听对方的答案吧，那里有一个你还没认识的世界。';
  }

  if (firstDiff >= 0){
    const q = QUESTIONS[firstDiff];
    el.talkLabel.innerHTML = '<span class="h-dot"></span>最值得聊聊的一题';
    el.talkQ.textContent = q.q;
    el.talkAnswer.innerHTML = answerLine(a, r.answers.a[firstDiff], q, 'a')
      + answerLine(b, r.answers.b[firstDiff], q, 'b');
    el.talkTip.textContent = q.talk;
  } else {
    el.talkLabel.innerHTML = '<span class="h-dot"></span>下一题，一起写';
    el.talkQ.textContent = '你们把答案活成了同一种样子';
    el.talkAnswer.innerHTML = '<div class="h-ans-line"><span class="mini-avatar both" aria-hidden="true">✦</span>'
      + '<span>十二题全部同频，没有留下任何分歧。</span></div>';
    el.talkTip.textContent = '下一次，试试一起做一件谁都没做过的事，制造一点新的默契。';
  }

  el.reviewList.innerHTML = QUESTIONS.map((q, i) => {
    const match = r.matches[i];
    return '<article class="review-item ' + (match ? 'is-match' : 'is-diff') + '">'
      + '<div class="rev-top"><span class="rev-num">Q' + pad(i + 1) + '</span>'
      + '<span class="rev-badge">' + (match ? '✓ 同频' : '◇ 不同') + '</span></div>'
      + '<h4>' + esc(q.q) + '</h4>'
      + '<div class="rev-answers">'
      + '<div class="rev-line"><span class="mini-avatar a" aria-hidden="true">' + esc(initial(a)) + '</span>'
      + '<span><b>' + esc(a) + '</b>：' + esc(q.options[r.answers.a[i]]) + '</span></div>'
      + '<div class="rev-line"><span class="mini-avatar b" aria-hidden="true">' + esc(initial(b)) + '</span>'
      + '<span><b>' + esc(b) + '</b>：' + esc(q.options[r.answers.b[i]]) + '</span></div>'
      + '</div></article>';
  }).join('');

  el.reviewToggle.setAttribute('aria-expanded', 'false');
  el.reviewList.hidden = true;
  animateScore(r.percent);
  updateRematchButton();
  setTimeout(() => el.levelTitle.focus({ preventScroll:true }), 80);
  setLive('测试完成。你们的默契指数是 ' + r.percent + '%，12 题中 ' + r.count + ' 题一致。' + level.title + '。');

  if (!REDUCED) setTimeout(spawnConfetti, 240);
}

function animateScore(target){
  if (scoreRaf) cancelAnimationFrame(scoreRaf);
  if (REDUCED){
    el.scoreNum.textContent = target;
    el.scoreRing.style.setProperty('--p', target);
    return;
  }
  const duration = 1200;
  const start = performance.now();
  el.scoreNum.textContent = '0';
  el.scoreRing.style.setProperty('--p', 0);

  function tick(now){
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = target * eased;
    el.scoreNum.textContent = Math.round(value);
    el.scoreRing.style.setProperty('--p', value.toFixed(2));
    if (progress < 1){
      scoreRaf = requestAnimationFrame(tick);
    } else {
      scoreRaf = 0;
      el.scoreNum.textContent = target;
      el.scoreRing.style.setProperty('--p', target);
    }
  }
  scoreRaf = requestAnimationFrame(tick);
}

/* ============================================================
   Rematch / leave
   ============================================================ */

function rematch(){
  if (app.busy || !app.room || app.room.status !== 'result') return;
  app.busy = true;
  updateRematchButton();
  if (!sendWS({ type:'rematch' })){
    setBusy(false);
    return;
  }
  armBusyTimeout('重开超时，请重试');
}

function requestLeave(){
  if (app.screen === 'home') return;
  if (app.screen === 'result'){
    leaveCurrentRoom();
    return;
  }
  if (!el.leaveDialog.open) el.leaveDialog.showModal();
}

function leaveCurrentRoom(){
  if (app.code) sendWS({ type:'leave' });
  clearSession();
  app.session = null;
  resetToHome(null);
  showToast('已离开房间');
}

function resetToHome(inviteCode){
  clearTimeout(app.answerTimer);
  clearTimeout(app.advanceTimer);
  clearTimeout(app.busyTimer);
  if (scoreRaf) cancelAnimationFrame(scoreRaf);
  scoreRaf = 0;

  app.room = null;
  app.role = null;
  app.code = null;
  app.index = 0;
  app.answers = emptyAnswers();
  app.locked = false;
  app.pending = null;
  app.advancing = false;
  app.busy = false;
  app.renderedResultKey = null;

  showScreen('home');
  el.reviewToggle.setAttribute('aria-expanded', 'false');
  el.reviewList.hidden = true;
  if (inviteCode) applyInvite(inviteCode);
  else showCreatePane();
  updateHomeControls();
  setTimeout(() => el.homeTitle.focus({ preventScroll:true }), 80);
}

/* ============================================================
   Result card & copy
   ============================================================ */

function drawHeart(ctx, cx, cy, size){
  ctx.beginPath();
  ctx.moveTo(cx, cy + size * 0.32);
  ctx.bezierCurveTo(cx - size * 0.62, cy - size * 0.18, cx - size * 0.55, cy - size * 0.78, cx - size * 0.18, cy - size * 0.78);
  ctx.bezierCurveTo(cx - size * 0.02, cy - size * 0.78, cx, cy - size * 0.56, cx, cy - size * 0.46);
  ctx.bezierCurveTo(cx, cy - size * 0.56, cx + size * 0.02, cy - size * 0.78, cx + size * 0.18, cy - size * 0.78);
  ctx.bezierCurveTo(cx + size * 0.55, cy - size * 0.78, cx + size * 0.62, cy - size * 0.18, cx, cy + size * 0.32);
  ctx.closePath();
}

function roundRect(ctx, x, y, w, h, r){
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function fitFont(ctx, text, maxWidth, startSize, family, weight){
  let size = startSize;
  while (size > 18){
    ctx.font = weight + ' ' + size + 'px ' + family;
    if (ctx.measureText(text).width <= maxWidth) break;
    size -= 2;
  }
  return size;
}

function wrapText(ctx, text, maxWidth){
  const lines = [];
  let line = '';
  Array.from(text).forEach((char) => {
    const test = line + char;
    if (ctx.measureText(test).width > maxWidth && line){
      lines.push(line);
      line = char;
    } else {
      line = test;
    }
  });
  if (line) lines.push(line);
  return lines;
}

function buildShareCard(){
  const canvas = el.shareCanvas;
  const ctx = canvas.getContext('2d');
  const W = 1080;
  const H = 1440;
  const room = app.room;
  const r = room && room.result;
  if (!r) return false;
  const a = room.players.a.name;
  const b = room.players.b.name;
  const serif = '"Songti SC","STSong","SimSun",serif';
  const sans = '"Microsoft YaHei","PingFang SC",sans-serif';

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#FBF4EC';
  ctx.fillRect(0, 0, W, H);

  const g1 = ctx.createRadialGradient(1000, 40, 10, 1000, 40, 640);
  g1.addColorStop(0, 'rgba(238,166,154,.42)');
  g1.addColorStop(1, 'rgba(238,166,154,0)');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, W, 900);

  const g2 = ctx.createRadialGradient(40, 1400, 10, 40, 1400, 520);
  g2.addColorStop(0, 'rgba(92,127,114,.18)');
  g2.addColorStop(1, 'rgba(92,127,114,0)');
  ctx.fillStyle = g2;
  ctx.fillRect(0, 900, W, 540);

  ctx.fillStyle = 'rgba(53,37,43,.05)';
  for (let x = 70; x < W - 40; x += 38){
    for (let y = 70; y < H - 40; y += 38){
      ctx.beginPath();
      ctx.arc(x, y, 1, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.strokeStyle = 'rgba(53,37,43,.14)';
  ctx.lineWidth = 1.5;
  roundRect(ctx, 36, 36, W - 72, H - 72, 30);
  ctx.stroke();

  ctx.fillStyle = '#E05D50';
  ctx.beginPath();
  ctx.arc(90, 106, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = '600 20px ' + sans;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('♥', 90, 107);

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#35252B';
  ctx.font = '600 27px ' + serif;
  ctx.fillText('同频事务所', 128, 112);
  ctx.fillStyle = '#B29C98';
  ctx.font = '500 11px ' + sans;
  ctx.fillText('T O N G   P I N   S T U D I O', 128, 133);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#A88F8C';
  ctx.font = '500 12px ' + sans;
  ctx.fillText('ROOM ' + room.code, 990, 108);
  const date = new Date().toLocaleDateString('zh-CN', { year:'numeric', month:'2-digit', day:'2-digit' });
  ctx.fillStyle = '#B29C98';
  ctx.fillText(date.replace(/\//g, ' . '), 990, 131);

  ctx.strokeStyle = 'rgba(53,37,43,.12)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(90, 172);
  ctx.lineTo(990, 172);
  ctx.stroke();

  const namesText = a + '  ×  ' + b;
  const nameSize = fitFont(ctx, namesText, 850, 55, serif, '700');
  ctx.textAlign = 'center';
  ctx.fillStyle = '#35252B';
  ctx.font = '700 ' + nameSize + 'px ' + serif;
  ctx.fillText(namesText, 540, 276);

  ctx.fillStyle = '#9B8381';
  ctx.font = '400 22px ' + sans;
  ctx.fillText('的 默 契 测 试 报 告', 540, 320);

  ctx.save();
  ctx.strokeStyle = 'rgba(188,69,60,.24)';
  ctx.lineWidth = 2;
  ctx.setLineDash([4, 12]);
  ctx.beginPath();
  ctx.arc(540, 610, 230, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = 'rgba(255,252,247,.7)';
  ctx.beginPath();
  ctx.arc(540, 610, 213, 0, Math.PI * 2);
  ctx.fill();

  const number = String(r.percent);
  ctx.font = '700 208px ' + serif;
  const numWidth = ctx.measureText(number).width;
  const pctWidth = 64;
  const totalWidth = numWidth + pctWidth;
  const startX = 540 - totalWidth / 2;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#E05D50';
  ctx.fillText(number, startX, 670);
  ctx.font = '600 62px ' + sans;
  ctx.fillStyle = '#BC453C';
  ctx.fillText('%', startX + numWidth + 2, 668);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#A88F8C';
  ctx.font = '500 18px ' + sans;
  ctx.fillText('默 契 指 数', 540, 738);

  let levelIndex = 4;
  if (r.count === QUESTION_COUNT) levelIndex = 0;
  else if (r.count >= 10) levelIndex = 1;
  else if (r.count >= 8) levelIndex = 2;
  else if (r.count >= 6) levelIndex = 3;
  const level = LEVELS[levelIndex];

  ctx.fillStyle = '#35252B';
  ctx.font = '700 64px ' + serif;
  ctx.fillText(level.title, 540, 860);

  ctx.fillStyle = '#8D767A';
  ctx.font = '400 22px ' + sans;
  ctx.fillText('12 道题里，你们有 ' + r.count + ' 道做出了同样的选择', 540, 906);

  const heartStart = 540 - (11 * 56) / 2;
  r.matches.forEach((match, i) => {
    const cx = heartStart + i * 56;
    if (match){
      ctx.fillStyle = '#E05D50';
      drawHeart(ctx, cx, 970, 30);
      ctx.fill();
    } else {
      ctx.strokeStyle = '#DCC5BB';
      ctx.lineWidth = 2;
      drawHeart(ctx, cx, 970, 30);
      ctx.stroke();
    }
  });

  roundRect(ctx, 90, 1032, 900, 202, 26);
  ctx.fillStyle = 'rgba(255,255,255,.58)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(53,37,43,.1)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#A88F8C';
  ctx.font = '600 15px ' + sans;
  ctx.fillText('最 值 得 聊 聊 的 一 题', 122, 1072);

  const firstDiff = r.matches.findIndex((match) => !match);
  const talkQ = firstDiff >= 0 ? QUESTIONS[firstDiff].q : '你们把答案活成了同一种样子';
  const tqSize = fitFont(ctx, talkQ, 820, 27, serif, '700');
  ctx.fillStyle = '#35252B';
  ctx.font = '700 ' + tqSize + 'px ' + serif;
  ctx.fillText(talkQ, 122, 1113);

  const talkTip = firstDiff >= 0 ? QUESTIONS[firstDiff].talk : '下一次，一起去做一件谁都没做过的事。';
  ctx.fillStyle = '#8D767A';
  ctx.font = '400 19px ' + sans;
  wrapText(ctx, talkTip, 820).slice(0, 2).forEach((line, i) => {
    ctx.fillText(line, 122, 1153 + i * 29);
  });

  ctx.textAlign = 'center';
  ctx.fillStyle = '#8E7673';
  ctx.font = '400 22px ' + serif;
  ctx.fillText('答案没有对错，只有我们不一样的地方。', 540, 1320);

  ctx.fillStyle = '#B29C98';
  ctx.font = '500 10px ' + sans;
  ctx.fillText('A L I T T L E Q U I Z   F O R   T W O   ·   F O R E V E R ?', 540, 1364);

  ctx.fillStyle = 'rgba(224,93,80,.55)';
  ctx.font = '18px ' + serif;
  ctx.textAlign = 'left';
  ctx.fillText('✦', 90, 316);
  ctx.textAlign = 'right';
  ctx.fillText('✦', 990, 316);
  return true;
}

function saveCard(){
  if (!app.room || !app.room.result){
    showToast('结果还没准备好');
    return;
  }
  try {
    if (!buildShareCard()) return;
    const data = el.shareCanvas.toDataURL('image/png');
    const link = document.createElement('a');
    const safeA = app.room.players.a.name.replace(/[\\/:*?"<>|]/g, '_');
    const safeB = app.room.players.b.name.replace(/[\\/:*?"<>|]/g, '_');
    link.download = '默契测试_' + safeA + '_' + safeB + '.png';
    link.href = data;
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast('结果卡片已保存 ♥');
  } catch (err){
    showToast('保存失败，可以试试直接截图保存');
  }
}

function copyResult(){
  const room = app.room;
  const r = room && room.result;
  if (!r) return;
  const a = room.players.a.name;
  const b = room.players.b.name;
  const lines = [
    '「' + a + ' × ' + b + '」的默契指数是 ' + r.percent + '%',
    '房间 ' + room.code + ' · 12 题中 ' + r.count + ' 题做出了同样的选择',
    ''
  ];
  const firstDiff = r.matches.findIndex((match) => !match);
  if (firstDiff >= 0){
    const q = QUESTIONS[firstDiff];
    lines.push('最值得聊聊的一题：' + q.q);
    lines.push(a + '：' + q.options[r.answers.a[firstDiff]]);
    lines.push(b + '：' + q.options[r.answers.b[firstDiff]]);
    lines.push(q.talk);
  } else {
    lines.push('十二题全部同频，你们把答案活成了同一种样子。');
  }
  lines.push('');
  lines.push('答案没有对错，只有我们不一样的地方。');

  copyText(lines.join('\n')).then((ok) => {
    showToast(ok ? '结果文字已复制' : '复制失败，请手动选择文字');
  });
}

/* ============================================================
   Confetti
   ============================================================ */

function spawnConfetti(){
  const colors = ['#E05D50','#D4A05E','#54796E','#F0A9A0','#BC453C','#C9A7B4'];
  const glyphs = ['♥','✦','❀','♡'];
  for (let i = 0; i < 30; i += 1){
    const node = document.createElement('span');
    node.className = 'confetti-heart';
    node.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
    node.setAttribute('aria-hidden', 'true');
    node.style.setProperty('--x', (5 + Math.random() * 90) + 'vw');
    node.style.setProperty('--dx', (-70 + Math.random() * 140) + 'px');
    node.style.setProperty('--rot', (-240 + Math.random() * 480) + 'deg');
    node.style.setProperty('--size', (10 + Math.random() * 13) + 'px');
    node.style.setProperty('--c', colors[Math.floor(Math.random() * colors.length)]);
    node.style.setProperty('--dur', (2.8 + Math.random() * 2) + 's');
    node.style.setProperty('--delay', (Math.random() * 0.55) + 's');
    document.body.appendChild(node);
    setTimeout(() => node.remove(), 5600);
  }
}

/* ============================================================
   Events
   ============================================================ */

function bindEvents(){
  el.createBtn.addEventListener('click', createRoom);
  el.joinBtn.addEventListener('click', () => joinRoom(el.codeInput.value));
  el.joinInviteBtn.addEventListener('click', () => joinRoom(app.inviteCode));
  el.createInsteadBtn.addEventListener('click', () => {
    showCreatePane();
    el.nameInput.focus();
  });

  el.nameInput.addEventListener('input', () => {
    el.nameInput.value = el.nameInput.value.replace(/\s{2,}/g, ' ');
  });
  el.nameInput.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    if (app.inviteCode) joinRoom(app.inviteCode);
    else if (el.codeInput.value.replace(/\D/g, '').length === 4) joinRoom(el.codeInput.value);
    else createRoom();
  });

  el.codeInput.addEventListener('input', () => {
    const digits = el.codeInput.value.replace(/\D/g, '').slice(0, 4);
    if (el.codeInput.value !== digits) el.codeInput.value = digits;
    updateHomeControls();
  });
  el.codeInput.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    joinRoom(el.codeInput.value);
  });

  el.startBtn.addEventListener('click', () => {
    if (app.busy) return;
    app.busy = true;
    updateLobbyStart();
    if (!sendWS({ type:'start' })){
      setBusy(false);
      return;
    }
    armBusyTimeout('开始超时，请重试');
  });

  el.copyLinkBtn.addEventListener('click', copyInviteLink);
  el.copyWaitBtn.addEventListener('click', copyInviteLink);
  el.shareLink.addEventListener('click', () => el.shareLink.select());

  el.options.addEventListener('click', (event) => {
    const button = event.target.closest('.option');
    if (!button || app.locked) return;
    selectOption(Number(button.dataset.index));
  });

  el.saveBtn.addEventListener('click', saveCard);
  el.copyBtn.addEventListener('click', copyResult);
  el.rematchBtn.addEventListener('click', rematch);

  el.reviewToggle.addEventListener('click', () => {
    const expanded = el.reviewToggle.getAttribute('aria-expanded') === 'true';
    el.reviewToggle.setAttribute('aria-expanded', String(!expanded));
    el.reviewList.hidden = expanded;
  });

  el.exitBtn.addEventListener('click', requestLeave);
  el.brandBtn.addEventListener('click', () => {
    if (app.screen === 'home') return;
    requestLeave();
  });

  el.stayBtn.addEventListener('click', () => el.leaveDialog.close());
  el.leaveConfirmBtn.addEventListener('click', () => {
    el.leaveDialog.close();
    leaveCurrentRoom();
  });
  el.leaveDialog.addEventListener('click', (event) => {
    if (event.target === el.leaveDialog) el.leaveDialog.close();
  });

  document.addEventListener('keydown', (event) => {
    if (el.leaveDialog.open) return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (app.screen !== 'quiz') return;
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (/^[1-4]$/.test(event.key)){
      event.preventDefault();
      if (!app.locked) selectOption(Number(event.key) - 1);
    }
  });

  window.addEventListener('online', () => {
    if (!app.connected) connect();
  });
  window.addEventListener('offline', () => {
    if (app.ws) {
      try { app.ws.close(); } catch (err) { /* ignore */ }
    }
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !app.connected) connect();
  });
}

/* ============================================================
   Init
   ============================================================ */

function init(){
  const savedName = loadName();
  if (savedName) el.nameInput.value = savedName;

  const urlRoom = getRoomParam();
  const saved = loadSession();

  if (saved){
    if (urlRoom && saved.code !== urlRoom){
      clearSession();
    } else {
      app.session = saved;
      app.role = saved.role;
      app.code = saved.code;
      if (saved.name) el.nameInput.value = saved.name;
    }
  }

  if (!app.session && urlRoom) applyInvite(urlRoom);
  else if (!app.session) showCreatePane();

  bindEvents();
  showScreen('home');
  setConnection('connecting');
  updateHomeControls();
  loadPublicConfig();
  connect();
}

init();
