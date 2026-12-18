'use strict';
const APP_VERSION = '1.2.0';
document.getElementById('ver').textContent = 'v' + APP_VERSION;
const KEY = 'treadmillJapan_v1';

// ===== コース =====
// [名前, 県・説明, 緯度, 経度, 名物・ひとこと]
const COURSES = {
  japan: {
    name: '日本一周（47 都道府県の県庁所在地）',
    factor: 1.25,   // 直線の距離 × 1.25 を道のりのめやすに
    points: [
      ['日本橋','東京都',35.6840,139.7745,'ここから日本一周のはじまり'],
      ['さいたま','埼玉県',35.8617,139.6455,'十万石まんじゅう'],
      ['前橋','群馬県',36.3911,139.0608,'焼きまんじゅう'],
      ['宇都宮','栃木県',36.5658,139.8836,'餃子'],
      ['水戸','茨城県',36.3418,140.4468,'納豆・偕楽園'],
      ['福島','福島県',37.7503,140.4676,'桃'],
      ['仙台','宮城県',38.2682,140.8694,'牛たん'],
      ['盛岡','岩手県',39.7036,141.1527,'わんこそば・冷麺'],
      ['青森','青森県',40.8244,140.7400,'りんご・ねぶた'],
      ['函館','北海道',41.7687,140.7290,'朝市のイカ・夜景'],
      ['札幌','北海道',43.0642,141.3469,'味噌ラーメン・時計台'],
      ['旭川','北海道',43.7706,142.3650,'旭山動物園・醤油ラーメン'],
      ['宗谷岬','北海道（日本の最北端）',45.5228,141.9365,'日本最北端の碑'],
      ['苫小牧','北海道',42.6340,141.6055,'ホッキ貝。ここからフェリーで秋田へ'],
      ['秋田','秋田県',39.7186,140.1024,'きりたんぽ・なまはげ'],
      ['山形','山形県',38.2404,140.3633,'さくらんぼ・芋煮'],
      ['新潟','新潟県',37.9026,139.0236,'コシヒカリ・へぎそば'],
      ['長野','長野県',36.6513,138.1810,'善光寺・信州そば'],
      ['富山','富山県',36.6953,137.2113,'白えび・ます寿し'],
      ['金沢','石川県',36.5947,136.6256,'兼六園・金箔'],
      ['福井','福井県',36.0652,136.2216,'越前がに・恐竜'],
      ['京都','京都府',35.0116,135.7681,'清水寺・八つ橋'],
      ['鳥取','鳥取県',35.5011,134.2351,'砂丘・梨'],
      ['松江','島根県',35.4723,133.0505,'松江城・出雲大社'],
      ['広島','広島県',34.3963,132.4596,'お好み焼き・宮島'],
      ['山口','山口県',34.1859,131.4714,'ふぐ・瑠璃光寺'],
      ['福岡','福岡県',33.6064,130.4183,'とんこつラーメン・明太子'],
      ['佐賀','佐賀県',33.2494,130.2988,'有田焼・呼子のイカ'],
      ['長崎','長崎県',32.7448,129.8737,'ちゃんぽん・カステラ'],
      ['熊本','熊本県',32.7898,130.7417,'熊本城・馬刺し'],
      ['鹿児島','鹿児島県',31.5602,130.5581,'桜島・黒豚'],
      ['那覇','沖縄県',26.2124,127.6809,'首里城・ソーキそば'],
      ['宮崎','宮崎県',31.9111,131.4239,'チキン南蛮・マンゴー'],
      ['大分','大分県',33.2382,131.6126,'温泉・とり天'],
      ['松山','愛媛県',33.8416,132.7657,'道後温泉・みかん'],
      ['高知','高知県',33.5597,133.5311,'かつおのたたき・桂浜'],
      ['徳島','徳島県',34.0658,134.5593,'阿波おどり・すだち'],
      ['高松','香川県',34.3401,134.0434,'讃岐うどん'],
      ['岡山','岡山県',34.6618,133.9344,'桃太郎・きびだんご'],
      ['神戸','兵庫県',34.6913,135.1830,'神戸牛・異人館'],
      ['大阪','大阪府',34.6863,135.5200,'たこ焼き・大阪城'],
      ['和歌山','和歌山県',34.2260,135.1675,'梅干し・みかん'],
      ['奈良','奈良県',34.6851,135.8329,'大仏・鹿'],
      ['大津','滋賀県',35.0045,135.8686,'琵琶湖'],
      ['津','三重県',34.7303,136.5086,'伊勢神宮・松阪牛'],
      ['岐阜','岐阜県',35.3912,136.7223,'長良川の鵜飼い'],
      ['名古屋','愛知県',35.1802,136.9066,'ひつまぶし・味噌かつ'],
      ['静岡','静岡県',34.9769,138.3831,'お茶・富士山'],
      ['甲府','山梨県',35.6642,138.5684,'ほうとう・ぶどう'],
      ['横浜','神奈川県',35.4478,139.6425,'中華街・シウマイ'],
      ['千葉','千葉県',35.6050,140.1233,'落花生'],
      ['日本橋','東京都（ゴール）',35.6840,139.7745,'日本一周 達成！']
    ]
  },
  tokaido: {
    name: '東海道五十三次（日本橋→京都 約 492km）',
    totalKm: 492,   // 区間の長さは直線の比で分ける
    points: [
      ['日本橋','江戸・スタート',35.6840,139.7745,'お江戸日本橋 七つ立ち'],
      ['品川','1 番目の宿場',35.6197,139.7397,'東海道の最初の宿'],
      ['川崎','2 番目',35.5308,139.7029,'川崎大師'],
      ['保土ヶ谷','4 番目',35.4430,139.5980,'権太坂'],
      ['藤沢','6 番目',35.3389,139.4900,'江の島への入口'],
      ['小田原','9 番目',35.2560,139.1552,'小田原城・かまぼこ'],
      ['箱根','10 番目（天下の険）',35.1905,139.0260,'箱根の関所'],
      ['三島','11 番目',35.1185,138.9186,'三嶋大社・うなぎ'],
      ['由比','16 番目',35.1083,138.5620,'桜えび・さった峠'],
      ['府中（静岡）','19 番目',34.9769,138.3831,'安倍川もち'],
      ['島田','23 番目',34.8370,138.1760,'箱根八里は馬でも越すが…大井川'],
      ['掛川','26 番目',34.7692,138.0145,'掛川城'],
      ['浜松','29 番目',34.7108,137.7261,'うなぎ・浜名湖'],
      ['新居','31 番目',34.6930,137.5600,'新居関所'],
      ['岡崎','38 番目',34.9549,137.1745,'八丁味噌・家康の生まれた城'],
      ['宮（熱田）','41 番目',35.1281,136.9087,'熱田神宮・ここから七里の渡し'],
      ['桑名','42 番目',35.0663,136.6840,'その手は桑名の焼きはまぐり'],
      ['四日市','43 番目',34.9652,136.6244,'なが餅'],
      ['亀山','46 番目',34.8558,136.4518,'亀山城'],
      ['関','47 番目',34.8521,136.3914,'古い町並みが残る宿場'],
      ['草津','52 番目',35.0167,135.9617,'中山道との分かれ道'],
      ['大津','53 番目',35.0045,135.8686,'琵琶湖'],
      ['三条大橋','京都・ゴール',35.0090,135.7730,'東海道五十三次 達成！']
    ]
  }
};

