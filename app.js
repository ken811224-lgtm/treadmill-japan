'use strict';
const APP_VERSION = '1.7.0';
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
// 決まった地点には id（b0, b1 …）。自分で足した経由地は c＋時刻
// v1.5.0：30〜50km ごとの経由地（route-extra.js）を、決まった地点のあいだに入れる（id は j1・t1 …）
Object.entries(COURSES).forEach(([k, c]) => {
  const extra = (typeof ROUTE_EXTRA !== 'undefined' && ROUTE_EXTRA[k]) || [];
  c.base = [];
  c.points.forEach((p, i) => {
    c.base.push([p[0], p[1], p[2], p[3], p[4], 'b' + i]);
    extra.filter(e => e[6] === i).forEach(e => c.base.push([e[0], e[1], e[2], e[3], e[4] || '', e[5]]));
  });
});

// 経由地を、いちばん遠回りにならない区間に入れていく
function rebuildCourse(k) {
  const c = COURSES[k];
  const pts = c.base.slice();
  ((S && S.wp && S.wp[k]) || []).forEach(w => {
    const q = [w.name, w.pref || '経由地', w.lat, w.lng, w.note || '', w.id];
    let best = 1, bestAdd = Infinity;
    for (let j = 0; j < pts.length - 1; j++) {
      const add = hav(pts[j], q) + hav(q, pts[j+1]) - hav(pts[j], pts[j+1]);
      if (add < bestAdd) { bestAdd = add; best = j + 1; }
    }
    pts.splice(best, 0, q);
  });
  c.points = pts;
  buildCourse(c);
}
const isCustom = p => String(p[5]).charAt(0) === 'c';
const isMinor = p => /^[jt]/.test(String(p[5]));   // 30〜50km ごとの経由地

