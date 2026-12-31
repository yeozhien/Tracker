// 家庭旅行: Chinese, view-only copy of the Family Trip page, shared by mom.html and dad.html.
// The main app keeps the trip in one hidden row ('ptrip') of each parent's own table; changed photos sit in 'ptripph-<name>' rows.
(function () {
  var CSS = `#tripView{position:fixed;inset:0;z-index:10004;background:#fff;color:#0c1b2a;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;font:500 16px/1.35 'Plus Jakarta Sans',system-ui,sans-serif;font-variant-numeric:tabular-nums;color-scheme:light}
#tripView *{box-sizing:border-box;min-width:0}#tripView button{font:inherit;color:inherit;cursor:pointer;border:0;background:none;padding:0}#tripView h1,#tripView h2,#tripView h3,#tripView p{margin:0}
#tripView :focus-visible{outline:3px solid #0b63c4;outline-offset:2px}
#tripView .tv-pg{max-width:560px;margin:0 auto}
#tripView .tv-hero{position:relative;height:480px;color:#fff;background:#24435c;overflow:hidden}
#tripView .tv-sl{display:flex;height:100%;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}#tripView .tv-sl::-webkit-scrollbar{display:none}#tripView .tv-sl img{display:block;flex:none;width:100%;max-width:none;height:100%;object-fit:cover;scroll-snap-align:start}
#tripView .tv-sh{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(6,18,32,.4),rgba(6,18,32,0) 26%,rgba(6,18,32,.7) 55%,rgba(6,18,32,.92))}
#tripView .tv-top{position:absolute;top:calc(env(safe-area-inset-top,0px) + 14px);display:inline-flex;align-items:center;justify-content:center;gap:6px;min-width:44px;height:44px;border-radius:22px;background:rgba(10,14,24,.72);color:#fff;font-size:14px;font-weight:700}
#tripView .tv-tx{position:absolute;left:20px;right:20px;bottom:76px;pointer-events:none}#tripView .tv-tx p{font-size:15px;font-weight:700}#tripView .tv-tx h1{font-size:33px;line-height:1.08;font-weight:800;letter-spacing:-.02em;margin:6px 0 12px;color:#fff;text-wrap:balance;overflow-wrap:anywhere}
#tripView #tvCd{display:flex;flex-wrap:wrap;gap:8px clamp(8px,2.6vw,14px);--w:clamp(24px,8.3vw,38px);--h:calc(var(--w)*1.5)}#tripView .tv-g{text-align:center;font-size:13px;font-weight:600}#tripView .tv-g>div{display:flex;gap:3px;margin-bottom:5px}
#tripView .tv-d{position:relative;width:var(--w);height:var(--h);perspective:180px;font:600 calc(var(--w)*1.28)/var(--h) 'Barlow Condensed','Arial Narrow',sans-serif;color:#fff;filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))}
#tripView .tv-d i{position:absolute;left:0;right:0;height:calc(50% - .5px);overflow:hidden;font-style:normal;background:#2b2d33;box-shadow:inset 0 0 0 1px rgba(255,255,255,.16);backface-visibility:hidden}#tripView .tv-d i span{position:absolute;left:0;right:0;height:var(--h);text-align:center}
#tripView .tv-d .t{top:0;border-radius:4px 4px 0 0;transform-origin:50% 100%}#tripView .tv-d .t span{top:0}#tripView .tv-d .b{bottom:0;background:#1b1c21;border-radius:0 0 4px 4px;transform-origin:50% 0}#tripView .tv-d .b span{bottom:0}
#tripView .tv-d .f1{animation:tvF1 .22s ease-in forwards}#tripView .tv-d .f2{transform:rotateX(90deg);animation:tvF2 .22s .22s ease-out forwards}
#tripView .tv-day .tv-d{color:#17181d}#tripView .tv-day .tv-d i{background:#ffd02e}#tripView .tv-day .tv-d .b{background:#f5bd00}
@keyframes tvF1{to{transform:rotateX(-90deg)}}@keyframes tvF2{to{transform:rotateX(0)}}
#tripView .tv-dots{position:absolute;left:0;right:0;bottom:28px;display:flex;justify-content:center}#tripView .tv-dots button{width:26px;height:44px;display:flex;align-items:center;justify-content:center}#tripView .tv-dots i{width:8px;height:8px;border-radius:4px;background:rgba(255,255,255,.55)}#tripView .tv-dots [aria-current=true] i{width:22px;background:#fff}
#tripView #tvBox{position:relative;margin-top:-26px;background:#fff;border-radius:26px 26px 0 0;padding:20px 16px calc(env(safe-area-inset-bottom,0px) + 40px);display:flex;flex-direction:column;gap:16px}
#tripView .tv-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;border-radius:18px;background:#eef2f6;padding:4px}#tripView .tv-tabs button{min-height:44px;font-size:14px;font-weight:700;border-radius:14px}#tripView .tv-tabs [aria-selected=true]{background:#0c1b2a;color:#fff}
#tripView .tv-tot{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}#tripView .tv-tot div{background:#e6f0fb;border-radius:14px;padding:12px 14px}#tripView .tv-tot div:first-child{background:#eef2f6}#tripView .tv-tot span{display:block;font-size:14px;font-weight:600}#tripView .tv-tot b{display:block;font-size:clamp(18px,5.6vw,24px);font-weight:800;line-height:1.3}#tripView .tv-tot small{font-size:13px}
#tripView .tv-row{display:flex;width:100%;align-items:center;gap:12px;min-height:60px;padding:8px 0;text-align:left;border-bottom:1px solid #e6ebf0}#tripView .tv-row:last-child{border-bottom:0}#tripView .tv-ic{display:flex;align-items:center;justify-content:center;flex:none;width:38px;height:38px;border-radius:12px;background:#e6f0fb;color:#0b63c4}
#tripView .tv-n{flex:1;font-size:15px;font-weight:600;line-height:1.25;overflow-wrap:anywhere}#tripView .tv-row small{display:block;font-size:13px;font-weight:500;color:#55677a;margin-top:2px}#tripView .tv-m{font-size:15px;font-weight:700;text-align:right;white-space:nowrap}#tripView .tv-chip{display:inline-block;background:#0b63c4;color:#fff;border-radius:10px;padding:8px 13px;font-size:14px}
#tripView .ok{color:#15803d}#tripView .pj,#tripView .tv-row small.pj{color:#bf4b08}
#tripView .tv-gh{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;padding:0 0 8px;border-bottom:2px solid #0c1b2a}#tripView .tv-gh h3{font-size:17px;line-height:1.2;font-weight:800}#tripView .tv-gh p{font-size:13px;font-weight:600;color:#55677a;margin-top:2px}#tripView .tv-gh>div{flex:1}#tripView .tv-gh b{flex:none;font-size:15px;font-weight:800;white-space:nowrap}#tripView .tv-gs{display:flex;flex-direction:column;gap:22px;padding-top:4px}
#tripView .tv-plus{flex:none;width:44px;height:44px;margin:-8px -8px -8px 0;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#0b63c4}#tripView .tv-t{flex:none;width:48px;font-size:15px;font-weight:700;color:#55677a}#tripView .tv-t small{display:block;font-size:13px;font-weight:600;color:#55677a;margin-top:1px}#tripView .tv-day1 .tv-gh{align-items:center;gap:14px;padding-bottom:10px}#tripView .tv-day1 .tv-gh p{font-size:16px;line-height:1.3;font-weight:800;color:#0c1b2a;margin:0}#tripView .tv-gh .tv-cal{flex:none;width:58px;border-radius:11px;overflow:hidden;background:#fff;border:1px solid #ccd5df;box-shadow:0 2px 5px rgba(12,27,42,.14);text-align:center;color:#0c1b2a;font-size:12px;line-height:1;font-weight:700}#tripView .tv-cal i,#tripView .tv-cal b,#tripView .tv-cal span{display:block;font-style:normal}#tripView .tv-cal i{background:#c8102e;color:#fff;padding:4px 0;font-weight:800}#tripView .tv-gh .tv-cal b{font-size:26px;line-height:1;padding:5px 0 2px}#tripView .tv-cal span{padding-bottom:6px;color:#55677a}#tripView .tv-day1 .tv-row{min-height:48px}
@media(min-width:900px){#tripView .tv-pg{max-width:1160px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);align-items:start;gap:24px;padding:24px}#tripView .tv-hero{position:sticky;top:24px;height:calc(100vh - 48px);max-height:760px;border-radius:26px}#tripView #tvBox{margin:0;padding:0 0 24px;border-radius:0}#tripView .tv-tot b{font-size:24px}}
@media(prefers-reduced-motion:no-preference){#tripView .tv-sl{scroll-behavior:smooth}}
#tripView{font-family:system-ui,-apple-system,'PingFang SC','Noto Sans SC','Microsoft YaHei',sans-serif}
#tripView .tv-tx p{font-size:17px}#tripView .tv-tx h1{letter-spacing:0;line-height:1.2}#tripView .tv-g{font-size:15px}
#tripView .tv-d{font-family:'Barlow Condensed','PingFang SC','Noto Sans SC',sans-serif}
#tripView .tv-tabs button{font-size:17px;min-height:50px}#tripView .tv-tot span{font-size:16px}#tripView .tv-tot small{font-size:15px}
#tripView .tv-n,#tripView .tv-m{font-size:18px}#tripView .tv-row small{font-size:15px}#tripView .tv-gh h3{font-size:20px}#tripView .tv-gh p{font-size:15px}#tripView .tv-gh b{font-size:18px}
#tripView .tv-gh .tv-cal{width:66px;font-size:15px}#tripView .tv-gh .tv-cal b{font-size:30px}#tripView .tv-day1 .tv-gh p{font-size:18px}
#tripView .tv-t{width:56px;font-size:17px}#tripView .tv-t small{font-size:15px}#tripView .tv-tbd{color:#55677a;font-weight:600}
#tripView .tv-cr{font-size:12px;color:#5b6170;margin:6px 0 0}#tripView .tv-cr a{color:inherit}
#tripCard{position:relative;display:block;width:100%;height:132px;padding:0;border:0;border-radius:18px;overflow:hidden;color:#fff;text-align:left;font:inherit;cursor:pointer;background:#24435c}
#tripCard[hidden]{display:none}#tripCard img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}#tripCard::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,18,32,.1),rgba(6,18,32,.82))}
#tripCard span{position:absolute;z-index:1;left:16px;right:16px;bottom:12px;display:flex;align-items:flex-end;justify-content:space-between;gap:12px;font-size:20px;font-weight:800;line-height:1.25;text-wrap:balance}#tripCard b{flex:none;background:#ffd02e;color:#17181d;border-radius:10px;padding:4px 10px;font-size:18px}`;
  var PH = [['nanjing', '南京'], ['shanghai', '上海'], ['ship', '邮轮'], ['seoul', '首尔'], ['night', '上海夜景']];
  var GROUPS = [['nanjing', '南京', '6月6日至8日'], ['baoshan', '上海（宝山）', '6月8日至9日'], ['cruise', '海洋光谱号（首尔邮轮）', '6月9日至13日'], ['shanghai', '上海', '6月13日至16日'], ['general', '综合', '']];
  var CATS = { Food: '餐饮', Transport: '交通', Attractions: '景点', Shopping: '购物', 'Cruise onboard': '船上消费', Tips: '小费', Other: '其他' };
  var CITY = { Nanjing: '南京', Shanghai: '上海', Cruise: '邮轮', Seoul: '首尔', Other: '其他' }, PAY = { Me: '孩子', Mum: '妈妈', Dad: '爸爸' };
  var ICONS = {
            Flight: '<path d="M10.5 13.5L3 11l1.5-1.5 7 .5L16 5.5a2 2 0 0 1 3 3L14 13l.5 7L13 21.5l-2.5-8z"/>', Hotel: '<path d="M3 18V6M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/>',
            Train: '<rect x="6" y="3" width="12" height="14" rx="3"/><path d="M6 11h12M9 17l-2 4M15 17l2 4"/>', Cruise: '<path d="M3 18c1.5 1.5 3 1.5 4.5 0 1.5 1.5 3 1.5 4.5 0 1.5 1.5 3 1.5 4.5 0 1.5 1.5 3 1.5 4.5 0M5 15l-1-4h16l-2 4M8 11V7h8v4M12 7V4"/>',
            Insurance: '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/>', Other: '<path d="M20 12l-8 8-9-9V3h8z"/><path d="M7.5 7.5h.01"/>'
        }, BAG = '<path d="M6 8h12l1 12H5zM9 8a3 3 0 0 1 6 0"/>';
  var sb = null, table = '', data = null, raw = '', photos = {}, tab = 'pre', tick = null, slide = null, busy = false;
  var $ = function (i) { return document.getElementById(i); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  var money = function (v) { return 'S$' + (+v || 0).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
  var amt = function (x) { return +x.a > 0 ? +x.a : +x.p || 0; }, sum = function (l) { return l.reduce(function (t, x) { return t + amt(x); }, 0); };
  var ico = function (p, s) { return '<svg width="' + (s || 22) + '" height="' + (s || 22) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };

  // ---- item names: the main app sends a translation with each one (data.z); until it does, they are put into Chinese when every word is known, otherwise shown as typed ----
  var D = {
    'royal caribbean': '皇家加勒比', 'spectrum of the seas': '海洋光谱号', 'shore excursions?': '岸上观光', 'base fare': '基本船费', 'port (?:tax|taxes|fees?)': '港务费', 'add-?ons?|extras?': '附加项目', 'gratu\\w*|tips?|tipping': '小费', 'drinks? package': '饮料套餐', 'wi-?fi': '无线网络', 'onboard': '船上', 'balcony': '阳台房', 'cabins?': '船舱', 'cruise': '邮轮',
    'flight tickets?|air ?tickets?|plane tickets?|flights?|airfare': '机票', 'travel insurance': '旅行保险', 'insurance': '保险', 'visas?': '签证', 'passports?': '护照', 'e-?sim|sim cards?': '电话卡', 'data plan': '流量套餐', 'luggage|baggage|suitcases?': '行李', 'high-?speed (?:train|rail)': '高铁', 'train tickets?': '火车票', 'trains?': '火车', 'metro|subway|mrt': '地铁', 'bus(?:es)?': '巴士', 'taxis?|cabs?|didi|grab': '德士', 'ferry': '渡轮', 'airport': '机场', 'transfers?': '接送', 'transport': '交通', 'parking': '停车费',
    '(?:nanjing )?cent(?:ral|re|er) hotel(?:,? nanjing)?': '南京中心大酒店', '(?:shanghai )?(?:baoshan )?(?:delta|detal) hotels?(?: by marriott)?(?:,? shanghai)?(?:,? baoshan)?': '上海宝山德尔塔酒店', '(?:shanghai )?green court(?: (?:hotel|residences?|serviced apartments?))?(?:,? shanghai)?': '上海黄浦碧云苑服务公寓', '(?:shanghai )?green court (?:residences?|serviced apartments?) (?:city cent(?:er|re)|people.?s square)(?:,? shanghai)?': '上海黄浦碧云苑服务公寓', '(?:shanghai )?green court premier(?: jinqiao)?(?:,? shanghai)?': '上海金桥碧云阁服务公寓', '(?:shanghai )?grand central hotel(?:,? shanghai)?': '上海大酒店', 'holiday inn express': '智选假日酒店', 'holiday inn': '假日酒店', 'marriott': '万豪', 'hilton': '希尔顿', 'hyatt': '凯悦',
    'hotels?': '酒店', 'hostel': '旅舍', 'airbnb|homestay': '民宿', 'rooms?': '房间', 'deposit': '订金', 'balance': '余款', 'fees?|charges?': '费用', 'tax(?:es)?': '税费', 'tickets?|admission|entrance': '门票',
    'nanjing': '南京', 'shanghai': '上海', 'baoshan': '宝山', 'seoul': '首尔', 'korea': '韩国', 'china': '中国', 'singapore|\\bsin\\b': '新加坡', 'incheon': '仁川', 'the bund|bund': '外滩', 'disney(?:land)?': '迪士尼', 'yu ?garden|yuyuan': '豫园', 'nanjing road': '南京路', 'confucius temple|fuzimiao': '夫子庙', 'qinhuai(?: river)?': '秦淮河', 'sun yat-?sen mausoleum': '中山陵', 'city wall': '城墙', 'oriental pearl(?: tower)?': '东方明珠', 'gyeongbokgung(?: palace)?': '景福宫', 'myeong-?dong': '明洞', 'n seoul tower|namsan tower': '南山塔', 'museum': '博物馆', 'palace': '宫殿', 'temple': '寺庙', 'night market': '夜市', 'boat ride|river cruise': '游船', 'tour': '旅游团', 'show': '表演',
    'breakfast': '早餐', 'brunch': '早午餐', 'lunch': '午餐', 'dinner': '晚餐', 'supper': '宵夜', 'snacks?': '零食', 'food|meals?': '餐饮', 'drinks?': '饮料', 'coffee': '咖啡', 'tea': '茶', 'milk tea|bubble tea|bbt': '奶茶', 'water': '水', 'ice cream': '冰淇淋', 'cakes?': '蛋糕', 'bread|pastr(?:y|ies)': '面包', 'fruits?': '水果', 'roast(?:ed)? duck': '烤鸭', 'salted duck': '盐水鸭', 'duck': '鸭肉', 'xiao ?long ?bao|soup dumplings?': '小笼包', 'dumplings?': '饺子', 'noodles?': '面', 'ramen': '拉面', 'rice': '饭', 'hot ?pot|steamboat': '火锅', 'haidilao': '海底捞', 'bbq|korean bbq': '烤肉', 'fried chicken': '炸鸡', 'seafood': '海鲜', 'crab': '螃蟹',
    'souvenirs?': '纪念品', 'gifts?|presents?': '礼物', 'shopping': '购物', 'clothes|clothing': '衣服', 'shoes?': '鞋子', 'skincare|cosmetics': '护肤品', 'medicines?|meds': '药品', 'groceries|supermarket': '超市购物', 'convenience store': '便利店', 'massage|spa': '按摩', 'laundry': '洗衣', 'cash': '现金', 'others?|misc(?:ellaneous)?': '其他', 'family': '家庭', 'trip|travel': '旅行', 'mum|mom': '妈妈', 'dad': '爸爸', 'take-?off': '起飞', 'landing|arrive|arrival': '抵达', 'check-?in': '入住', 'check-?out': '退房', 'boarding|board': '登船', 'free (?:day|time|and easy)|free & easy': '自由活动', 'rest': '休息', 'home': '回家', 'morning': '上午', 'afternoon': '下午', 'evening|night': '晚上', 'visit': '参观', 'walk': '散步', 'and|&': '和', 'to': '到', 'for|the|of|at|in': ''
  };
  var KEYS = Object.keys(D).map(function (k) { return [new RegExp('^(?:' + k + ')(?![a-z])', 'i'), D[k]]; });
  function words(s) {
    var out = '', m;
    s = s.trim();
    while (s) {
      if ((m = /^(\d{1,2})(?:st|nd|rd|th)?(?:\s*[-–]\s*(\d{1,2})(?:st|nd|rd|th)?)?\s*jun(?:e)?\b/i.exec(s))) out += '6月' + +m[1] + '日' + (m[2] ? '至' + +m[2] + '日' : '');
      else if ((m = /^(\d+)[- ]?(nights?|days?|pax|persons?|people)\b/i.exec(s))) out += m[1] + (/^n/i.test(m[2]) ? '晚' : /^d/i.test(m[2]) ? '天' : '人');
      else if ((m = /^(?:\s+|\d+(?:\.\d+)?|[+\/,:·\-–()（）]|[^\x00-\x7f]+)/.exec(s))) out += /^\s/.test(m[0]) ? '' : m[0] === '(' ? '（' : m[0] === ')' ? '）' : m[0] === ',' ? '、' : m[0] === '+' ? ' + ' : m[0];
      else { var best = null; KEYS.forEach(function (k) { var q = k[0].exec(s); if (q && (!best || q[0].length > best[0].length)) best = [q[0], k[1]]; }); if (!best) return null; out += best[1]; m = [best[0]]; }
      s = s.slice(m[0].length);
    }
    return out.trim();
  }
  function zh(n) {
    n = String(n || '').trim(); if (!/[a-z]/i.test(n)) return n || '未命名';
    var z = data && data.z; if (z && Object.prototype.hasOwnProperty.call(z, n) && typeof z[n] === 'string' && z[n]) return z[n];
    if (n === 'Nanjing, Shanghai & Seoul Cruise') return '南京、上海和首尔邮轮之旅';
    var m = /^(.*?)\s*\bfrom\s+(.+?)\s+to\s+([^(]+?)\s*(\(.*\))?$/i.exec(n), r;
    if (m) { var a = words(m[2]), b = words(m[3]), k = words(m[1]), t = m[4] ? words(m[4]) : ''; r = a && b && k != null && t != null ? a + '到' + b + k + t : null; }
    else r = words(n);
    return r || n;
  }
  var day = function (s) { var p = String(s || '').split('-'); return p.length === 3 ? +p[1] + '月' + +p[2] + '日' : ''; };
  var wk = function (s) { return '日一二三四五六'[new Date(s + 'T00:00:00Z').getUTCDay()]; };
  function photo(k) { return photos[k] && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(photos[k][1]) ? photos[k][1] : 'trip/' + k + '.jpg'; }
  function range() { var a = data.info.start.split('-'), b = data.info.end.split('-'); return +a[0] + '年' + +a[1] + '月' + +a[2] + '日至' + (a[1] === b[1] ? '' : +b[1] + '月') + +b[2] + '日'; }

  // ---- loading ----
  function load() {
    if (!sb || busy) return; busy = true; var from = sb;
    sb.from(table).select('id,note').eq('id', 'ptrip').then(function (r) {
      busy = false; if (r.error || !r.data || sb !== from) return;
      var s = r.data[0] ? r.data[0].note : ''; if (s === raw) return; var d = null;
      try { d = JSON.parse(s); } catch (e) { }
      raw = s; data = d && d.info && /^\d{4}-\d\d-\d\d$/.test(d.info.start) && /^\d{4}-\d\d-\d\d$/.test(d.info.end) && /^\d\d:\d\d$/.test(d.info.time) && Array.isArray(d.pre) && Array.isArray(d.trip) ? d : null;
      card(); if (!data) { close(); return; }
      if ($('tripView')) { hero(); draw(); }
      var want = data.ph || {}; Object.keys(photos).forEach(function (k) { if (!want[k]) delete photos[k]; });
      PH.forEach(function (p) {
        var k = p[0]; if (!want[k] || (photos[k] && photos[k][0] === want[k])) return;
        from.from(table).select('id,note').eq('id', 'ptripph-' + k).then(function (q) { if (sb !== from || q.error || !q.data || !q.data[0]) return; photos[k] = [want[k], q.data[0].note]; card(); if ($('tripView')) hero(); });
      });
    }, function () { busy = false; });
  }
  function left() { var t = data.info; return Date.parse(t.start + 'T' + t.time + ':00+08:00') - Date.now(); }
  function card() {
    var c = $('tripCard'); if (!c) return; c.hidden = !data; if (!data) return;
    var d = left(), end = Date.parse(data.info.end + 'T00:00:00+08:00') + 864e5, s0 = Date.parse(data.info.start + 'T00:00:00+08:00');
    c.innerHTML = '<img src="' + photo('nanjing') + '" alt=""><span>' + esc(zh(data.info.title)) + '<b>' + (d > 0 ? (d >= 864e5 ? '还有' + Math.floor(d / 864e5) + '天' : '快出发了') : Date.now() < end ? '第' + (Math.floor((Date.now() - s0) / 864e5) + 1) + '天' : '已结束') + '</b></span>';
  }

  // ---- the page ----
  function open() {
    if (!data || $('tripView')) return;
    var w = document.createElement('div'); w.id = 'tripView'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', '家庭旅行');
    w.innerHTML = '<div class="tv-pg"><section class="tv-hero" id="tvHero"></section><section id="tvBox"></section></div>';
    document.body.appendChild(w); document.body.style.overflow = 'hidden';
    w.addEventListener('click', function (e) {
      var b = e.target.closest('[data-tv]'); if (!b) return; var a = b.getAttribute('data-tv');
      if (a === 'close') history.back(); else if (a === 'tab') { tab = b.getAttribute('data-v'); draw(); }
      else if (a === 'dot') { var s = $('tvSl'); s.scrollTo({ left: s.clientWidth * b.getAttribute('data-i') }); }
    });
    try { history.pushState({ trip: 1 }, ''); } catch (e) { }
    hero(); draw(); tick = setInterval(clock, 250); load();
  }
  function close() { clearInterval(tick); clearTimeout(slide); var w = $('tripView'); if (w) { w.remove(); document.body.style.overflow = ''; } }
  addEventListener('popstate', close);
  function hero() {
    var h = $('tvHero'), N = PH.length; if (!h) return; clearTimeout(slide);
    h.innerHTML = '<div class="tv-sl" id="tvSl" tabindex="0" aria-label="照片">' + PH.map(function (p) { return '<img src="' + photo(p[0]) + '" alt="' + p[1] + '">'; }).join('') + '<img src="' + photo(PH[0][0]) + '" alt=""></div><div class="tv-sh"></div>'
      + '<button type="button" class="tv-top" style="left:14px" data-tv="close" aria-label="返回">' + ico('<path d="M15 5l-7 7 7 7"/>') + '</button>'
      + '<div class="tv-tx"><p>' + range() + '</p><h1>' + esc(zh(data.info.title)) + '</h1><div id="tvCd" role="timer"></div></div>'
      + '<div class="tv-dots">' + PH.map(function (p, i) { return '<button type="button" data-tv="dot" data-i="' + i + '" aria-label="' + p[1] + '" aria-current="' + !i + '"><i></i></button>'; }).join('') + '</div>';
    var s = $('tvSl'), idle = null, held = false, at = function () { return Math.round(s.scrollLeft / s.clientWidth); };
    function next() { clearTimeout(slide); slide = setTimeout(function () { if (!s.isConnected) return; if (!held && !document.hidden) s.scrollTo({ left: s.clientWidth * (at() % N + 1) }); next(); }, 3000); }
    s.addEventListener('scroll', function () {
      h.querySelectorAll('.tv-dots button').forEach(function (b, j) { b.setAttribute('aria-current', String(at() % N === j)); });
      clearTimeout(idle); idle = setTimeout(function () { if (!held && at() >= N) s.scrollTo({ left: 0, behavior: 'instant' }); }, 120);
    });
    var hold = function (v) { return function () { held = v; next(); }; };
    s.addEventListener('touchstart', hold(true), { passive: true }); s.addEventListener('touchend', hold(false), { passive: true }); s.addEventListener('touchcancel', hold(false), { passive: true });
    s.addEventListener('wheel', next, { passive: true }); h.querySelector('.tv-dots').addEventListener('click', next);
    next(); clock();
  }
  function clock() {
    var el = $('tvCd'); if (!el || !data) return;
    var t = data.info, n = Date.now(), d = left(), s0 = Date.parse(t.start + 'T00:00:00+08:00'), en = Date.parse(t.end + 'T00:00:00+08:00') + 864e5, p2 = function (v) { return String(Math.floor(v)).padStart(2, '0'); };
    var no = Math.floor((n - s0) / 864e5) + 1, all = Math.round((en - s0) / 864e5);
    var g = d > 0 ? [[p2(d / 864e5), '天', 1], [p2(d % 864e5 / 36e5), '时'], [p2(d % 36e5 / 6e4), '分'], [p2(d % 6e4 / 1e3), '秒']] : n < en ? [['第' + p2(no) + '天', '共' + all + '天', 1]] : [['欢迎回家', '']];
    var sig = g.map(function (x) { return x[0].length + x[1]; }).join();
    if (el._sig !== sig) { el._sig = sig; el.innerHTML = g.map(function (x) { return '<div class="tv-g' + (x[2] ? ' tv-day' : '') + '" aria-hidden="true"><div>' + '<span class="tv-d"></span>'.repeat(x[0].length) + '</div>' + x[1] + '</div>'; }).join(''); }
    var lab = d > 0 ? '还有' + +g[0][0] + '天' + +g[1][0] + '小时' + +g[2][0] + '分钟' : n < en ? '第' + no + '天，共' + all + '天' : '欢迎回家'; if (el.getAttribute('aria-label') !== lab) el.setAttribute('aria-label', lab);
    var ch = g.map(function (x) { return x[0]; }).join(''); el.querySelectorAll('.tv-d').forEach(function (e, i) { flip(e, ch[i]); });
  }
  function flip(e, v) {
    var o = e._v; if (o === v) return; e._v = v;
    var f = function (c, x) { return '<i class="' + c + '"><span>' + x + '</span></i>'; }, from = o || '';
    e.innerHTML = matchMedia('(prefers-reduced-motion: reduce)').matches ? f('t', v) + f('b', v) : f('t', v) + f('b', from) + f('t f1', from) + f('b f2', v);
  }
  function row(l, x) {
    var m = amt(x), sub = l === 'trip' ? [day(x.d), CITY[x.city] || x.city, CATS[x.c] || x.c, PAY[x.by] || x.by].filter(Boolean).join(' · ') : '';
    return '<div class="tv-row"><span class="tv-ic">' + ico(l === 'pre' ? ICONS[x.kind] || ICONS.Other : BAG) + '</span><span class="tv-n">' + esc(zh(x.n)) + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span><span class="tv-m' + (+x.a > 0 ? ' ok' : m ? ' pj' : '') + '">' + (m ? money(m) + (+x.a > 0 ? '' : '<small class="pj">预计</small>') : '<span class="tv-tbd">待定</span>') + '</span></div>';
  }
  function days() {
    var P = data.plan || [], R = [[6, 8], [8, 9], [9, 13], [13, 16]], set = {}, D1 = /^\d{4}-\d\d-\d\d$/;
    for (var m = Date.parse(data.info.start), k = 0; m <= Date.parse(data.info.end) && k < 60; m += 864e5, k++) set[new Date(m).toISOString().slice(0, 10)] = 1;
    P.forEach(function (x) { if (D1.test(x.d)) set[x.d] = 1; });
    return Object.keys(set).sort().map(function (d) { var n = +d.slice(8); return { d: d, at: d === '2027-06-11' ? '首尔（仁川）上午7时30分至下午6时30分' : d.slice(0, 7) === '2027-06' ? GROUPS.filter(function (g, i) { return R[i] && n >= R[i][0] && n <= R[i][1]; }).map(function (g) { return g[1]; }).join('和') : '', list: P.filter(function (x) { return x.d === d; }) }; });
  }
  function draw() {
    var box = $('tvBox'); if (!box) return; var pre = data.pre, trip = data.trip;
    var tot = function (r) { return '<div class="tv-tot">' + r.map(function (c) { return '<div><span>' + c[0] + '</span><b class="ok">' + money(c[1]) + '</b>' + (c[2] ? '<small class="pj">含预计 ' + money(c[2]) + '</small>' : '') + '</div>'; }).join('') + '</div>'; };
    var list = function (l, a) { return '<div class="tv-gs">' + GROUPS.slice(0, l === 'pre' ? 5 : 4).map(function (g) { var m = a.filter(function (x) { return x.g === g[0]; }); return '<section data-g="' + g[0] + '"><div class="tv-gh"><div><h3>' + g[1] + '</h3>' + (g[2] ? '<p>' + g[2] + '</p>' : '') + '</div><b>' + money(sum(m)) + '</b></div>' + m.map(function (x) { return row(l, x); }).join('') + '</section>'; }).join('') + '</div>'; };
    var foc = box.contains(document.activeElement) && document.activeElement.getAttribute('data-v');
    var h = '<div class="tv-tabs" role="tablist">' + [['pre', '出发前'], ['trip', '旅途中'], ['plan', '行程']].map(function (t) { return '<button type="button" role="tab" data-tv="tab" data-v="' + t[0] + '" aria-selected="' + (tab === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</div>';
    var a = sum(pre), b = sum(trip);
    if (tab === 'pre') { var ac = pre.reduce(function (s, x) { return s + (+x.a || 0); }, 0), p = a > ac + 0.001; h += tot([['已花费', ac, p && a], ['每人', ac / 3, p && a / 3]]) + list('pre', pre); }
    else if (tab === 'trip') h += tot([['已花费', b], ['每人', b / 3]]) + list('trip', trip);
    else h += days().map(function (d) { return '<section class="tv-day1" data-d="' + d.d + '"><div class="tv-gh"><h3 class="tv-cal" aria-label="' + day(d.d) + ' 周' + wk(d.d) + '"><i>' + +d.d.slice(5, 7) + '月</i><b>' + +d.d.slice(8) + '</b><span>周' + wk(d.d) + '</span></h3><div>' + (d.at ? '<p>' + d.at + '</p>' : '') + '</div></div>' + d.list.map(function (x) { return '<div class="tv-row"><span class="tv-t">' + esc(x.t || '') + (x.e ? '<small>– ' + esc(x.e) + '</small>' : '') + '</span><span class="tv-n">' + esc(zh(x.n)) + '</span></div>'; }).join('') + '</section>'; }).join('');
    box.innerHTML = h + '<p class="tv-cr">照片：汮汐、kallerna、LN9267、Frank Schulenburg、Liljimbo，<a href="https://commons.wikimedia.org/" target="_blank" rel="noopener">Wikimedia Commons</a>，<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>，已裁剪</p>';
    if (foc) { var f = box.querySelector('[data-v="' + foc + '"]'); if (f) f.focus({ preventScroll: true }); }
  }
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  window.TripZh = {
    start: function (client, t) { sb = client; table = t; $('tripCard').onclick = open; load(); },
    load: load,
    stop: function () { sb = null; data = null; raw = ''; photos = {}; busy = false; if ($('tripView')) history.back(); close(); card(); },
    zh: zh
  };
})();