// ===== 計算 =====
function hav(a, b) {
  const R = 6371, toR = Math.PI / 180;
  const dLat = (b[2] - a[2]) * toR, dLng = (b[3] - a[3]) * toR;
  const x = Math.sin(dLat/2)**2 + Math.cos(a[2]*toR) * Math.cos(b[2]*toR) * Math.sin(dLng/2)**2;
  return 2 * R * Math.asin(Math.sqrt(x));
}
function buildCourse(c) {
  const seg = [];
  for (let i = 1; i < c.points.length; i++) seg.push(hav(c.points[i-1], c.points[i]));
  const raw = seg.reduce((s, v) => s + v, 0);
  const scale = c.totalKm ? c.totalKm / raw : (c.factor || 1);
  const cum = [0];
  seg.forEach((v, i) => cum.push(cum[i] + v * scale));
  c.cum = cum; c.total = cum[cum.length - 1];
  return c;
}
Object.values(COURSES).forEach(buildCourse);

// ===== データ =====
let S = load();
function load() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY));
    if (d && d.logs) {
      if (!d.v11) { d.v11 = 1; if (d.speed === 4) d.speed = 4.5; if (d.goal === 30) d.goal = 60; }   // v1.0 からの引き継ぎ
      d.run = null;
      return d;
    }
  } catch (e) {}
  return { logs: [], speed: 4.5, goal: 60, course: 'japan', courseStartKm: 0, reached: {}, run: null };
}
function save() { localStorage.setItem(KEY, JSON.stringify(S)); }