// ===== データ =====
const FIRST = { speed: 4.5, incline: 9, hr: 120 };   // いちばん最初の値（あとは前に入れた値が残る）
let S = load();
function load(json = localStorage.getItem(KEY)) {
  try {
    const d = JSON.parse(json);
    if (d && d.logs) {
      if (!d.v11) { d.v11 = 1; if (d.speed === 4) d.speed = 4.5; if (d.goal === 30) d.goal = 60; }   // v1.0 からの引き継ぎ
      if (!d.v13) {   // v1.3.0：着いた所を番号ではなく id で覚える
        d.v13 = 1;
        Object.values(d.reached || {}).forEach(R => Object.keys(R).forEach(n => { if (/^\d+$/.test(n)) { R['b' + n] = R[n]; delete R[n]; } }));
      }
      d.wp = d.wp || {};
      d.run = null;
      if (!(d.speed > 0)) d.speed = FIRST.speed;
      if (d.lastIncline == null) d.lastIncline = FIRST.incline;
      if (d.lastHr == null) {   // v1.6.0：心拍も前の値を残す（前の版からは、いちばん新しい記録の心拍）
        const l = d.logs.filter(x => x.hr != null).sort((a, b) => (a.date + a.id) < (b.date + b.id) ? 1 : -1)[0];
        d.lastHr = l ? l.hr : FIRST.hr;
      }
      return d;
    }
  } catch (e) {}
  return { logs: [], speed: FIRST.speed, lastIncline: FIRST.incline, lastHr: FIRST.hr, goal: 60, course: 'japan', courseStartKm: 0, reached: {}, run: null, wp: {}, v11: 1, v13: 1 };
}
Object.keys(COURSES).forEach(rebuildCourse);
function save() { S.rev = (S.rev || 0) + 1; localStorage.setItem(KEY, JSON.stringify(S)); if (typeof syncSoon === 'function') syncSoon(3000); }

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
    const cu = isCustom(p) || isMinor(p);
    const m = L.circleMarker([p[2], p[3]], { radius: cu ? 4 : 6, color: '#fff', weight: 2, fillColor: '#bbb', fillOpacity: 1 }).addTo(layerCourse);
    m.bindTooltip(p[0], { permanent: true, direction: 'right', className: 'cp-label' + (cu ? ' cp-small' : ''), offset: [6, 0] });
    m.bindPopup(`<b>${esc(p[0])}</b>（${esc(p[1])}）<br>${esc(p[4])}<br><span style="color:#888">スタートから ${c.cum[i].toFixed(1)} km</span>`);
    m.isCustom = isCustom(p);
    return m;
  });
  zoomLabels();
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
  cpMarkers.forEach((m, i) => m.setStyle({ fillColor: (i <= p.i || p.lap > 0) ? '#e85d2a' : (m.isCustom ? '#5b8fd9' : '#bbb') }));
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

  const qs = parseFloat(document.getElementById('qSpeed').value) || S.speed;
  document.getElementById('hourNote').textContent = `1 時間 × 時速 ${qs} km ＝ ${qs} km 進みます`;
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
    const id = c.points[i][5];
    if (!R[id]) { R[id] = todayStr(); changed = true; arriveQueue.push(c.points[i]); }
  }
  if (!R.b0) { R.b0 = todayStr(); changed = true; }
  if (changed) { save(); renderCp(); }
  showNextArrive();
}
function showNextArrive() {
  if (arriveShowing || !arriveQueue.length) return;
  // まとめて通り過ぎたら最後の 3 か所だけ演出
  if (arriveQueue.length > 3) arriveQueue = arriveQueue.slice(-3);
  const pt = arriveQueue.shift();
  arriveShowing = true;
  const goal = pt === COURSES[S.course].points[COURSES[S.course].points.length - 1];
  document.getElementById('aTitle').textContent = goal ? '🏆 ゴール！' : '到着！';
  document.getElementById('aPlace').textContent = pt[0];
  document.getElementById('aPref').textContent = pt[1];
  document.getElementById('aMei').textContent = pt[4] ? (isCustom(pt) ? '📝 ' : '🍴 ') + pt[4] : '📍 経由地';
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
let editId = null;      // 直している記録
let lastAdded = null;   // 取り消せるのは、この画面で今足した記録だけ
const num = id => { const v = parseFloat(document.getElementById(id).value); return isFinite(v) ? v : null; };
const markDel = id => { S.del = S.del || {}; S.del[id] = new Date().toISOString(); };   // 消した印（控えと合わせたときに戻ってこないように）
function changed() { save(); renderLogs(); renderGrass(); render(); }
function addLog(date, min, km, how, x) {
  const l = { id: Date.now(), date, min, km: Math.round(km * 1000) / 1000, how,
    speed: x && x.speed != null ? x.speed : null, incline: x && x.incline != null ? x.incline : null, hr: x && x.hr != null ? x.hr : null, at: new Date().toISOString() };
  S.logs.push(l); lastAdded = l.id;
  changed();
}
const qSpeed = document.getElementById('qSpeed'), qIncline = document.getElementById('qIncline'), qHr = document.getElementById('qHr');
// 前に入れた 時速・角度・心拍 を覚える（空の欄は前の値のまま）
function remember(speed, incline, hr) {
  if (speed > 0) S.speed = speed;
  if (incline != null) S.lastIncline = incline;
  if (hr != null) S.lastHr = hr;
}
const dec1 = v => Number.isInteger(+v) ? (+v).toFixed(1) : String(v);   // 9 → 9.0
function fillCond() {
  qSpeed.value = dec1(S.speed); qIncline.value = dec1(S.lastIncline); qHr.value = S.lastHr;
  document.getElementById('speed').value = S.speed;
  if (!editId) { document.getElementById('mSpeed').value = dec1(S.speed); document.getElementById('mIncline').value = dec1(S.lastIncline); document.getElementById('mHr').value = S.lastHr; }
}
document.getElementById('bHour').onclick = () => {
  const speed = num('qSpeed') || S.speed, incline = num('qIncline'), hr = num('qHr');
  remember(speed, incline, hr);
  addLog(todayStr(), 60, speed, '1 時間', { speed, incline, hr });
  fillCond();
};
document.getElementById('bUndo').onclick = () => {
  const l = S.logs.find(x => x.id === lastAdded);
  if (!l) return;
  if (!confirm(`${l.date} ${fmtHM(l.min)}（${fmtKm(l.km)} km）を取り消しますか？`)) return;
  markDel(lastAdded); S.logs = S.logs.filter(x => x.id !== lastAdded); lastAdded = null;
  changed();
};
document.getElementById('speed').onchange = e => {
  const v = parseFloat(e.target.value);
  if (!(v > 0)) { e.target.value = S.speed; return; }
  S.speed = v; fillCond(); save(); render();
};

// ===== 手で記録・直す =====
function resetManual() {
  editId = null;
  ['mMin', 'mKm'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('mDate').value = todayStr();
  fillCond();
  document.getElementById('mTitle').textContent = '手で記録する（1 時間でないとき・前の日のぶん）';
  document.getElementById('bManual').textContent = '記録';
  document.getElementById('bEditCancel').hidden = true;
  document.getElementById('manualCard').classList.remove('editing');
}
function startEdit(l) {
  editId = l.id;
  document.getElementById('mDate').value = l.date;
  document.getElementById('mMin').value = l.min;
  document.getElementById('mKm').value = l.km;
  document.getElementById('mSpeed').value = l.speed != null ? l.speed : '';
  document.getElementById('mIncline').value = l.incline != null ? l.incline : '';
  document.getElementById('mHr').value = l.hr != null ? l.hr : '';
  document.getElementById('mTitle').textContent = `${l.date} の記録を直す`;
  document.getElementById('bManual').textContent = '直す';
  document.getElementById('bEditCancel').hidden = false;
  document.getElementById('manualCard').classList.add('editing');
  document.getElementById('manualCard').scrollIntoView({ behavior: 'smooth', block: 'center' });
}
document.getElementById('bEditCancel').onclick = resetManual;
document.getElementById('bManual').onclick = () => {
  const date = document.getElementById('mDate').value || todayStr();
  const min = num('mMin');
  let km = num('mKm'), speed = num('mSpeed');
  const incline = num('mIncline'), hr = num('mHr'), typedSpeed = speed;
  if (!(min > 0)) { alert('分を入れてください'); return; }
  if (km == null) km = (speed || S.speed) * min / 60;
  if (speed == null && km > 0) speed = Math.round(km / (min / 60) * 10) / 10;
  if (editId) {
    const l = S.logs.find(x => x.id === editId);
    Object.assign(l, { date, min, km: Math.round(km * 1000) / 1000, speed, incline, hr, at: new Date().toISOString() });
    resetManual(); changed(); return;
  }
  remember(typedSpeed, incline, hr);
  resetManual();
  addLog(date, min, km, '手入力', { speed, incline, hr });
};

// ===== 数字のキーボード（スマホのキーボードは出さず、画面の下に大きなキーを出す） =====
const PAD_GROUPS = [['qSpeed', 'qIncline', 'qHr'], ['mMin', 'mKm', 'mSpeed', 'mIncline', 'mHr']];
const PAD_NAMES = { Speed: '時速（km）', Incline: '角度（度）', Hr: '心拍（bpm）', Min: '時間（分）', Km: '距離（km）' };
const KP = { el: document.getElementById('pad'), id: null, buf: '', fresh: true };
const padInput = () => document.getElementById(KP.id);
function padShow() {
  document.getElementById('padVal').textContent = KP.buf === '' ? '－' : KP.buf;
  document.getElementById('padVal').classList.toggle('fresh', KP.fresh);
}
function padOpen(id) {
  if (KP.id) padInput().classList.remove('padon');
  KP.id = id; KP.buf = padInput().value; KP.fresh = true;   // 最初の 1 つ目の数字で前の値と入れかわる
  document.getElementById('padName').textContent = PAD_NAMES[id.slice(1)];
  document.getElementById('padErr').textContent = '';
  const g = PAD_GROUPS.find(x => x.includes(id));
  document.getElementById('padNext').disabled = g.indexOf(id) === g.length - 1;
  padInput().classList.add('padon');
  KP.el.hidden = false;
  padShow();
}
function padCommit() {   // 欄に入れる。範囲の外なら知らせて false
  const el = padInput(), v = parseFloat(KP.buf);
  if (KP.buf !== '' && (!isFinite(v) || (el.min !== '' && v < +el.min) || (el.max !== '' && v > +el.max))) {
    document.getElementById('padErr').textContent = el.max !== '' ? `${el.min}～${el.max} で入れてください` : `${el.min} 以上で入れてください`;
    return false;
  }
  el.value = KP.buf === '' ? '' : /Speed|Incline/.test(KP.id) ? dec1(v) : v;
  if (KP.id.charAt(0) === 'q') { remember(num('qSpeed'), num('qIncline'), num('qHr')); document.getElementById('speed').value = S.speed; save(); render(); }
  return true;
}
function padClose() { padInput().classList.remove('padon'); KP.id = null; KP.el.hidden = true; if (window.AutoUpdate) AutoUpdate.idle(); }
function padKey(k) {
  document.getElementById('padErr').textContent = '';
  if (k === 'ok') { if (padCommit()) padClose(); return; }
  if (k === 'next') { const g = PAD_GROUPS.find(x => x.includes(KP.id)); const n = g[g.indexOf(KP.id) + 1]; if (n && padCommit()) padOpen(n); return; }
  if (k === 'clear') KP.buf = '';
  else if (k === 'back') KP.buf = KP.buf.slice(0, -1);
  else if (k === '+' || k === '-') {
    const el = padInput(), step = +el.step || 1;
    let v = Math.round(((parseFloat(KP.buf) || 0) + (k === '+' ? step : -step)) * 100) / 100;
    if (el.min !== '') v = Math.max(+el.min, v);
    if (el.max !== '') v = Math.min(+el.max, v);
    KP.buf = String(v); KP.fresh = true; padShow(); return;
  } else {
    if (KP.fresh) KP.buf = '';
    if (k === '.') { if (KP.buf.includes('.')) return; KP.buf = KP.buf || '0'; }
    if (KP.buf.length < 6) KP.buf = (KP.buf === '0' && k !== '.' ? '' : KP.buf) + k;
  }
  KP.fresh = false; padShow();
}
PAD_GROUPS.flat().forEach(id => { const el = document.getElementById(id); el.readOnly = true; el.onclick = () => padOpen(id); });
KP.el.onclick = e => {
  if (e.target === KP.el) { padClose(); return; }   // 外側をタップ＝入れずに閉じる
  const b = e.target.closest('[data-k]'); if (b) padKey(b.dataset.k);
};
document.addEventListener('keydown', e => {   // パソコンのキーボードでも打てる
  if (!KP.id) { if (e.key === 'Enter' && PAD_GROUPS.flat().includes(e.target.id)) { e.preventDefault(); padOpen(e.target.id); } return; }
  const k = /^[0-9.]$/.test(e.key) ? e.key : { Enter: 'ok', Tab: 'next', Backspace: 'back', Delete: 'clear', ArrowUp: '+', ArrowDown: '-' }[e.key];
  if (e.key === 'Escape') padClose(); else if (k) { e.preventDefault(); padKey(k); }
});

// ===== 一覧 =====
function renderLogs() {
  const rows = [...S.logs].sort((a, b) => (b.date + b.id) > (a.date + a.id) ? 1 : -1);
  const t = document.getElementById('logTable'); t.className = 'logs';
  const v = (x, d) => x == null || x === '' ? '<span class="mute">－</span>' : (d != null ? (+x).toFixed(d) : x);
  t.innerHTML = '<tr><th></th><th>日付</th><th>時間</th><th>km</th><th>時速</th><th>角度</th><th>心拍</th></tr>' +
    rows.map(l => `<tr><td><button data-edit="${l.id}" title="直す">✏</button><button data-del="${l.id}" title="消す">×</button></td><td>${l.date.slice(2).replace(/-/g, '/')}</td>` +
      `<td class="num">${fmtHM(l.min)}</td><td class="num">${fmtKm(l.km)}</td><td class="num">${v(l.speed, 1)}</td><td class="num">${v(l.incline)}</td><td class="num">${v(l.hr)}</td></tr>`).join('') +
    (rows.length ? '' : '<tr><td colspan="7" class="mute">まだ記録がありません</td></tr>');
}
document.getElementById('logTable').onclick = e => {
  const ed = e.target.dataset.edit;
  if (ed) { startEdit(S.logs.find(x => String(x.id) === ed)); return; }
  const id = e.target.dataset.del;
  if (!id) return;
  const l = S.logs.find(x => String(x.id) === id);
  if (!confirm(`${l.date} ${fmtHM(l.min)}（${fmtKm(l.km)} km）を消しますか？`)) return;
  markDel(id); S.logs = S.logs.filter(x => String(x.id) !== id);
  changed();
};

// ===== 振り返り（日・週・月・3か月・半年・年） =====
const UNITS = { day: '日', week: '週', month: '月', q: '3か月', half: '半年', year: '年' };
const pd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
function periodOf(ds, u) {   // その日が入る期間の [始まり, 次の始まり, 見出し]。週は月曜から
  const d = pd(ds), y = d.getFullYear(), m = d.getMonth();
  if (u === 'day') { const e = new Date(y, m, d.getDate() + 1); return [d, e, `${m + 1}/${d.getDate()}（${'日月火水木金土'[d.getDay()]}）`]; }
  if (u === 'week') {
    const s = new Date(y, m, d.getDate() - (d.getDay() + 6) % 7), e = new Date(s); e.setDate(s.getDate() + 7);
    const l = new Date(e); l.setDate(e.getDate() - 1);
    return [s, e, `${s.getMonth() + 1}/${s.getDate()}〜${l.getMonth() + 1}/${l.getDate()}`];
  }
  if (u === 'month') return [new Date(y, m, 1), new Date(y, m + 1, 1), `${y}年${m + 1}月`];
  if (u === 'q') { const s = m - m % 3; return [new Date(y, s, 1), new Date(y, s + 3, 1), `${y}年${s + 1}〜${s + 3}月`]; }
  if (u === 'half') { const s = m < 6 ? 0 : 6; return [new Date(y, s, 1), new Date(y, s + 6, 1), `${y}年${s ? '後半（7〜12月）' : '前半（1〜6月）'}`]; }
  return [new Date(y, 0, 1), new Date(y + 1, 0, 1), `${y}年`];
}
// 期間ごとにまとめる（新しい順）。記録のない期間も、いちばん古い記録から今日まで並べる
function summarize(u, logs, limit) {
  logs = logs || S.logs;
  const out = [];
  if (!logs.length) return out;
  const first = logs.reduce((a, l) => l.date < a ? l.date : a, todayStr());
  let [s, e, label] = periodOf(todayStr(), u);
  const firstStart = periodOf(first, u)[0];
  limit = limit || (u === 'day' ? 62 : 400);
  while (s >= firstStart && out.length < limit) {
    const ss = todayStr(s), es = todayStr(e);
    const ls = logs.filter(l => l.date >= ss && l.date < es);
    const r = { label, start: ss, min: 0, km: 0, days: new Set(), n: ls.length, hrSum: 0, hrMin: 0, incSum: 0, incMin: 0 };
    ls.forEach(l => {
      r.min += l.min; r.km += l.km; r.days.add(l.date);
      if (l.hr != null) { r.hrSum += l.hr * l.min; r.hrMin += l.min; }
      if (l.incline != null) { r.incSum += l.incline * l.min; r.incMin += l.min; }
    });
    r.days = r.days.size;
    r.hr = r.hrMin ? r.hrSum / r.hrMin : null;
    r.incline = r.incMin ? r.incSum / r.incMin : null;
    r.speed = r.min ? r.km / (r.min / 60) : null;
    out.push(r);
    const prev = new Date(s); prev.setDate(prev.getDate() - 1);
    [s, e, label] = periodOf(todayStr(prev), u);
  }
  return out;
}
let curUnit = 'day';
document.getElementById('units').onclick = e => {
  const u = e.target.dataset.u; if (!u) return;
  curUnit = u;
  document.querySelectorAll('#units button').forEach(b => b.classList.toggle('on', b === e.target));
  renderSummary();
};
function renderSummary() {
  const rows = summarize(curUnit), u = UNITS[curUnit];
  const now = document.getElementById('sumNow'), tb = document.getElementById('sumTable');
  if (!rows.length) { now.innerHTML = 'まだ記録がありません'; tb.innerHTML = ''; return; }
  const a = rows[0], b = rows[1];
  const diff = b ? a.min - b.min : null;
  const word = { day: '今日', week: '今週', month: '今月', q: 'この 3 か月', half: 'この半年', year: '今年' }[curUnit];
  now.innerHTML = `${word}（${a.label}）<br><b>${fmtHM(a.min)}</b>　<b>${fmtKm(a.km)}</b> km　${curUnit === 'day' ? '' : a.days + ' 日 歩いた'}<br>` +
    `<span class="mute">平均 時速 ${a.speed ? a.speed.toFixed(1) : '－'}・角度 ${a.incline != null ? a.incline.toFixed(1) : '－'}・心拍 ${a.hr ? Math.round(a.hr) : '－'}</span>` +
    (b ? `<br>前の${u}より <span class="${diff >= 0 ? 'up' : 'down'}">${diff >= 0 ? '＋' : '－'}${fmtHM(Math.abs(diff))}</span>` : '');
  const max = Math.max(...rows.map(r => r.min), 1);
  tb.innerHTML = `<tr><th>${u}</th><th></th><th>時間</th><th>km</th>${curUnit === 'day' ? '' : '<th>日</th>'}<th>角度</th><th>心拍</th></tr>` +
    rows.map(r => `<tr><td class="lbl">${r.label}</td><td class="barc"><div class="sbar" style="width:${100 * r.min / max}%"></div></td>` +
      `<td class="num">${r.min ? fmtHM(r.min) : '<span class="mute">－</span>'}</td><td class="num">${r.min ? fmtKm(r.km) : ''}</td>` +
      (curUnit === 'day' ? '' : `<td class="num">${r.days || ''}</td>`) +
      `<td class="num">${r.incline != null ? r.incline.toFixed(1) : ''}</td><td class="num">${r.hr ? Math.round(r.hr) : ''}</td></tr>`).join('');
}

// ===== スプレッドシートへのバックアップ（GAS） =====
// 開くだけでつながる：保存先は最初から入れてある（v1.7.0。けんさんの希望で、つなぐ操作・合言葉はなし）
// 公開先で開いたときだけ本物につながる。パソコンで試すとき（localhost）はつながない
var SYNC_URL = location.hostname === 'ken811224-lgtm.github.io' ? 'https://script.google.com/macros/s/AKfycbz1akrQjmEQkkU4Nj2bOgr-GJ_14_c0_sWQCUShqMUO30X_4SVW6ucQ5w-RKtNXzLjMFg/exec' : '';
var SKEY = 'treadmillJapan_sync';
var SY = (() => { try { return JSON.parse(localStorage.getItem(SKEY)) || {}; } catch (e) { return {}; } })();
const saveSync = () => localStorage.setItem(SKEY, JSON.stringify(SY));
function showCloud() {
  const done = SY.sentRev === S.rev;
  document.getElementById('cloud').textContent = !SYNC_URL ? '' : done ? '☁✓' : SY.err ? '☁！' : '☁…';
  document.getElementById('syncStatus').textContent = !SYNC_URL ? '試し用の画面なので、つないでいません。' :
    (done ? 'ぜんぶ保存してあります。' : SY.err ? `まだ送れていません（自動でやり直します）：${SY.err}` : 'まだ送っていない変更があります（自動で送ります）。') +
    (SY.lastAt ? `　最後に保存した時刻：${new Date(SY.lastAt).toLocaleString('ja-JP')}` : '');
}
async function gasCall(body) {
  const res = await fetch(SYNC_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), redirect: 'follow' });
  const t = await res.text();
  let j; try { j = JSON.parse(t); } catch (e) { throw new Error('保存先から答えが読めません'); }
  if (!j.ok) throw new Error(j.error || 'うまくいきませんでした');
  return j;
}
// シートに書く表（アプリで計算して送る）
function sheetTables() {
  const DOW = '日月火水木金土';
  const logs = [...S.logs].sort((a, b) => (a.date + a.id) > (b.date + b.id) ? 1 : -1).map(l =>
    [l.date, DOW[pd(l.date).getDay()], l.min, l.km, l.speed, l.incline, l.hr, l.how || '', String(l.id), l.at || '']);
  const sums = {};
  [['day', '日ごと'], ['week', '週ごと'], ['month', '月ごと'], ['q', '3か月ごと'], ['half', '半年ごと'], ['year', '年ごと']].forEach(([u, name]) => {
    sums[name] = summarize(u, null, 5000).reverse().filter(r => u !== 'day' || r.min > 0).map(r =>
      [r.start, r.label, Math.round(r.min * 10) / 10, Math.round(r.km * 100) / 100, r.days, r.n,
        r.speed ? Math.round(r.speed * 10) / 10 : '', r.incline != null ? Math.round(r.incline * 10) / 10 : '', r.hr ? Math.round(r.hr) : '']);
  });
  return { logs, sums };
}
// 中身が同じかを見る用（並び順と rev は見ない）
function sameKey(d) {
  const st = v => Array.isArray(v) ? v.map(st) : v && typeof v === 'object' ? Object.keys(v).sort().map(k => [k, st(v[k])]) : v;
  const c = Object.assign({}, d, { logs: [...d.logs].sort((a, b) => a.id - b.id), del: d.del || {} });
  delete c.rev; delete c.run;
  return JSON.stringify(st(JSON.parse(JSON.stringify(c))));
}
// 端末の記録と控えの記録を合わせる（どちらかにしかない記録も残す。同じ記録は新しく直したほう。消した記録は消えたまま）
function mergeState(mine, theirs, useTheirs) {
  const out = JSON.parse(JSON.stringify(useTheirs ? theirs : mine));
  const del = Object.assign({}, theirs.del);
  Object.entries(mine.del || {}).forEach(([id, at]) => { if (!del[id] || del[id] < at) del[id] = at; });
  const m = new Map();
  [...theirs.logs, ...mine.logs].forEach(l => { const o = m.get(l.id); if (!o || (l.at || '') >= (o.at || '')) m.set(l.id, l); });
  out.logs = [...m.values()].filter(l => !del[l.id] || (l.at || '') > del[l.id]).sort((a, b) => a.id - b.id);
  out.logs.forEach(l => { delete del[l.id]; });
  out.del = del;
  out.reached = {};
  [theirs.reached, mine.reached].forEach(src => Object.entries(src || {}).forEach(([k, R]) => {
    const to = out.reached[k] = out.reached[k] || {};
    Object.entries(R).forEach(([id, d]) => { if (!to[id] || d < to[id]) to[id] = d; });
  }));
  out.rev = Math.max(mine.rev || 0, theirs.rev || 0) + 1;
  return out;
}
// 合わせた中身を画面に出す
function adopt(d) {
  S = d;
  localStorage.setItem(KEY, JSON.stringify(S));
  Object.keys(COURSES).forEach(rebuildCourse);
  selCourse.value = S.course; document.getElementById('goal').value = S.goal;
  if (!S.logs.some(l => l.id === lastAdded)) lastAdded = null;
  fillCond(); drawCourse(); renderLogs(); renderGrass(); renderCp(); render();
  map.setView(here(), 7);
}
let syncing = false, syncTimer = null;
const syncBusy = () => !!KP.id || !!editId || arriveShowing;   // 入力中・到着の演出中は、画面を入れかえない
function syncSoon(ms) { showCloud(); if (!SYNC_URL) return; clearTimeout(syncTimer); syncTimer = setTimeout(() => syncNow(false), ms || 1000); }
async function syncNow(manual) {
  if (!SYNC_URL) { if (manual) alert('試し用の画面なので送りません'); return; }
  if (syncing) return;   // 終わったときに、変わっていればもう一度送る
  if (navigator.onLine === false) { if (manual) alert('電波がありません。つながったら自動で送ります'); return; }
  syncing = true;
  let next = 0;
  const btn = document.getElementById('bSync'); if (manual) btn.textContent = '送っています…';
  try {
    const got = await gasCall({ action: 'pull' });   // 先に控えを見て、合わせてから送る（空の端末で控えを消さない）
    const theirs = got.state ? load(got.state) : null;
    if (got.state && !JSON.parse(got.state).logs) throw new Error('控えの中身が読めません');
    if (theirs) {
      const useTheirs = !S.logs.length && !SY.lastAt || (!!SY.lastAt && SY.sentRev === S.rev);   // 初めての端末・この端末で何も変えていないとき
      const m = mergeState(S, theirs, useTheirs);
      if (sameKey(m) !== sameKey(S)) {
        if (syncBusy()) { next = 10000; return; }
        adopt(m);
      }
    }
    const rev = S.rev;
    if (!theirs || sameKey(S) !== sameKey(theirs)) {
      const t = sheetTables();
      await gasCall({ action: 'save', app: APP_VERSION, logs: t.logs, sums: t.sums, state: JSON.stringify(S) });
    }
    SY.sentRev = rev; SY.lastAt = Date.now(); SY.err = ''; saveSync();
    if (S.rev !== rev) next = 1000;
    if (manual) alert(`スプレッドシートに保存しました（記録 ${S.logs.length} 件）`);
  } catch (err) {
    SY.err = err.message; saveSync(); next = 60000;
    if (manual) alert('送れませんでした（あとで自動でやり直します）：' + err.message);
  } finally { syncing = false; btn.textContent = '☁ 今すぐ保存'; if (next) syncSoon(next); else showCloud(); }
}
if (/setup=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);   // 前の「開いてつなぐ QR」で開いたとき
document.getElementById('bSync').onclick = () => syncNow(true);
window.addEventListener('online', () => syncSoon(2000));
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') syncSoon(1500); });

