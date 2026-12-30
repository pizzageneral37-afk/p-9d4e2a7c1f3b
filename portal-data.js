/* Shared demo data for the reseller panel and client portal. */
(function () {
  var KEYS = {
    lines: 'cordless_v31_reseller_clients',
    settings: 'cordless_v31_portal_settings',
    requests: 'cordless_v31_topup_requests',
    state: 'cordless_v31_reseller_state'
  };
  var defaults = [
    {id:'#4821',name:'Client A (Sports)',device:'Fire TV',days:12},
    {id:'#4819',name:'Client B (Family)',device:'Android TV',days:28},
    {id:'#4814',name:'Client C (Apple)',device:'Apple TV / iOS',days:4},
    {id:'#4808',name:'Client D (PC)',device:'Windows',days:45},
    {id:'#4802',name:'Client E (Kodi)',device:'Kodi',days:0},
    {id:'#4796',name:'Client F (Fire)',device:'Fire TV',days:74},
    {id:'#4790',name:'Client G (Fire)',device:'Fire TV',days:6}
  ];
  function read(key, fallback) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (e) { return false; }
  }
  function settings() {
    var d = {
      brand: 'Your Brand TV',
      logo: '',
      welcome: 'Welcome. Follow the steps below to set up your device.',
      whatsapp: '', telegram: '', email: '',
      showPrices: false,
      prices: [{days:30,price:13.35},{days:90,price:35},{days:180,price:65}]
    };
    var s = read(KEYS.settings, null);
    return s && typeof s === 'object' ? Object.assign(d, s) : d;
  }
  function options(s) {
    if (s && s.showPrices && Array.isArray(s.prices)) {
      var valid = s.prices.filter(function (p) { return p && Number.isInteger(Number(p.days)) && Number(p.days) > 0 && Number(p.price) >= 0 && p.price !== '' && Number.isFinite(Number(p.price)); });
      if (valid.length) return valid.map(function (p) { return {days:Number(p.days),price:Number(p.price)}; });
    }
    return [{days:30,price:null},{days:90,price:null},{days:180,price:null}];
  }
  function normalize(v) { return String(v == null ? '' : v).trim().replace(/^#/, ''); }
  function money(n) { return '$' + Number(n).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function money2(n) { return '$' + Number(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}); }
  function contacts(s) {
    var out = [];
    var wa = String(s.whatsapp || '').replace(/\D/g,'');
    if (wa) out.push({name:'WhatsApp',detail:s.whatsapp,url:'https://wa.me/'+wa});
    var tg = String(s.telegram || '').trim().replace(/^https?:\/\/(www\.)?t\.me\//i,'').replace(/^@/,'');
    if (/^[A-Za-z0-9_]{3,64}$/.test(tg)) out.push({name:'Telegram',detail:'@'+tg,url:'https://t.me/'+tg});
    var em = String(s.email || '').trim();
    if (/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(em)) out.push({name:'Email',detail:em,url:'mailto:'+em});
    return out;
  }
  window.CordlessPortal = {KEYS:KEYS,defaults:defaults,read:read,write:write,settings:settings,options:options,normalize:normalize,money:money2,contacts:contacts};
})();