const pad = n => String(n).padStart(2, '0');
const todayStr = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const fmtHM = min => `${Math.floor(min/60)}:${pad(Math.round(min%60))}`;
const fmtKm = km => km >= 100 ? km.toFixed(1) : km.toFixed(2);

// 歩いている途中の分も含めた合計
function runNow() { return { sec: 0, km: 0 }; }   // v1.1.0 でタイマーはやめた
function totals() {
  let km = 0, min = 0;
  S.logs.forEach(l => { km += l.km; min += l.min; });
  const r = runNow();
  return { km: km + r.km, min: min + r.sec / 60 };
}

// コースの上の位置
function coursePos(courseKm) {
  const c = COURSES[S.course];
  const lap = Math.floor(courseKm / c.total);
  let d = courseKm - lap * c.total;
  let i = 0;
  while (i < c.cum.length - 2 && c.cum[i+1] <= d) i++;
  const a = c.points[i], b = c.points[i+1];
  const t = (d - c.cum[i]) / (c.cum[i+1] - c.cum[i]);
  return { lap, d, i, lat: a[2] + (b[2]-a[2]) * t, lng: a[3] + (b[3]-a[3]) * t };
}
function courseKmNow() { return Math.max(0, totals().km - S.courseStartKm); }

// ===== 地図 =====
const map = L.map('map', { zoomControl: true });
L.tileLayer('https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png', {
  attribution: '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank">国土地理院</a>', maxZoom: 18
}).addTo(map);
let layerCourse = L.layerGroup().addTo(map);
let lineDone = null, walker = null, cpMarkers = [];

function drawCourse() {
  layerCourse.clearLayers();
  const c = COURSES[S.course];
  const ll = c.points.map(p => [p[2], p[3]]);
  L.polyline(ll, { color: '#888', weight: 3, dashArray: '6 6', opacity: .8 }).addTo(layerCourse);
  lineDone = L.polyline([], { color: '#e85d2a', weight: 6, opacity: .9 }).addTo(layerCourse);
  cpMarkers = c.points.map((p, i) => {
    const m = L.circleMarker([p[2], p[3]], { radius: 6, color: '#fff', weight: 2, fillColor: '#bbb', fillOpacity: 1 }).addTo(layerCourse);
    m.bindTooltip(p[0], { permanent: true, direction: 'right', className: 'cp-label', offset: [6, 0] });
    m.bindPopup(`<b>${p[0]}</b>（${p[1]}）<br>${p[4]}<br><span style="color:#888">スタートから ${c.cum[i].toFixed(0)} km</span>`);
    return m;
  });
  walker = L.marker([c.points[0][2], c.points[0][3]], {
    icon: L.divIcon({ className: 'walker', html: '🚶', iconSize: [30, 30], iconAnchor: [15, 28] }), zIndexOffset: 1000
  }).addTo(layerCourse);
}

function updateMap() {
  const c = COURSES[S.course];
  const p = coursePos(courseKmNow());
  const pts = c.points.slice(0, p.i + 1).map(q => [q[2], q[3]]);
  pts.push([p.lat, p.lng]);
  lineDone.setLatLngs(pts);
  walker.setLatLng([p.lat, p.lng]);
  cpMarkers.forEach((m, i) => m.setStyle({ fillColor: (i <= p.i || p.lap > 0) ? '#e85d2a' : '#bbb' }));
  document.getElementById('posText').textContent = `今いる所：${c.points[p.i][0]} と ${c.points[p.i+1][0]} のあいだ`;
  return p;
}