function renderCp() {
  const c = COURSES[S.course];
  const R = S.reached[S.course + '@' + S.courseStartKm] || {};
  document.getElementById('cpTable').innerHTML = '<tr><th>場所</th><th>km</th><th>着いた日</th><th></th></tr>' +
    c.points.map((p, i) => `<tr class="${R[p[5]] ? 'cp-done' : 'cp-yet'}" data-cp="${i}"><td>${R[p[5]] ? '✅' : (isCustom(p) ? '📍' : '⬜')} ${esc(p[0])}<br><span class="mute">${esc(p[1])}</span></td>` +
      `<td class="num">${c.cum[i].toFixed(1)}</td><td>${R[p[5]] ? R[p[5]].slice(5).replace('-', '/') : ''}</td>` +
      `<td>${isCustom(p) ? `<button data-ren="${p[5]}" title="名前・メモを直す">✏</button><button data-delwp="${p[5]}" title="この経由地を消す">×</button>` : ''}</td></tr>`).join('');
}
document.getElementById('cpTable').onclick = e => {
  const ren = e.target.dataset.ren, del = e.target.dataset.delwp;
  if (ren || del) {
    const list = S.wp[S.course], w = list.find(x => x.id === (ren || del));
    if (del) {
      if (!confirm(`経由地「${w.name}」を消しますか？`)) return;
      S.wp[S.course] = list.filter(x => x.id !== del);
    } else {
      const n = prompt('経由地の名前', w.name); if (n === null) return;
      const m = prompt('メモ（着いたときに出ます。空でもよい）', w.note || ''); if (m === null) return;
      w.name = n.trim() || w.name; w.note = m.trim();
    }
    afterWpChange(); return;
  }
  const tr = e.target.closest('tr[data-cp]');
  if (!tr) return;
  const p = COURSES[S.course].points[+tr.dataset.cp];
  map.setView([p[2], p[3]], 12); cpMarkers[+tr.dataset.cp].openPopup();
  document.getElementById('map').scrollIntoView({ behavior: 'smooth', block: 'center' });
};