// ===== 画面の更新 =====
function render() {
  const t = totals();
  const c = COURSES[S.course];
  const ck = courseKmNow();
  const p = updateMap();

  document.getElementById('sKm').textContent = fmtKm(t.km);
  document.getElementById('sTime').textContent = fmtHM(t.min);
  const tm = todayMin();
  document.getElementById('sToday').textContent = tm % 60 === 0 ? (tm / 60) + ' 時間' : fmtHM(tm);
  document.getElementById('sStreak').textContent = streak();

  // 次の目的地
  const nx = c.points[p.i + 1];
  const left = c.cum[p.i + 1] - p.d;
  const segLen = c.cum[p.i + 1] - c.cum[p.i];
  const minLeft = left / S.speed * 60;
  const goalLeft = Math.max(0, S.goal - todayMin());
  document.getElementById('next').innerHTML =
    `<span class="dest">${nx[0]}</span>（${nx[1]}）まで あと <b>${fmtKm(left)}</b> km<br>` +
    `<span class="mute">あと ${(minLeft / 60).toFixed(1)} 時間（［＋1 時間］を ${Math.ceil(minLeft / 60)} 回）</span><br>` +
    (goalLeft > 0 ? `今日の目標まで あと <b>${Math.ceil(goalLeft)}</b> 分` : `🎉 今日の目標 ${fmtHM(S.goal)} 達成！`);
  document.getElementById('barNext').style.width = (100 * (1 - left / segLen)) + '%';
  const pct = 100 * p.d / c.total;
  document.getElementById('courseInfo').textContent =
    `${c.name}：${fmtKm(p.d)} / ${c.total.toFixed(0)} km（${pct.toFixed(1)}%）` + (p.lap > 0 ? `　${p.lap + 1} 周目` : '') +
    `　通った場所 ${p.i + 1} / ${c.points.length}`;
  document.getElementById('barAll').style.width = pct + '%';

  document.getElementById('hourNote').textContent = `1 時間 × 時速 ${S.speed} km ＝ ${S.speed} km 進みます`;
  document.getElementById('bUndo').disabled = !lastAdded;

  checkArrive(p);
}