// ===== 経由地 =====
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]); }
// 足したり消したりしたあと：作り直して、今より後ろに入った経由地は「通った」にしておく（演出は出さない）
function afterWpChange() {
  rebuildCourse(S.course);
  const c = COURSES[S.course], key = S.course + '@' + S.courseStartKm;
  const R = S.reached[key] = S.reached[key] || {};
  const p = coursePos(courseKmNow());
  for (let i = 0; i <= p.i; i++) if (!R[c.points[i][5]]) R[c.points[i][5]] = todayStr();
  save(); drawCourse(); renderCp(); render();
}
function addWp(name, pref, lat, lng, note) {
  S.wp[S.course] = S.wp[S.course] || [];
  S.wp[S.course].push({ id: 'c' + Date.now() + Math.floor(Math.random() * 1000), name, pref, lat, lng, note: note || '' });
}
// 地図の場所から町の名前を調べる（OpenStreetMap の Nominatim。だめなら空）
async function placeName(lat, lng) {
  try {
    const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat.toFixed(5)}&lon=${lng.toFixed(5)}&zoom=14&accept-language=ja`);
    if (!r.ok) return null;
    const j = await r.json(), a = j.address || {};
    if (!j.address || a.country_code !== 'jp') return null;
    const muni = a.city || a.town || a.village || a.county || '';
    const sub = a.suburb || a.quarter || a.neighbourhood || a.hamlet || '';
    const name = (sub && muni) ? muni + ' ' + sub : (muni || sub);
    return name ? { name, pref: a.province || a.state || '' } : null;
  } catch (e) { return null; }
}
let addMode = false;
const wpHint = document.getElementById('wpHint');
document.getElementById('bAddWp').onclick = () => {
  addMode = !addMode;
  wpHint.hidden = !addMode;
  document.getElementById('bAddWp').classList.toggle('on', addMode);
};
map.on('click', async ev => {
  if (!addMode) return;
  addMode = false; wpHint.hidden = true; document.getElementById('bAddWp').classList.remove('on');
  const { lat, lng } = ev.latlng;
  const tmp = L.circleMarker([lat, lng], { radius: 7, color: '#5b8fd9' }).addTo(map);
  const f = await placeName(lat, lng);
  const n = prompt('経由地の名前', f ? f.name : '');
  tmp.remove();
  if (n === null || !n.trim()) return;
  addWp(n.trim(), f ? f.pref : '', lat, lng, '');
  afterWpChange();
});
// おまかせ：今いる所から次の目的地まで ○km ごとに町を足す
document.getElementById('bAutoWp').onclick = async () => {
  const step = parseFloat(document.getElementById('autoStep').value);
  if (!(step >= 1)) { alert('1 km 以上にしてください'); return; }
  const c = COURSES[S.course], p = coursePos(courseKmNow());
  const a = c.points[p.i], b = c.points[p.i + 1];
  const segLen = c.cum[p.i + 1] - c.cum[p.i];
  const spots = [];
  for (let d = p.d + step; d < c.cum[p.i + 1] - step / 2; d += step) spots.push((d - c.cum[p.i]) / segLen);
  if (!spots.length) { alert(`${b[0]} まで ${step} km もないので、足す所がありません`); return; }
  if (spots.length > 40) { alert(`${b[0]} まで遠いので、${step} km ごとだと ${spots.length} か所になります。km を大きくしてください（40 か所まで）`); return; }
  if (!confirm(`${b[0]} までのあいだに、${step} km ごとに 最大 ${spots.length} か所 足します。\n（町の名前を調べるので、少し時間がかかります）`)) return;
  const btn = document.getElementById('bAutoWp'); btn.disabled = true;
  let added = 0, last = a[0];
  for (let k = 0; k < spots.length; k++) {
    btn.textContent = `調べています ${k + 1}/${spots.length}`;
    const t = spots[k], lat = a[2] + (b[2] - a[2]) * t, lng = a[3] + (b[3] - a[3]) * t;
    const f = await placeName(lat, lng);
    if (f && f.name !== last && f.name !== b[0]) { addWp(f.name, f.pref, lat, lng, ''); added++; last = f.name; }
    await new Promise(r => setTimeout(r, 1100));   // Nominatim は 1 秒に 1 回まで
  }
  btn.disabled = false; btn.textContent = 'おまかせで足す';
  afterWpChange();
  alert(added ? `${added} か所 足しました（海の上などは名前がないので飛ばしました）` : '足せる町が見つかりませんでした（海の上・ネットにつながっていない など）');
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
  renderSummary();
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
resetManual();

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
      const now = new Date().toISOString(), del = Object.assign({}, S.del, d.del);
      S.logs.forEach(l => { del[l.id] = now; });
      d.logs.forEach(l => { delete del[l.id]; l.at = now; });
      d.del = del;
      S = d; save(); location.reload();
    } catch (err) { alert('読み込めませんでした（この アプリで書き出したファイルを選んでください）'); }
  };
  fr.readAsText(f);
  e.target.value = '';
};

// 地図のボタン
function zoomLabels() { document.getElementById('map').classList.toggle('far', map.getZoom() < 10); }
map.on('zoomend', zoomLabels);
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
  // 前の版から：今より後ろに新しく入った経由地も、演出なしで「通った」にする
  const R = S.reached[key] = S.reached[key] || {};
  const p = coursePos(courseKmNow());
  let n = 0;
  for (let i = 0; i <= p.i; i++) { const id = COURSES[S.course].points[i][5]; if (!R[id]) { R[id] = todayStr(); n++; } }
  if (n) save();
})();
renderLogs(); renderCp(); renderGrass(); render();
if (S.logs.length || S.run) map.setView(here(), 7); else fitWhole();
setInterval(() => { if (todayStr() !== lastDay) { lastDay = todayStr(); render(); renderGrass(); } }, 60000);   // 日付が変わったら
let lastDay = todayStr();

syncSoon(1500);   // 開いたら控えと合わせる

// ===== 新しい版への入れかえ（共通部品 ウェブアプリ_自動更新） =====
if (window.AutoUpdate && location.protocol === 'https:') {
  AutoUpdate.start({
    isBusy: () => document.getElementById('arrive').style.display === 'flex' || !!KP.id,
    beforeReload: () => save()
  });
  document.getElementById('aClose').addEventListener('click', () => setTimeout(() => AutoUpdate.idle(), 300));
}