function todayMin() {
  const td = todayStr();
  let m = S.logs.filter(l => l.date === td).reduce((s, l) => s + l.min, 0);
  return m + runNow().sec / 60;
}
function streak() {
  const days = new Set(S.logs.map(l => l.date));
  if (S.run) days.add(todayStr());
  const d = new Date();
  if (!days.has(todayStr(d))) d.setDate(d.getDate() - 1);   // 今日まだなら昨日から数える
  let n = 0;
  while (days.has(todayStr(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

// ===== 到着 =====
let arriveQueue = [], arriveShowing = false;
function checkArrive(p) {
  const c = COURSES[S.course];
  const key = S.course + '@' + S.courseStartKm;
  S.reached[key] = S.reached[key] || {};
  const R = S.reached[key];
  const lastIdx = p.lap > 0 ? c.points.length - 1 : p.i;
  let changed = false;
  for (let i = 1; i <= lastIdx; i++) {
    const id = (p.lap > 0 && i === c.points.length - 1) ? i : i;
    if (!R[id]) { R[id] = todayStr(); changed = true; arriveQueue.push(i); }
  }
  if (!R[0]) { R[0] = todayStr(); changed = true; }
  if (changed) { save(); renderCp(); }
  showNextArrive();
}
function showNextArrive() {
  if (arriveShowing || !arriveQueue.length) return;
  // まとめて通り過ぎたら最後の 3 か所だけ演出
  if (arriveQueue.length > 3) arriveQueue = arriveQueue.slice(-3);
  const i = arriveQueue.shift();
  const pt = COURSES[S.course].points[i];
  arriveShowing = true;
  const goal = i === COURSES[S.course].points.length - 1;
  document.getElementById('aTitle').textContent = goal ? '🏆 ゴール！' : '到着！';
  document.getElementById('aPlace').textContent = pt[0];
  document.getElementById('aPref').textContent = pt[1];
  document.getElementById('aMei').textContent = '🍴 ' + pt[4];
  document.getElementById('aSv').onclick = () => openSv(pt[2], pt[3]);
  document.getElementById('arrive').style.display = 'flex';
  confetti(goal ? 160 : 70);
}
document.getElementById('aClose').onclick = () => {
  document.getElementById('arrive').style.display = 'none';
  arriveShowing = false;
  showNextArrive();
};
function confetti(n) {
  const colors = ['#e85d2a','#ffcf6b','#2a7de8','#3bb273','#c44ad1'];
  for (let k = 0; k < n; k++) {
    const e = document.createElement('div');
    e.className = 'confetti';
    e.style.left = Math.random() * 100 + 'vw';
    e.style.background = colors[k % colors.length];
    e.style.animationDuration = (1.8 + Math.random() * 2) + 's';
    e.style.animationDelay = Math.random() * .6 + 's';
    document.body.appendChild(e);
    setTimeout(() => e.remove(), 4800);
  }
}

// ===== ＋1 時間 =====
let lastAdded = null;   // 取り消せるのは、この画面で今足した記録だけ
function addLog(date, min, km, how) {
  const l = { id: Date.now(), date, min, km: Math.round(km * 1000) / 1000, how };
  S.logs.push(l); lastAdded = l.id;
  save(); renderLogs(); renderGrass(); render();
}
document.getElementById('bHour').onclick = () => addLog(todayStr(), 60, S.speed, '1 時間');
document.getElementById('bUndo').onclick = () => {
  const l = S.logs.find(x => x.id === lastAdded);
  if (!l) return;
  if (!confirm(`${l.date} ${fmtHM(l.min)}（${fmtKm(l.km)} km）を取り消しますか？`)) return;
  S.logs = S.logs.filter(x => x.id !== lastAdded); lastAdded = null;
  save(); renderLogs(); renderGrass(); render();
};
document.getElementById('speed').onchange = e => {
  const v = parseFloat(e.target.value);
  if (!(v > 0)) { e.target.value = S.speed; return; }
  S.speed = v; save(); render();
};

// ===== 手で記録 =====
document.getElementById('bManual').onclick = () => {
  const date = document.getElementById('mDate').value || todayStr();
  const min = parseFloat(document.getElementById('mMin').value);
  let km = parseFloat(document.getElementById('mKm').value);
  if (!(min > 0)) { alert('分を入れてください'); return; }
  if (!(km >= 0)) km = S.speed * min / 60;
  document.getElementById('mMin').value = ''; document.getElementById('mKm').value = '';
  addLog(date, min, km, '手入力');
};

// ===== 一覧 =====
function renderLogs() {
  const rows = [...S.logs].sort((a, b) => (b.date + b.id) > (a.date + a.id) ? 1 : -1);
  document.getElementById('logTable').innerHTML = '<tr><th></th><th>日付</th><th>時間</th><th>km</th><th></th></tr>' +
    rows.map(l => `<tr><td><button data-del="${l.id}" title="この記録を消す">×</button></td><td>${l.date}</td>` +
      `<td class="num">${fmtHM(l.min)}</td><td class="num">${fmtKm(l.km)}</td><td class="mute">${l.how || ''}</td></tr>`).join('') +
    (rows.length ? '' : '<tr><td colspan="5" class="mute">まだ記録がありません</td></tr>');
}
document.getElementById('logTable').onclick = e => {
  const id = e.target.dataset.del;
  if (!id) return;
  const l = S.logs.find(x => String(x.id) === id);
  if (!confirm(`${l.date} ${fmtHM(l.min)}（${fmtKm(l.km)} km）を消しますか？`)) return;
  S.logs = S.logs.filter(x => String(x.id) !== id);
  save(); renderLogs(); renderGrass(); render();
};
function renderCp() {
  const c = COURSES[S.course];
  const R = S.reached[S.course + '@' + S.courseStartKm] || {};
  document.getElementById('cpTable').innerHTML = '<tr><th>場所</th><th>県</th><th>km</th><th>着いた日</th></tr>' +
    c.points.map((p, i) => `<tr class="${R[i] ? 'cp-done' : 'cp-yet'}" data-cp="${i}" style="cursor:pointer"><td>${R[i] ? '✅' : '⬜'} ${p[0]}</td><td>${p[1]}</td>` +
      `<td class="num">${c.cum[i].toFixed(0)}</td><td>${R[i] || ''}</td></tr>`).join('');
}
document.getElementById('cpTable').onclick = e => {
  const tr = e.target.closest('tr[data-cp]');
  if (!tr) return;
  const p = COURSES[S.course].points[+tr.dataset.cp];
  map.setView([p[2], p[3]], 10); cpMarkers[+tr.dataset.cp].openPopup();
};
function renderGrass() {
  const byDay = {};
  S.logs.forEach(l => byDay[l.date] = (byDay[l.date] || 0) + l.min);
  const g = document.getElementById('grass');
  const d = new Date(); d.setDate(d.getDate() - 7 * 22 - d.getDay());   // 22 週前の日曜から
  let html = '', walked = 0, days = 0;
  const end = todayStr();
  while (true) {
    const ds = todayStr(d), m = byDay[ds] || 0;
    const lv = m <= 0 ? 0 : m < S.goal / 2 ? 1 : m < S.goal ? 2 : m < S.goal * 2 ? 3 : 4;
    html += `<div class="${lv ? 'l' + lv : ''}" title="${ds}　${Math.round(m)} 分"></div>`;
    days++; if (m > 0) walked++;
    if (ds === end) break;
    d.setDate(d.getDate() + 1);
  }
  g.innerHTML = html;
  g.scrollLeft = g.scrollWidth;
  document.getElementById('grassNote').textContent = `この ${Math.round(days / 7)} 週で ${walked} 日 歩きました（色が濃いほど長く。目標 ${fmtHM(S.goal)} で 3 段目）`;
}

// ===== タブ・設定 =====
document.querySelectorAll('.tabs button').forEach(b => b.onclick = () => {
  document.querySelectorAll('.tabs button').forEach(x => x.classList.toggle('on', x === b));
  ['tCal', 'tLog', 'tCp', 'tSet'].forEach(id => document.getElementById(id).hidden = id !== b.dataset.tab);
});
const selCourse = document.getElementById('course');
selCourse.innerHTML = Object.entries(COURSES).map(([k, c]) => `<option value="${k}">${c.name}</option>`).join('');
selCourse.value = S.course;
document.getElementById('bCourse').onclick = () => {
  const k = selCourse.value;
  if (!confirm(`「${COURSES[k].name}」をスタートから歩きはじめますか？`)) { selCourse.value = S.course; return; }
  S.course = k; S.courseStartKm = totals().km;
  save(); drawCourse(); renderCp(); render(); fitWhole();
};
document.getElementById('goal').value = S.goal;
document.getElementById('goal').onchange = e => { S.goal = Math.max(1, +e.target.value || 60); save(); renderGrass(); render(); };
document.getElementById('speed').value = S.speed.toFixed(1);
document.getElementById('mDate').value = todayStr();

// 書き出し・読み込み
document.getElementById('bExport').onclick = async () => {
  const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
  const name = `歩いて日本一周_記録_${todayStr()}.json`;
  // スマホは共有の画面（ドライブ・ファイルへ保存）、だめならダウンロード
  try {
    const file = new File([blob], name, { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: name }); return; }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click();
};
document.getElementById('bImportBtn').onclick = () => document.getElementById('fImport').click();
document.getElementById('fImport').onchange = e => {
  const f = e.target.files[0]; if (!f) return;
  const fr = new FileReader();
  fr.onload = () => {
    try {
      const d = JSON.parse(fr.result);
      if (!d.logs) throw 0;
      if (!confirm(`記録 ${d.logs.length} 件を読み込みます。今の記録は入れかわります。よろしいですか？`)) return;
      S = d; save(); location.reload();
    } catch (err) { alert('読み込めませんでした（この アプリで書き出したファイルを選んでください）'); }
  };
  fr.readAsText(f);
  e.target.value = '';
};

// 地図のボタン
function fitWhole() { const c = COURSES[S.course]; map.fitBounds(c.points.map(p => [p[2], p[3]]), { padding: [20, 20] }); }
function here() { const p = coursePos(courseKmNow()); return [p.lat, p.lng]; }
function openSv(lat, lng) { window.open(`https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${lat},${lng}`, '_blank'); }
document.getElementById('bFollow').onclick = () => map.setView(here(), 11);
document.getElementById('bWhole').onclick = fitWhole;
document.getElementById('bGmap').onclick = () => { const [a, b] = here(); window.open(`https://www.google.com/maps/search/?api=1&query=${a},${b}`, '_blank'); };
document.getElementById('bSv').onclick = () => { const [a, b] = here(); openSv(a, b); };

// ===== はじめ =====
drawCourse();
// 前に着いた所は演出しないで記録だけ（初回）
(function () {
  const key = S.course + '@' + S.courseStartKm;
  if (!S.reached[key]) { S.reached[key] = {}; const p = coursePos(courseKmNow()); for (let i = 0; i <= p.i; i++) S.reached[key][i] = todayStr(); save(); }
})();
renderLogs(); renderCp(); renderGrass(); render();
if (S.logs.length || S.run) map.setView(here(), 7); else fitWhole();
setInterval(() => { if (todayStr() !== lastDay) { lastDay = todayStr(); render(); renderGrass(); } }, 60000);   // 日付が変わったら
let lastDay = todayStr();

// ===== 新しい版への入れかえ（共通部品 ウェブアプリ_自動更新） =====
if (window.AutoUpdate && location.protocol === 'https:') {
  AutoUpdate.start({
    isBusy: () => document.getElementById('arrive').style.display === 'flex',
    beforeReload: () => save()
  });
  document.getElementById('aClose').addEventListener('click', () => setTimeout(() => AutoUpdate.idle(), 300));
}
